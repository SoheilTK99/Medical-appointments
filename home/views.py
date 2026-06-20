from django.shortcuts import render
from .models import Home

def home_view(request):

    doctor_list = Home.objects.all()
    context = {
        'doctors': doctor_list
    }
    
    return render(request, 'home.html',context)
