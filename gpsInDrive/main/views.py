import pandas as pd
import numpy as np
from rest_framework.decorators import api_view
from rest_framework.response import Response

# Загружаем CSV один раз
df = pd.read_csv("../geo_locations_astana_hackathon")

# Фильтрация «мусора»

df = df.drop_duplicates()
df = df[df["azm"].between(0, 360)]
df = df[(df["lat"].between(-90, 90)) & (df["lng"].between(-180, 180))]
df = df[(df["alt"] > 200) & (df["alt"] < 500)]
df = df[(df["spd"] >= 0) & (df["spd"] < 150)]

@api_view(["GET"])
def json_view(request):
    grouped = df.groupby("randomized_id").agg({
        "lat": "median",
        "lng": "median",
        "spd": "median",
        "alt": "median",
        "azm": "median"
    }).reset_index()

    data = grouped.to_dict(orient="records")
    return Response({"points": data})

@api_view(["GET"])
def danger_zones_view(request):

    speed_limit = 33

    danger_points = df[df["spd"] > speed_limit]

    # Чтобы не спамить одинаковыми точками — сгруппируем
    grouped = danger_points.groupby(["lat", "lng"]).agg({
        "spd": "max",
        "randomized_id": "count"
    }).reset_index()

    data = grouped.to_dict(orient="records")

    return Response({"danger_zones": data})
