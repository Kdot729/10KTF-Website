from django.shortcuts import render
import core.backend.Create_Graph as Create_Graph

# Create your views here.
#Note Render the home page
def home(request):
    return render(request, 'home.html', {})

def route_graph(request, graph_name, graph_specificity, stockroom_item):

    context = {"Data": Create_Graph.Load_Graph(graph_name, graph_specificity, stockroom_item)}
    
    print(context["Data"][0]["Date"])
    return render(request, "graph/base_graph.html", context)

# def create_graph(request, graph_name, graph_specificity, stockroom_item):
#     Create_Graph.Load_Graph(request, graph_name, graph_specificity, stockroom_item)
#     return render(request, {"Data": Create_Graph.Load_Graph(request, graph_name, graph_specificity, stockroom_item)})

