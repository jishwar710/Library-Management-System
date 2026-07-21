from rest_framework import serializers
from .models import Category, Book


class CategorySerializer(serializers.ModelSerializer):
    """
    Serializer for academic/literary categories.
    """
    class Meta:
        model = Category
        fields = ('id', 'name', 'code', 'description', 'created_at', 'updated_at')
        read_only_fields = ('id', 'created_at', 'updated_at')


class BookSerializer(serializers.ModelSerializer):
    """
    Serializer for Book title management with category nesting and field validation.
    """
    category_detail = CategorySerializer(source='category', read_only=True)
    category = serializers.PrimaryKeyRelatedField(
        queryset=Category.objects.all(), 
        required=False, 
        allow_null=True
    )

    class Meta:
        model = Book
        fields = (
            'id', 
            'title', 
            'author', 
            'isbn', 
            'category', 
            'category_detail',
            'total_copies', 
            'available_copies', 
            'published_year', 
            'publisher', 
            'language', 
            'description', 
            'cover_image', 
            'created_at', 
            'updated_at'
        )
        read_only_fields = ('id', 'created_at', 'updated_at')

    def validate_total_copies(self, value):
        if value < 0:
            raise serializers.ValidationError("Total copies cannot be negative.")
        return value

    def validate(self, attrs):
        total_copies = attrs.get('total_copies', getattr(self.instance, 'total_copies', 1))
        available_copies = attrs.get('available_copies', getattr(self.instance, 'available_copies', 1))

        if available_copies > total_copies:
            raise serializers.ValidationError({
                "available_copies": f"Available copies ({available_copies}) cannot exceed total copies ({total_copies})."
            })

        return attrs
