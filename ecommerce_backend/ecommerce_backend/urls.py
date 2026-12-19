from django.contrib import admin
from django.urls import path, include
from rest_framework import routers
from produits.views import ProduitViewSet

router = routers.DefaultRouter()
router.register(r'produits', ProduitViewSet)

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include(router.urls)),
]