from rest_framework import serializers
from django.contrib.auth import get_user_model
from books.models import Book
from books.serializers import BookSerializer
from users.serializers import UserSerializer
from .models import BorrowRecord

User = get_user_model()


class BorrowRecordSerializer(serializers.ModelSerializer):
    """
    Serializer for managing borrowing transactions with nested student and book representations.
    """
    student_detail = UserSerializer(source='student', read_only=True)
    book_detail = BookSerializer(source='book', read_only=True)

    student = serializers.PrimaryKeyRelatedField(
        queryset=User.objects.filter(role=User.STUDENT)
    )
    book = serializers.PrimaryKeyRelatedField(
        queryset=Book.objects.all()
    )

    class Meta:
        model = BorrowRecord
        fields = (
            'id',
            'student',
            'student_detail',
            'book',
            'book_detail',
            'borrow_date',
            'due_date',
            'return_date',
            'status',
            'fine',
            'created_at',
            'updated_at'
        )
        read_only_fields = ('id', 'created_at', 'updated_at')

    def validate(self, attrs):
        # On create (new borrowing)
        if not self.instance:
            book = attrs.get('book')
            if book and book.available_copies <= 0:
                raise serializers.ValidationError({
                    "book": f"No available copies of '{book.title}' to borrow."
                })
        return attrs

    def create(self, validated_data):
        book = validated_data['book']
        # Decrement available copies of the book when borrowed
        if book.available_copies > 0:
            book.available_copies -= 1
            book.save()
        return super().create(validated_data)


class RecentActivitySerializer(serializers.ModelSerializer):
    """
    Lightweight serializer for dashboard recent borrowing activities.
    """
    student_name = serializers.CharField(source='student.full_name', read_only=True)
    student_email = serializers.CharField(source='student.email', read_only=True)
    book_title = serializers.CharField(source='book.title', read_only=True)

    class Meta:
        model = BorrowRecord
        fields = (
            'id',
            'student_name',
            'student_email',
            'book_title',
            'status',
            'borrow_date',
            'due_date',
            'return_date',
            'fine',
            'created_at'
        )
