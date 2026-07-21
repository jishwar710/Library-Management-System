from rest_framework.permissions import BasePermission, SAFE_METHODS


class IsBookManagerOrReadOnly(BasePermission):
    """
    Custom permission for Books module:
    - SAFE_METHODS (GET, HEAD, OPTIONS): Allowed for everyone.
    - POST (Create) & PUT/PATCH (Update): Allowed for Admin & Librarian.
    - DELETE: Allowed exclusively for Admin role.
    """
    def has_permission(self, request, view):
        # Read permissions are allowed for any request
        if request.method in SAFE_METHODS:
            return True

        # Write permissions require authentication
        if not request.user or not request.user.is_authenticated:
            return False

        # Admin user has full access
        if request.user.role == 'Admin' or request.user.is_superuser:
            return True

        # Librarian can create and update, but not delete
        if request.user.role == 'Librarian':
            return request.method in ['POST', 'PUT', 'PATCH']

        # Students and other roles are read-only
        return False
