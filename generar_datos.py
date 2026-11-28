"""Prepara los datos del visor.

Uso (desde la carpeta visor/):
    python3 generar_datos.py ruta/a/mvp [ruta/a/data/geo]

- Con la carpeta mvp/ genera datos.js (las fichas).
- Si además das la carpeta con transporte.geojson y equipamientos.geojson,
  genera datos_geo.js (puntos compactos + un informe de calidad de cada capa).
"""
import json
import math
import sys
from collections import Counter, defaultdict
from pathlib import Path


def fichas(carpeta):
    lista = [json.loads(p.read_text(encoding="utf-8")) for p in sorted(carpeta.glob("INM-*.json"))]
    if not lista:
        sys.exit(f"No encontré fichas INM-*.json en: {carpeta.resolve()}")
    Path("datos.js").write_text(
        "// Generado por generar_datos.py. No editar a mano.\n"
        "window.FICHAS = " + json.dumps(lista, ensure_ascii=False, indent=1) + ";\n",
        encoding="utf-8",
    )
    print(f"{len(lista)} fichas -> datos.js")


def metros(lat1, lon1, lat2, lon2):
    """Distancia aproximada en metros (suficiente para distancias cortas)."""
    dx = (lon1 - lon2) * 111320 * math.cos(math.radians((lat1 + lat2) / 2))
    dy = (lat1 - lat2) * 110540
    return math.hypot(dx, dy)


def informe(nombre_capa, geojson, campo_grupo):
    """Revisa una capa y devuelve un diccionario con sus problemas."""
    feats = geojson["features"]
    bbox = (geojson.get("metadata") or {}).get("bbox")  # [lat_min, lon_min, lat_max, lon_max]
    sin_nombre = [f for f in feats if not (f["properties"].get("nombre") or "").strip()]
    ids = Counter(f["properties"].get("osm_id") for f in feats)
    coords = Counter(tuple(f["geometry"]["coordinates"]) for f in feats)

    fuera = 0
    if bbox:
        for f in feats:
            lon, lat = f["geometry"]["coordinates"]
            if not (bbox[0] <= lat <= bbox[2] and bbox[1] <= lon <= bbox[3]):
                fuera += 1

    # Mismo nombre y misma categoría a menos de 30 m: probable duplicado.
    grupos = defaultdict(list)
    for f in feats:
        n = (f["properties"].get("nombre") or "").strip().lower()
        if n:
            grupos[(n, f["properties"].get(campo_grupo))].append(f["geometry"]["coordinates"])
    cercanos = 0
    for pts in grupos.values():
        for i in range(len(pts)):
            for j in range(i + 1, len(pts)):
                if metros(pts[i][1], pts[i][0], pts[j][1], pts[j][0]) < 30:
                    cercanos += 1

    return {
        "capa": nombre_capa,
        "total": len(feats),
        "por_grupo": dict(Counter(f["properties"].get(campo_grupo) for f in feats)),
        "sin_nombre": len(sin_nombre),
        "sin_nombre_por_grupo": dict(Counter(f["properties"].get(campo_grupo) for f in sin_nombre)),
        "osm_id_repetidos": sum(1 for v in ids.values() if v > 1),
        "coordenadas_repetidas": sum(1 for v in coords.values() if v > 1),
        "fuera_del_bbox": fuera,
        "pares_duplicados_30m": cercanos,
    }


def capas(carpeta):
    t = json.loads((carpeta / "transporte.geojson").read_text(encoding="utf-8"))
    e = json.loads((carpeta / "equipamientos.geojson").read_text(encoding="utf-8"))

    def compactar(g, campo):
        # [lat, lon, grupo, nombre]: mucho más liviano que el GeoJSON completo
        return [
            [round(f["geometry"]["coordinates"][1], 6), round(f["geometry"]["coordinates"][0], 6),
             f["properties"].get(campo), (f["properties"].get("nombre") or "").strip()]
            for f in g["features"]
        ]

    calidad = [
        informe("transporte", t, "sistema"),
        informe("equipamientos", e, "categoria"),
    ]
    salida = (
        "// Generado por generar_datos.py. No editar a mano.\n"
        f"window.FECHA_OSM = {json.dumps(t['metadata']['fecha_osm'])};\n"
        f"window.TRANSPORTE = {json.dumps(compactar(t, 'sistema'), ensure_ascii=False)};\n"
        f"window.EQUIPAMIENTOS = {json.dumps(compactar(e, 'categoria'), ensure_ascii=False)};\n"
        f"window.CALIDAD_GEO = {json.dumps(calidad, ensure_ascii=False, indent=1)};\n"
    )
    Path("datos_geo.js").write_text(salida, encoding="utf-8")
    print(f"{len(t['features'])} estaciones y {len(e['features'])} equipamientos -> datos_geo.js")


if len(sys.argv) < 2:
    sys.exit(__doc__)
fichas(Path(sys.argv[1]))
if len(sys.argv) > 2:
    capas(Path(sys.argv[2]))
