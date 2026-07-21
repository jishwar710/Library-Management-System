from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import RegisterView, LoginView, ProfileView, LogoutView, CustomTokenRefreshView, UserViewSet

router = DefaultRouter(trailing_slash=False)
router.register('users', UserViewSet, basename='user')

urlpatterns = [
    path('register', RegisterView.as_view(), name='auth_register'),
    path('register/', RegisterView.as_view(), name='auth_register_slash'),
    path('login', LoginView.as_view(), name='auth_login'),
    path('login/', LoginView.as_view(), name='auth_login_slash'),
    path('token/refresh', CustomTokenRefreshView.as_view(), name='token_refresh'),
    path('token/refresh/', CustomTokenRefreshView.as_view(), name='token_refresh_slash'),
    path('profile', ProfileView.as_view(), name='auth_profile'),
    path('profile/', ProfileView.as_view(), name='auth_profile_slash'),
    path('logout', LogoutView.as_view(), name='auth_logout'),
    path('logout/', LogoutView.as_view(), name='auth_logout_slash'),
    path('', include(router.urls)),
]
