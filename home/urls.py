from django.urls import path
from .import views

app_name = 'home'

urlpatterns = [
    path("",views.music_list,name='music_list'),
]