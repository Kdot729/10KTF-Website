from django.shortcuts import render

# Create your views here.
#Note Render the home page
def home(request):
    return render(request, 'home.html', {})

def graph_route(request, graph_name, graph_specificity, stockroom_item):
    print("bor")
    return render(request, 'graph/base_graph.html', {})

# def new_route(request, graph_name, item):
#     print("dfsdfs")
#     return render(request, 'graph/base_graph.html', {})
