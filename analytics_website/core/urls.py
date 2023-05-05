from django.urls import path
from core import views

#Note Add the home page as a url pattern
urlpatterns = [
    path('', views["home"], name='home')
]