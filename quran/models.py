from django.db import models

class Language(models.Model):
    title = models.CharField(max_length=100, verbose_name="Dil adı")
    code = models.CharField(max_length=10, verbose_name="Dil kodu")

    class Meta:
        verbose_name = "Dil"
        verbose_name_plural = "Dillər"

    def __str__(self):
        return f"{self.title} ({self.code})"