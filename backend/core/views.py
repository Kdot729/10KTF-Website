from django.shortcuts import render
import core.backend.quering as Querying
from rest_framework.views import APIView
from rest_framework.response import Response
# Create your views here.
#Note Render the home page
def home(request):
    return render(request, 'home.html', {})

def route_graph(request, graph_category, graph_classification, nft):
    
    return render(request, "graph/base_graph.html")

class MyOwnView(APIView):

    def get(self, request, graph_classification, nft):
        return Response(Querying.Querying(graph_classification, nft))
