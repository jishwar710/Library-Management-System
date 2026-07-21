from django.db import models
from django.core.exceptions import ValidationError


class Category(models.Model):
    """
    Model representing an academic or literary category.
    """
    name = models.CharField(max_length=100, unique=True, db_index=True)
    code = models.CharField(max_length=20, unique=True, blank=True, null=True)
    description = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['name']
        verbose_name_plural = "Categories"

    def __str__(self):
        return f"{self.name} ({self.code})" if self.code else self.name


class Book(models.Model):
    """
    Model representing a book title in the library catalog.
    """
    title = models.CharField(max_length=255, db_index=True)
    author = models.CharField(max_length=255, db_index=True)
    isbn = models.CharField(max_length=50, unique=True, db_index=True)

    category = models.ForeignKey(
        Category, 
        on_delete=models.SET_NULL, 
        null=True, 
        blank=True, 
        related_name='books'
    )

    total_copies = models.PositiveIntegerField(default=1)
    available_copies = models.PositiveIntegerField(default=1)

    published_year = models.IntegerField(blank=True, null=True)
    publisher = models.CharField(max_length=255, blank=True, null=True)
    language = models.CharField(max_length=50, default='English')
    description = models.TextField(blank=True, null=True)
    cover_image = models.CharField(max_length=500, blank=True, null=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def clean(self):
        super().clean()
        if self.total_copies < 0:
            raise ValidationError({'total_copies': "Total copies cannot be negative."})
        if self.available_copies > self.total_copies:
            raise ValidationError({
                'available_copies': f"Available copies ({self.available_copies}) cannot exceed total copies ({self.total_copies})."
            })

    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.title} by {self.author} (ISBN: {self.isbn})"
