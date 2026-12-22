from django.db import models


class IletisimMesaji(models.Model):
    ad = models.CharField(max_length=100)
    email = models.EmailField()
    mesaj = models.TextField()
    olusturulma_tarihi = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.ad} ({self.email})"
