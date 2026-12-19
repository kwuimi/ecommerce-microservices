from django.db import models

class Produit(models.Model):
    nom = models.CharField(max_length=100)
    description = models.TextField()
    type = models.CharField(max_length=50)
    prix = models.FloatField()
    quantite = models.IntegerField()
    def __str__(self):
        return self.nom