from django.contrib import admin
from django.urls import path
from quran.views import quran_view

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', quran_view, name='quran-view'),
]
