from django.shortcuts import render
import core.backend.initialize_dataframe as Initialize_Dataframe

# Create your views here.
#Note Render the home page
def home(request):
    return render(request, 'home.html', {})

def route_graph(request, graph_name, graph_specificity, stockroom_item):
    print(graph_specificity)
    context = {"Data": Initialize_Dataframe.Call_Functions_for_Dataframe(graph_specificity, stockroom_item)}
    
    return render(request, "graph/base_graph.html", context)


