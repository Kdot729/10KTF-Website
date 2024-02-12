from django.shortcuts import render
import core.backend.quering as Querying
from rest_framework.views import APIView
from rest_framework.response import Response
# Create your views here.
#Note Render the home page
def home(request):
    return render(request, 'home.html', {})

def route_graph(request, graph_name, graph_specificity, stockroom_item):
    
    return render(request, "graph/base_graph.html")

class MyOwnView(APIView):

    def get(self, request, graph_specificity, stockroom_item):
        return Response(Querying.Querying(graph_specificity, stockroom_item))
