from django.http import HttpResponse


def home(request):
    return HttpResponse("<h1>Merhaba, omerarda.com yakında yayında!</h1>")
