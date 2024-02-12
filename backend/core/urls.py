from django.urls import path
from core import views
from .views import MyOwnView


urlpatterns = [
    #Note Calls the "home" function in "views"
    path('', views.home, name='home'),
    path('graph/<str:graph_name>/<str:graph_specificity>/<str:stockroom_item>/', views.route_graph, name='graph_route'),
    path('data/<str:graph_specificity>/<str:stockroom_item>/', MyOwnView.as_view())

]