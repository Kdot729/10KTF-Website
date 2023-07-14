from django.shortcuts import render
import core.backend.initialize_dataframe as Initialize_Dataframe
from rest_framework.views import APIView
from rest_framework.response import Response

# Create your views here.
#Note Render the home page
def home(request):
    return render(request, 'home.html', {})

def route_graph(request, graph_name, graph_specificity, stockroom_item):
    context = {"Data": Initialize_Dataframe.Call_Functions_for_Dataframe(graph_specificity, stockroom_item)}
    
    return render(request, "graph/base_graph.html", context)

# TODO Harded the data path for now
class MyOwnView(APIView):

    def get(self, request, graph_specificity, stockroom_item):
        return Response({"Data": Initialize_Dataframe.Call_Functions_for_Dataframe(graph_specificity, stockroom_item)})
