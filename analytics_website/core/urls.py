from django.urls import path
from core import views


urlpatterns = [
    #Note Calls the "home" function in "views"
    path('', views.home, name='home'),
    path('graph/<str:graph_name>/<str:graph_specificity>/<str:stockroom_item>/', views.graph_route, name='graph_route')
    # path('graph/<str:graph_name>/<str:item>/', views.new_route)

]