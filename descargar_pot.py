"""Descarga la capa de tratamientos urbanos del POT (Acuerdo 48 de 2014) del servidor de mapas del Distrito.

Uso (desde la carpeta visor/, con internet, en TU computador):
    python3 descargar_pot.py [data/geo/pot_tratamientos.geojson]

Sin librerías externas. Pide la capa por páginas (el servidor entrega máximo 2000 registros por consulta)
y guarda un solo GeoJSON en WGS84 (lat/lon), el formato que usa el resto del proyecto.

Si el servidor responde 403, el script imprime la dirección para abrirla en el navegador
(el reto avisa que las descargas automáticas pueden estar bloqueadas).
"""
import json
import sys
import urllib.error
import urllib.parse
import urllib.request
from collections import Counter
from datetime import date
from pathlib import Path

SERVICIO = "https://www.medellin.gov.co/servidormapas/rest/services/ordenamiento_ter/VM_22_Tratamientos_Urbanos/MapServer/0"
# lon_min, lat_min, lon_max, lat_max: el mismo recuadro de las capas de OpenStreetMap del proyecto
RECUADRO = (-75.64, 6.14, -75.52, 6.29)
PAGINA = 1000
CAMPO_TRATAMIENTO = "tratamiento"   # debe coincidir con norma.campo_tratamiento de config/parametros.yaml


def parametros(offset=0, cantidad=PAGINA):
    return {
        "where": "1=1",
        "geometry": ",".join(str(x) for x in RECUADRO),
        "geometryType": "esriGeometryEnvelope",
        "inSR": 4326,
        "spatialRel": "esriSpatialRelIntersects",
        "outFields": "*",
        "outSR": 4326,           # el servicio guarda en EPSG:9377; pedimos que lo entregue en lat/lon
        "returnGeometry": "true",
        "orderByFields": "objectid",   # orden estable para que las páginas no se repitan
        "resultOffset": offset,
        "resultRecordCount": cantidad,
        "f": "geojson",
    }


def url_navegador():
    """Dirección para pegar en el navegador si el script es bloqueado."""
    return SERVICIO + "/query?" + urllib.parse.urlencode(parametros(0, 2000))


def pedir(servicio, offset):
    url = servicio + "/query?" + urllib.parse.urlencode(parametros(offset))
    req = urllib.request.Request(url, headers={
        "User-Agent": "Mozilla/5.0 (compatible; reto-ficha-venture-one)",
        "Accept": "application/geo+json, application/json",
    })
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.load(r)


def descargar(servicio=None):
    """Devuelve la lista de features de todas las páginas."""
    servicio = servicio or SERVICIO
    feats, offset = [], 0
    while True:
        datos = pedir(servicio, offset)
        if "error" in datos:
            raise RuntimeError(f"El servidor respondió con error: {datos['error']}")
        lote = datos.get("features", [])
        feats += lote
        print(f"  página desde {offset}: {len(lote)} polígonos")
        if not lote or (len(lote) < PAGINA and not datos.get("exceededTransferLimit")):
            return feats
        offset += len(lote)


def revisar(feats):
    """Avisos básicos de calidad antes de guardar."""
    tipos = Counter((f.get("geometry") or {}).get("type") for f in feats)
    print("geometrías:", dict(tipos))
    if not feats:
        sys.exit("La capa llegó vacía. Revisa el recuadro o prueba la dirección del navegador.")
    if set(tipos) - {"Polygon", "MultiPolygon"}:
        print("AVISO: hay geometrías que no son polígonos; el cálculo las ignora.")
    props = feats[0]["properties"]
    if CAMPO_TRATAMIENTO not in props:
        print(f"AVISO: no existe el campo '{CAMPO_TRATAMIENTO}'. Campos disponibles: {sorted(props)}")
        return
    valores = Counter(f["properties"].get(CAMPO_TRATAMIENTO) for f in feats)
    vacios = valores.pop(None, 0) + valores.pop("", 0)
    print(f"valores de '{CAMPO_TRATAMIENTO}' ({len(valores)} distintos, {vacios} vacíos):")
    for v, n in valores.most_common():
        print(f"  {n:4d}  {v}")


def main():
    salida = Path(sys.argv[1] if len(sys.argv) > 1 else "data/geo/pot_tratamientos.geojson")
    print("Descargando tratamientos del POT…")
    try:
        feats = descargar()
    except urllib.error.HTTPError as e:
        print(f"\nEl servidor respondió {e.code}.")
        if e.code in (403, 429):
            print("Probablemente bloquea descargas automáticas. Haz esto desde el navegador:\n")
            print("  1) Abre esta dirección:\n     " + url_navegador())
            print(f"  2) Guarda el resultado como {salida} (Archivo > Guardar como, formato .geojson o .json).")
            print("  3) Si el archivo trae exactamente 2000 polígonos, faltan más: repite cambiando resultOffset=2000 y une las listas 'features'.")
        sys.exit(1)
    except (urllib.error.URLError, RuntimeError) as e:
        sys.exit(f"No pude descargar la capa: {e}")

    revisar(feats)
    salida.parent.mkdir(parents=True, exist_ok=True)
    salida.write_text(json.dumps({
        "type": "FeatureCollection",
        "metadata": {
            "fuente": "Alcaldía de Medellín · servidor de mapas · VM_22_Tratamientos_Urbanos (POT, Acuerdo 48 de 2014)",
            "servicio": SERVICIO,
            "fecha_descarga": date.today().isoformat(),
            "recuadro_lon_lat": list(RECUADRO),
        },
        "features": feats,
    }, ensure_ascii=False), encoding="utf-8")
    print(f"\n{len(feats)} polígonos -> {salida}")


if __name__ == "__main__":
    main()
