from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import EmployeeViewSet,register


router = DefaultRouter()

router.register(
    'employees',
    EmployeeViewSet,
    basename='employees'
)


urlpatterns = [
    path('', include(router.urls)),
    path('register/',register),
]