from django.shortcuts import render

# Create your views here.
#Note Render the home page
def home(request):
    return render(request, 'home.html', {})