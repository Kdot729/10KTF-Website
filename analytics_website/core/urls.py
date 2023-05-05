from django.urls import path
from core import views


urlpatterns = [
    #Note Calls the "home" function in "views"
    path('', views.home, name='home')
]