from rest_framework import viewsets, status
from rest_framework.filters import SearchFilter, OrderingFilter

from core.responses import api_response
from core.logging import log_info, log_warning, log_error, log_crud_event
from .models import Category, Book
from .serializers import CategorySerializer, BookSerializer
from .permissions import IsBookManagerOrReadOnly


class CategoryViewSet(viewsets.ModelViewSet):
    """
    API ViewSet for managing Category records.
    GET    /api/categories
    POST   /api/categories
    GET    /api/categories/{id}
    PUT    /api/categories/{id}
    DELETE /api/categories/{id}
    """
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [IsBookManagerOrReadOnly]
    filter_backends = [SearchFilter, OrderingFilter]
    search_fields = ['name', 'code']
    ordering_fields = ['name', 'created_at']
    ordering = ['name']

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
            return api_response(success=True, message="Categories list retrieved successfully.", data=paginated_data)
        serializer = self.get_serializer(queryset, many=True)
        return api_response(success=True, message="Categories retrieved successfully.", data=serializer.data)

    def create(self, request, *args, **kwargs):
        try:
            serializer = self.get_serializer(data=request.data)
            if not serializer.is_valid():
                log_warning('books', f"Category creation failed: {serializer.errors}")
                return api_response(success=False, message="Validation failed.", errors=serializer.errors, status_code=status.HTTP_400_BAD_REQUEST)
            self.perform_create(serializer)
            cat_id = serializer.data.get('id')
            log_crud_event('books', request, 'Category Created', cat_id, f"Name: {serializer.data.get('name')}")
            return api_response(success=True, message="Category created successfully.", data=serializer.data, status_code=status.HTTP_201_CREATED)
        except Exception as exc:
            log_error('books', f"Category creation error: {exc}", exc_info=True)
            raise exc

    def retrieve(self, request, *args, **kwargs):
        instance = self.get_object()
        serializer = self.get_serializer(instance)
        return api_response(success=True, message="Category details retrieved.", data=serializer.data)

    def update(self, request, *args, **kwargs):
        try:
            partial = kwargs.pop('partial', False)
            instance = self.get_object()
            serializer = self.get_serializer(instance, data=request.data, partial=partial)
            if not serializer.is_valid():
                log_warning('books', f"Category update failed for #{instance.id}: {serializer.errors}")
                return api_response(success=False, message="Validation failed.", errors=serializer.errors, status_code=status.HTTP_400_BAD_REQUEST)
            self.perform_update(serializer)
            log_crud_event('books', request, 'Category Updated', instance.id, f"Name: {instance.name}")
            return api_response(success=True, message="Category updated successfully.", data=serializer.data)
        except Exception as exc:
            log_error('books', f"Category update error for #{kwargs.get('pk')}: {exc}", exc_info=True)
            raise exc

    def destroy(self, request, *args, **kwargs):
        try:
            instance = self.get_object()
            cat_id = instance.id
            name = instance.name
            self.perform_destroy(instance)
            log_crud_event('books', request, 'Category Deleted', cat_id, f"Name: {name}")
            return api_response(success=True, message="Category deleted successfully.", data={})
        except Exception as exc:
            log_error('books', f"Category deletion error for #{kwargs.get('pk')}: {exc}", exc_info=True)
            raise exc


class BookViewSet(viewsets.ModelViewSet):
    """
    API ViewSet for complete Book catalog CRUD operations.
    GET    /api/books (Supports ?search=term, ?category=id, ?ordering=title)
    GET    /api/books/{id}
    POST   /api/books
    PUT    /api/books/{id}
    DELETE /api/books/{id}
    """
    queryset = Book.objects.select_related('category').all()
    serializer_class = BookSerializer
    permission_classes = [IsBookManagerOrReadOnly]
    filter_backends = [SearchFilter, OrderingFilter]
    search_fields = ['title', 'author', 'isbn']
    ordering_fields = ['title', 'created_at', 'available_copies']
    ordering = ['-created_at']

    def get_queryset(self):
        queryset = super().get_queryset()
        category_id = self.request.query_params.get('category')
        if category_id:
            queryset = queryset.filter(category_id=category_id)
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
            return api_response(success=True, message="Books catalog retrieved successfully.", data=paginated_data)
        serializer = self.get_serializer(queryset, many=True)
        return api_response(success=True, message="Books catalog retrieved successfully.", data=serializer.data)

    def create(self, request, *args, **kwargs):
        try:
            serializer = self.get_serializer(data=request.data)
            if not serializer.is_valid():
                log_warning('books', f"Book creation failed: {serializer.errors}")
                return api_response(
                    success=False, 
                    message="Book creation failed due to validation errors.", 
                    errors=serializer.errors, 
                    status_code=status.HTTP_400_BAD_REQUEST
                )
            self.perform_create(serializer)
            book_id = serializer.data.get('id')
            log_crud_event('books', request, 'Book Created', book_id, f"Title: '{serializer.data.get('title')}' | ISBN: {serializer.data.get('isbn')}")
            return api_response(
                success=True, 
                message="Book catalog record created successfully.", 
                data=serializer.data, 
                status_code=status.HTTP_201_CREATED
            )
        except Exception as exc:
            log_error('books', f"Book creation error: {exc}", exc_info=True)
            raise exc

    def retrieve(self, request, *args, **kwargs):
        instance = self.get_object()
        serializer = self.get_serializer(instance)
        return api_response(success=True, message="Book record retrieved.", data=serializer.data)

    def update(self, request, *args, **kwargs):
        try:
            partial = kwargs.pop('partial', False)
            instance = self.get_object()
            serializer = self.get_serializer(instance, data=request.data, partial=partial)
            if not serializer.is_valid():
                log_warning('books', f"Book update failed for ID #{instance.id}: {serializer.errors}")
                return api_response(
                    success=False, 
                    message="Book update failed due to validation errors.", 
                    errors=serializer.errors, 
                    status_code=status.HTTP_400_BAD_REQUEST
                )
            self.perform_update(serializer)
            log_crud_event('books', request, 'Book Updated', instance.id, f"Title: '{instance.title}'")
            return api_response(success=True, message="Book record updated successfully.", data=serializer.data)
        except Exception as exc:
            log_error('books', f"Book update error for #{kwargs.get('pk')}: {exc}", exc_info=True)
            raise exc

    def destroy(self, request, *args, **kwargs):
        try:
            instance = self.get_object()
            title = instance.title
            book_id = instance.id
            self.perform_destroy(instance)
            log_crud_event('books', request, 'Book Deleted', book_id, f"Title: '{title}'")
            return api_response(success=True, message="Book record deleted successfully.", data={})
        except Exception as exc:
            log_error('books', f"Book deletion error for #{kwargs.get('pk')}: {exc}", exc_info=True)
            raise exc
