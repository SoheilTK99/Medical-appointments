from django.shortcuts import render, get_object_or_404, redirect
from home.models import Home

def book_view(request):
    doctor_id = request.GET.get('doctorid')
    
    # اگر آیدی نداشتیم، کاربر را به صفحه اصلی بفرست
    if not doctor_id:
        return redirect('home_page')
    
    # پیدا کردن دکتر
    doctor = get_object_or_404(Home, id=doctor_id)
    
    # ارسال به قالب
    context = {
        'doctor': doctor
    }
    return render(request, 'book.html', context)