from django.db import models
from django.utils.translation import gettext as _


class Home(models.Model):

    EXPERTISE_TYPE = (
        ('Dermatology','پوست، مو و زیبایی'),
        ('Cardiology','قلب و عروق'),
        ('Obstetrics & Gynecology','زنان و زایمان'),
        ('Pediatrics','اطفال'),
        ('Neurology','مغز و اعصاب'),
        ('Orthopedics','ارتوپد'),
        ('Otolaryngology (ENT)','گوش، حلق و بینی'),
        ('Ophthalmology','چشم‌پزشکی'),
    )

    name = models.CharField(("نام پزشک"),max_length=20)
    image = models.ImageField(("تصویر"),upload_to='image/', null=True, blank=True)
    expertise = models.CharField(("تخصص"),choices=EXPERTISE_TYPE, default='Pediatrics')
    city = models.CharField(("شهر"))
    address = models.CharField(("آدرس"), default='تهران')
    rate = models.FloatField(("امتیاز"))
    history = models.IntegerField(("میزان تجربه (سال)"))


    def __str__(self):
        return self.name


