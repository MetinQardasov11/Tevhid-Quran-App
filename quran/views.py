from django.shortcuts import render
from .models import Language

def quran_view(request):
    languages = Language.objects.all()
    return render(request, 'quran.html', {'languages': languages})