#pylint: disable=no-member
from django.db.models import Sum
from django.db.models.functions import Coalesce
from rest_framework import viewsets
from django.db import transaction
from rest_framework.permissions import IsAuthenticatedOrReadOnly
from rest_framework.exceptions import ValidationError
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.filters import OrderingFilter
from .serializers import ProductosSerializers, VarianteProductoSerializer
from .models import Productos, VarianteProducto
from .utils import borrar_imagen_cloudinary
from .filters import SpanishProductSearchFilter

class ProductosViewSet(viewsets.ModelViewSet):
    queryset = Productos.objects.all()
    serializer_class = ProductosSerializers
    permission_classes = [IsAuthenticatedOrReadOnly]
    filter_backends = [
        DjangoFilterBackend,
        SpanishProductSearchFilter,
        OrderingFilter
    ]
    filterset_fields = ['categoria']
    search_fields = ['nombre', 'referencia']
    ordering_fields = ['fecha_creacion', 'categoria']

    def get_queryset(self):
        productos = (
            Productos.objects
            .select_related('categoria')
            .annotate(stock_total=Coalesce(Sum('variantes__cantidad'), 0))
        )

        return productos

    # para eliminar las imágenes de cloudinary al borrar un producto
    @transaction.atomic
    def perform_destroy(self, instance):
        public_ids = [img.imagen.public_id for img in instance.imagenes.all()]
        instance.delete()

        for pid in public_ids:
            transaction.on_commit(lambda pid=pid: borrar_imagen_cloudinary(pid))

class VarianteProductoViewset(viewsets.ModelViewSet):
    queryset = VarianteProducto.objects.all()
    serializer_class = VarianteProductoSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]

    def perform_destroy(self, instance):
        # verifica si es la última variante del producto
        if VarianteProducto.objects.filter(producto=instance.producto).count() <= 1:
            raise ValidationError(
                "no se puede eliminar la última variante del producto."
            )
        instance.delete()
