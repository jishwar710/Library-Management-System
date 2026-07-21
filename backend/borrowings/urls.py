from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import BorrowRecordViewSet, dashboard_stats

router = DefaultRouter(trailing_slash=False)
router.register('borrowings', BorrowRecordViewSet, basename='borrowing')

urlpatterns = [
    path('dashboard/stats', dashboard_stats, name='dashboard-stats'),
    path('', include(router.urls)),
]
