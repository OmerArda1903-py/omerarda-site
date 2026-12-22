from django.shortcuts import redirect, render

from .models import IletisimMesaji


def home(request):
    mesaj_gonderildi = False
    if request.method == "POST":
        ad = request.POST.get("ad", "").strip()
        email = request.POST.get("email", "").strip()
        mesaj = request.POST.get("mesaj", "").strip()

        if ad and email and mesaj:
            IletisimMesaji.objects.create(ad=ad, email=email, mesaj=mesaj)
            mesaj_gonderildi = True

    return render(request, "home.html", {"mesaj_gonderildi": mesaj_gonderildi})
