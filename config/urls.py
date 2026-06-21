"""
URL configuration for config project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/6.0/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path , include
from home.views import home_view
from appointment.views import appointment_view
from contact.views import contact_view
from book.views import book_view
from django.views.generic import TemplateView
from django.conf import settings
from django.conf.urls.static import static
from django.contrib.auth.views import LogoutView


urlpatterns = [
    path('admin/', admin.site.urls),
    path('', home_view, name='home_page'),
    path('appointment/', appointment_view, name='appointment_page'),
    path('contact/', contact_view, name='contact_page'),
    path("book/", book_view, name="book_page"),
    path('auth/', TemplateView.as_view(template_name="login.html"), name='auth'),
    path('profile/', TemplateView.as_view(template_name="profile.html"), name='profile'),
    path('logout/', LogoutView.as_view(next_page='home_page'), name='logout'),

]
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)