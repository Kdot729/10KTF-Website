from django.shortcuts import render

# Create your views here.
#Note Render the home page
def home(request):
    return render(request, 'home.html', {})

def route_graph(request, graph_name, graph_specificity, stockroom_item):
    print("request", request)
    return render(request, 'graph/base_graph.html', {})

