from django.shortcuts import render
import core.backend.initialize_dataframe as Create_Graph

# Create your views here.
#Note Render the home page
def home(request):
    return render(request, 'home.html', {})

def route_graph(request, graph_name, graph_specificity, stockroom_item):
    print(graph_specificity)
    context = {"Data": Create_Graph.Load_Graph(graph_specificity, stockroom_item)}
    
    return render(request, "graph/base_graph.html", context)


