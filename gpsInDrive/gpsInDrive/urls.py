from django.urls import path
from main.views import json_view, danger_zones_view

urlpatterns = [
    path("api/points/", json_view, name="points"),
    path('api/dangerzones/', danger_zones_view, name='dangerzones')
]
