"""Tratamiento del POT de un inmueble: punto en polígono, sin librerías externas.

Dos usos:

1) En el notebook / pipeline (reemplaza el bloque de norma de la ficha):
       import json
       from norma_pot import bloque_norma
       POT = json.load(open("data/geo/pot_tratamientos.geojson", encoding="utf-8"))
       norma = bloque_norma(inmueble, POT, campo="tratamiento", municipios=("medellin",))

2) Desde la terminal, para ver el resultado de cada ficha antes de regenerarlas:
       python3 norma_pot.py data/geo/pot_tratamientos.geojson ventureone_resultados_mvp/mvp
"""
import json
import sys
from pathlib import Path


def _en_anillo(lon, lat, anillo):
    """Trazado de rayo: ¿el punto cae dentro de este anillo?"""
    dentro = False
    j = len(anillo) - 1
    for i in range(len(anillo)):
        xi, yi = anillo[i][0], anillo[i][1]
        xj, yj = anillo[j][0], anillo[j][1]
        if (yi > lat) != (yj > lat) and lon < (xj - xi) * (lat - yi) / (yj - yi) + xi:
            dentro = not dentro
        j = i
    return dentro


def _en_poligono(lon, lat, anillos):
    """El primer anillo es el borde exterior; los demás son huecos."""
    if not _en_anillo(lon, lat, anillos[0]):
        return False
    return not any(_en_anillo(lon, lat, hueco) for hueco in anillos[1:])


def punto_en_geometria(lon, lat, geom):
    if not geom:
        return False
    if geom["type"] == "Polygon":
        return _en_poligono(lon, lat, geom["coordinates"])
    if geom["type"] == "MultiPolygon":
        return any(_en_poligono(lon, lat, p) for p in geom["coordinates"])
    return False


def _coordenadas(inmueble):
    """Acepta una fila del CSV (lat, lon) o una ficha (inmueble.coordenadas)."""
    if "coordenadas" in inmueble:
        c = inmueble["coordenadas"]
        return float(c["lon"]), float(c["lat"])
    return float(inmueble["lon"]), float(inmueble["lat"])


def bloque_norma(inmueble, pot, campo="tratamiento", municipios=("medellin",)):
    """Devuelve el bloque 'norma' de la ficha: tratamiento_pot, estado y motivo.

    estado: encontrado | fuera_de_capa | pendiente_capa | no_disponible
    """
    if str(inmueble.get("municipio", "")).strip().lower() not in municipios:
        return {"tratamiento_pot": None, "estado": "no_disponible",
                "motivo": "La capa POT cubre solo: " + ", ".join(municipios)}
    if not pot:
        return {"tratamiento_pot": None, "estado": "pendiente_capa",
                "motivo": "Falta el archivo data/geo/pot_tratamientos.geojson"}
    lon, lat = _coordenadas(inmueble)
    aciertos = [f for f in pot["features"] if punto_en_geometria(lon, lat, f.get("geometry"))]
    if not aciertos:
        return {"tratamiento_pot": None, "estado": "fuera_de_capa",
                "motivo": "El punto no cae en ningún polígono de la capa"}
    valor = aciertos[0]["properties"].get(campo)
    motivo = f"Polígono del POT que contiene el punto (campo '{campo}')"
    if len(aciertos) > 1:
        motivo += f"; el punto cae en {len(aciertos)} polígonos y se usó el primero"
    return {"tratamiento_pot": valor, "estado": "encontrado", "motivo": motivo}


def _principal():
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    pot = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    campo = sys.argv[3] if len(sys.argv) > 3 else "tratamiento"
    print(f"{'inmueble':9} {'municipio':9} {'estado':15} tratamiento")
    for p in sorted(Path(sys.argv[2]).glob("INM-*.json")):
        ficha = json.loads(p.read_text(encoding="utf-8"))
        n = bloque_norma(ficha["inmueble"], pot, campo)
        print(f"{ficha['id_inmueble']:9} {ficha['inmueble']['municipio']:9} {n['estado']:15} {n['tratamiento_pot']}")


if __name__ == "__main__":
    _principal()
