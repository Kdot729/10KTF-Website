from django.urls import path
from core import views
from .views import MyOwnView


urlpatterns = [
    #Note Calls the "home" function in "views"
    path('', views.home, name='home'),
    path('graph/<str:graph_category>/<str:graph_classification>/<str:nft>/', views.route_graph, name='graph_route'),
    path('data/<str:graph_classification>/<str:nft>/', MyOwnView.as_view())

]