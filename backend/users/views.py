from rest_framework.views import APIView
from rest_framework import viewsets, status
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.filters import SearchFilter, OrderingFilter
from rest_framework_simplejwt.tokens import RefreshToken, TokenError
from rest_framework_simplejwt.views import TokenRefreshView

from core.responses import api_response
from core.logging import log_info, log_warning, log_error, log_crud_event
from .models import User
from .serializers import (
    UserSerializer, 
    RegisterSerializer, 
    LoginSerializer, 
    ProfileUpdateSerializer
)


def get_tokens_for_user(user):
    """
    Generate JWT access and refresh token pair for user.
    """
    refresh = RefreshToken.for_user(user)
    return {
        'access': str(refresh.access_token),
        'refresh': str(refresh),
    }


class RegisterView(APIView):
    """
    POST /api/auth/register
    Register a new user and return JWT tokens and user profile.
    """
    permission_classes = [AllowAny]

    def post(self, request):
        email = request.data.get('email', 'unknown user')
        try:
            serializer = RegisterSerializer(data=request.data)
            if not serializer.is_valid():
                log_warning('users', f"User registration failed for {email}: {serializer.errors}")
                return api_response(
                    success=False,
                    message="User registration failed due to validation errors.",
                    errors=serializer.errors,
                    status_code=status.HTTP_400_BAD_REQUEST
                )

            user = serializer.save()
            tokens = get_tokens_for_user(user)
            user_data = UserSerializer(user).data
            log_crud_event('users', request, 'User Created', user.id, f"Email: {user.email}")

            return api_response(
                success=True,
                message="User account registered successfully.",
                data={
                    "user": user_data,
                    "tokens": tokens
                },
                status_code=status.HTTP_201_CREATED
            )
        except Exception as exc:
            log_error('users', f"Unexpected authentication exception during registration for {email}: {str(exc)}", exc_info=True)
            raise exc


class LoginView(APIView):
    """
    POST /api/auth/login
    Authenticate user and return JWT tokens and profile data.
    """
    permission_classes = [AllowAny]

    def post(self, request):
        email = request.data.get('email', 'unknown user')
        try:
            serializer = LoginSerializer(data=request.data, context={'request': request})
            if not serializer.is_valid():
                log_warning('users', f"Failed login attempt for {email}")
                return api_response(
                    success=False,
                    message="Authentication failed. Invalid email or password.",
                    errors=serializer.errors,
                    status_code=status.HTTP_400_BAD_REQUEST
                )

            user = serializer.validated_data['user']
            tokens = get_tokens_for_user(user)
            user_data = UserSerializer(user).data
            log_info('users', f"Login successful for {user.email}")

            return api_response(
                success=True,
                message="User login successful.",
                data={
                    "user": user_data,
                    "tokens": tokens
                },
                status_code=status.HTTP_200_OK
            )
        except Exception as exc:
            log_error('users', f"Unexpected authentication exception during login for {email}: {str(exc)}", exc_info=True)
            raise exc


class ProfileView(APIView):
    """
    GET /api/auth/profile
    PUT /api/auth/profile
    Get or update logged-in user profile details.
    Requires JWT Authentication.
    """
    permission_classes = [IsAuthenticated]

    def get(self, request):
        serializer = UserSerializer(request.user)
        return api_response(
            success=True,
            message="User profile retrieved successfully.",
            data=serializer.data,
            status_code=status.HTTP_200_OK
        )

    def put(self, request):
        try:
            serializer = ProfileUpdateSerializer(request.user, data=request.data, partial=True)
            if not serializer.is_valid():
                log_warning('users', f"Profile update failed for {request.user.email}: {serializer.errors}")
                return api_response(
                    success=False,
                    message="Profile update failed due to validation errors.",
                    errors=serializer.errors,
                    status_code=status.HTTP_400_BAD_REQUEST
                )

            user = serializer.save()
            updated_data = UserSerializer(user).data
            log_crud_event('users', request, 'User Updated', user.id, f"Email: {user.email}")

            return api_response(
                success=True,
                message="Profile updated successfully.",
                data=updated_data,
                status_code=status.HTTP_200_OK
            )
        except Exception as exc:
            log_error('users', f"User profile update error for {request.user.email}: {exc}", exc_info=True)
            raise exc


class LogoutView(APIView):
    """
    POST /api/auth/logout
    Blacklist current refresh token and log out.
    Requires JWT Authentication.
    """
    permission_classes = [IsAuthenticated]

    def post(self, request):
        user_email = getattr(request.user, 'email', 'authenticated user')
        refresh_token = request.data.get('refresh')
        
        if refresh_token:
            try:
                token = RefreshToken(refresh_token)
                token.blacklist()
            except TokenError as te:
                log_warning('users', f"JWT Validation Failure: Invalid or blacklisted refresh token during logout for {user_email}: {str(te)}")
            except Exception as exc:
                log_error('users', f"Unexpected authentication exception during logout for {user_email}: {str(exc)}", exc_info=True)

        log_info('users', f"Logout successful for {user_email}")

        return api_response(
            success=True,
            message="Logged out successfully. Tokens revoked.",
            data={},
            status_code=status.HTTP_200_OK
        )


class CustomTokenRefreshView(TokenRefreshView):
    """
    POST /api/auth/token/refresh
    Refresh JWT access token using valid refresh token.
    """
    def post(self, request, *args, **kwargs):
        response = super().post(request, *args, **kwargs)
        if response.status_code == status.HTTP_200_OK:
            log_info('users', "JWT Access Token refreshed successfully")
            return api_response(
                success=True,
                message="Access token refreshed successfully.",
                data=response.data
            )
        log_warning('users', f"JWT Validation Failure: Refresh token expired or invalid (HTTP {response.status_code})")
        return api_response(
            success=False,
            message="Token refresh failed.",
            errors=response.data,
            status_code=response.status_code
        )


class UserViewSet(viewsets.ModelViewSet):
    """
    API ViewSet for managing library users:
    GET    /api/auth/users
    POST   /api/auth/users
    GET    /api/auth/users/{id}
    PUT    /api/auth/users/{id}
    DELETE /api/auth/users/{id}
    """
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [IsAuthenticated]
    filter_backends = [SearchFilter, OrderingFilter]
    search_fields = ['full_name', 'email', 'phone', 'role']
    ordering_fields = ['full_name', 'created_at', 'role']
    ordering = ['-created_at']

    def get_queryset(self):
        queryset = super().get_queryset()
        role = self.request.query_params.get('role')
        if role:
            queryset = queryset.filter(role=role)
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
            return api_response(success=True, message="Users retrieved successfully.", data=paginated_data)
        serializer = self.get_serializer(queryset, many=True)
        return api_response(success=True, message="Users retrieved successfully.", data=serializer.data)

    def create(self, request, *args, **kwargs):
        try:
            serializer = RegisterSerializer(data=request.data)
            if not serializer.is_valid():
                log_warning('users', f"User creation failed: {serializer.errors}")
                return api_response(
                    success=False,
                    message="User creation failed.",
                    errors=serializer.errors,
                    status_code=status.HTTP_400_BAD_REQUEST
                )
            user = serializer.save()
            user_data = UserSerializer(user).data
            log_crud_event('users', request, 'User Created', user.id, f"Email: {user.email}")
            return api_response(
                success=True,
                message="User created successfully.",
                data=user_data,
                status_code=status.HTTP_201_CREATED
            )
        except Exception as exc:
            log_error('users', f"User creation error: {exc}", exc_info=True)
            raise exc

    def retrieve(self, request, *args, **kwargs):
        instance = self.get_object()
        serializer = self.get_serializer(instance)
        return api_response(success=True, message="User retrieved.", data=serializer.data)

    def update(self, request, *args, **kwargs):
        try:
            partial = kwargs.pop('partial', False)
            instance = self.get_object()
            was_active = instance.is_active
            serializer = self.get_serializer(instance, data=request.data, partial=partial)
            if not serializer.is_valid():
                log_warning('users', f"User update failed for #{instance.id}: {serializer.errors}")
                return api_response(
                    success=False,
                    message="User update failed.",
                    errors=serializer.errors,
                    status_code=status.HTTP_400_BAD_REQUEST
                )
            self.perform_update(serializer)
            
            is_now_active = serializer.instance.is_active
            if was_active and not is_now_active:
                log_crud_event('users', request, 'User Disabled', instance.id, f"Email: {instance.email}")
            else:
                log_crud_event('users', request, 'User Updated', instance.id, f"Email: {instance.email}")

            return api_response(success=True, message="User updated successfully.", data=serializer.data)
        except Exception as exc:
            log_error('users', f"User update error for #{kwargs.get('pk')}: {exc}", exc_info=True)
            raise exc

    def destroy(self, request, *args, **kwargs):
        try:
            instance = self.get_object()
            user_id = instance.id
            email = instance.email
            self.perform_destroy(instance)
            log_crud_event('users', request, 'User Disabled', user_id, f"Email: {email}")
            return api_response(success=True, message="User deleted successfully.", data={})
        except Exception as exc:
            log_error('users', f"User deletion error for #{kwargs.get('pk')}: {exc}", exc_info=True)
            raise exc
