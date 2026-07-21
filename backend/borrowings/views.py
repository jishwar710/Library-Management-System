from rest_framework import viewsets, status
from rest_framework.decorators import action, api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.filters import SearchFilter, OrderingFilter
from django.db.models import Sum, Q
from django.utils import timezone
from django.contrib.auth import get_user_model

from core.responses import api_response
from core.logging import log_info, log_warning, log_error, log_crud_event
from books.models import Book
from .models import BorrowRecord
from .serializers import BorrowRecordSerializer, RecentActivitySerializer

User = get_user_model()


class BorrowRecordViewSet(viewsets.ModelViewSet):
    """
    API ViewSet for BorrowRecord operations:
    GET    /api/borrowings
    POST   /api/borrowings
    GET    /api/borrowings/{id}
    PUT    /api/borrowings/{id}
    DELETE /api/borrowings/{id}
    POST   /api/borrowings/{id}/return
    """
    queryset = BorrowRecord.objects.select_related('student', 'book').all()
    serializer_class = BorrowRecordSerializer
    permission_classes = [IsAuthenticated]
    filter_backends = [SearchFilter, OrderingFilter]
    search_fields = ['student__full_name', 'student__email', 'book__title', 'status']
    ordering_fields = ['created_at', 'borrow_date', 'due_date', 'fine']
    ordering = ['-created_at']

    def get_queryset(self):
        queryset = super().get_queryset()
        status_param = self.request.query_params.get('status')
        student_id = self.request.query_params.get('student')
        book_id = self.request.query_params.get('book')

        if status_param:
            queryset = queryset.filter(status=status_param)
        if student_id:
            queryset = queryset.filter(student_id=student_id)
        if book_id:
            queryset = queryset.filter(book_id=book_id)

        return queryset

    def list(self, request, *args, **kwargs):
        queryset = self.filter_queryset(self.get_queryset())
        page = self.paginate_queryset(queryset)
        if page is not None:
            serializer = self.get_serializer(page, many=True)
            paginated_data = {
                "count": self.paginator.page.paginator.count,
                "next": self.paginator.get_next_link(),
                "previous": self.paginator.get_previous_link(),
                "results": serializer.data
            }
            return api_response(success=True, message="Borrow records retrieved successfully.", data=paginated_data)
        serializer = self.get_serializer(queryset, many=True)
        return api_response(success=True, message="Borrow records retrieved successfully.", data=serializer.data)

    def create(self, request, *args, **kwargs):
        try:
            serializer = self.get_serializer(data=request.data)
            if not serializer.is_valid():
                log_warning('borrowings', f"Book issue failed due to validation errors: {serializer.errors}")
                return api_response(
                    success=False,
                    message="Borrow record creation failed due to validation errors.",
                    errors=serializer.errors,
                    status_code=status.HTTP_400_BAD_REQUEST
                )
            self.perform_create(serializer)
            rec_id = serializer.data.get('id')
            student_id = serializer.data.get('student')
            book_id = serializer.data.get('book')
            log_crud_event('borrowings', request, 'Book Borrowed', rec_id, f"Book ID: #{book_id} | Student ID: #{student_id}")
            return api_response(
                success=True,
                message="Book borrowed successfully.",
                data=serializer.data,
                status_code=status.HTTP_201_CREATED
            )
        except Exception as exc:
            log_error('borrowings', f"Book issue error: {exc}", exc_info=True)
            raise exc

    def retrieve(self, request, *args, **kwargs):
        instance = self.get_object()
        serializer = self.get_serializer(instance)
        return api_response(success=True, message="Borrow record retrieved.", data=serializer.data)

    def update(self, request, *args, **kwargs):
        try:
            partial = kwargs.pop('partial', False)
            instance = self.get_object()
            serializer = self.get_serializer(instance, data=request.data, partial=partial)
            if not serializer.is_valid():
                log_warning('borrowings', f"Borrow record update failed for #{instance.id}: {serializer.errors}")
                return api_response(
                    success=False,
                    message="Borrow record update failed.",
                    errors=serializer.errors,
                    status_code=status.HTTP_400_BAD_REQUEST
                )
            self.perform_update(serializer)
            log_crud_event('borrowings', request, 'Borrow Record Updated', instance.id)
            return api_response(success=True, message="Borrow record updated successfully.", data=serializer.data)
        except Exception as exc:
            log_error('borrowings', f"Borrow record update error for #{kwargs.get('pk')}: {exc}", exc_info=True)
            raise exc

    def destroy(self, request, *args, **kwargs):
        try:
            instance = self.get_object()
            rec_id = instance.id
            self.perform_destroy(instance)
            log_crud_event('borrowings', request, 'Borrow Record Deleted', rec_id)
            return api_response(success=True, message="Borrow record deleted successfully.", data={})
        except Exception as exc:
            log_error('borrowings', f"Borrow record deletion error for #{kwargs.get('pk')}: {exc}", exc_info=True)
            raise exc

    @action(detail=True, methods=['post'], url_path='return')
    def return_book(self, request, pk=None):
        """
        Action endpoint to return a borrowed book.
        POST /api/borrowings/{id}/return/
        """
        try:
            record = self.get_object()
            if record.status == BorrowRecord.STATUS_RETURNED:
                log_warning('borrowings', f"Attempted to return already returned record #{record.id}")
                return api_response(
                    success=False,
                    message="This book has already been returned.",
                    status_code=status.HTTP_400_BAD_REQUEST
                )

            today = timezone.now().date()
            record.return_date = today
            record.status = BorrowRecord.STATUS_RETURNED

            # Calculate fine ($1.00 per day if overdue)
            if today > record.due_date:
                overdue_days = (today - record.due_date).days
                record.fine = overdue_days * 1.00

            record.save()

            # Increment available copies of the book
            book = record.book
            book.available_copies += 1
            if book.available_copies > book.total_copies:
                book.available_copies = book.total_copies
            book.save()

            log_crud_event('borrowings', request, 'Book Returned', record.id, f"Book ID: #{book.id} | Fine: ${record.fine}")

            serializer = self.get_serializer(record)
            return api_response(
                success=True,
                message="Book returned successfully.",
                data=serializer.data
            )
        except Exception as exc:
            log_error('borrowings', f"Book return error for Record #{pk}: {exc}", exc_info=True)
            raise exc


@api_view(['GET'])
@permission_classes([AllowAny])
def dashboard_stats(request):
    """
    Live statistics endpoint for dashboard monitoring:
    GET /api/dashboard/stats
    """
    try:
        today = timezone.now().date()
        log_crud_event('borrowings', request, 'Dashboard statistics generated', None, "Live metrics calculated")

        # Automatically mark overdue records
        overdue_records = BorrowRecord.objects.filter(
            status=BorrowRecord.STATUS_BORROWED,
            due_date__lt=today
        )
        overdue_records.update(status=BorrowRecord.STATUS_OVERDUE)

        total_books_count = Book.objects.count()
        total_copies_sum = Book.objects.aggregate(total=Sum('total_copies'))['total'] or 0
        available_copies_sum = Book.objects.aggregate(total=Sum('available_copies'))['total'] or 0

        borrowed_books_count = BorrowRecord.objects.filter(status=BorrowRecord.STATUS_BORROWED).count()
        overdue_books_count = BorrowRecord.objects.filter(
            Q(status=BorrowRecord.STATUS_OVERDUE) | Q(status=BorrowRecord.STATUS_BORROWED, due_date__lt=today)
        ).count()

        total_students_count = User.objects.filter(role=User.STUDENT).count()
        total_librarians_count = User.objects.filter(role=User.LIBRARIAN).count()

        recent_activities = BorrowRecord.objects.select_related('student', 'book')[:10]
        recent_activity_data = RecentActivitySerializer(recent_activities, many=True).data

        stats_data = {
            "total_books": total_books_count,
            "total_physical_copies": total_copies_sum,
            "available_books": available_copies_sum,
            "borrowed_books": borrowed_books_count,
            "total_students": total_students_count,
            "total_librarians": total_librarians_count,
            "overdue_books": overdue_books_count,
            "recent_activity": recent_activity_data
        }

        return api_response(
            success=True,
            message="Live dashboard statistics retrieved successfully.",
            data=stats_data
        )
    except Exception as exc:
        log_error('borrowings', f"Error generating dashboard statistics: {exc}", exc_info=True)
        raise exc
