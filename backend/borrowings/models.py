from django.db import models
from django.conf import settings
from django.utils import timezone
from books.models import Book


class BorrowRecord(models.Model):
    """
    Model representing a book borrowing transaction for a student.
    """
    STATUS_BORROWED = 'Borrowed'
    STATUS_RETURNED = 'Returned'
    STATUS_OVERDUE = 'Overdue'

    STATUS_CHOICES = (
        (STATUS_BORROWED, 'Borrowed'),
        (STATUS_RETURNED, 'Returned'),
        (STATUS_OVERDUE, 'Overdue'),
    )

    student = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='borrow_records',
        limit_choices_to={'role': 'Student'},
        help_text="Student who borrowed the book."
    )
    book = models.ForeignKey(
        Book,
        on_delete=models.CASCADE,
        related_name='borrow_records',
        help_text="Book title being borrowed."
    )

    borrow_date = models.DateField(default=timezone.localdate)
    due_date = models.DateField()
    return_date = models.DateField(blank=True, null=True)

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default=STATUS_BORROWED,
        db_index=True
    )
    fine = models.DecimalField(
        max_digits=8,
        decimal_places=2,
        default=0.00,
        help_text="Fine amount if returned late."
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name = "Borrow Record"
        verbose_name_plural = "Borrow Records"

    def __str__(self):
        student_name = getattr(self.student, 'full_name', str(self.student))
        return f"{student_name} - {self.book.title} ({self.status})"
