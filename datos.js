// Generado por generar_datos.py. No editar a mano.
window.FICHAS = [
 {
  "id_inmueble": "INM-01",
  "inmueble": {
   "direccion": "Cra 36A con Calle 41",
   "barrio": "El Salvador",
   "municipio": "medellin",
   "zona": "buenos_aires_el_salvador",
   "area_m2": 73.0,
   "estado_texto": "Remodelar",
   "estado": "por_remodelar",
   "coordenadas": {
    "lat": 6.238961,
    "lon": -75.560963,
    "precision": "cruce",
    "fuente": "OSM cruce Carrera 36A x Calle 41 (separación 0 m)"
   }
  },
  "mercado": {
   "estado_referencia": "por_remodelar",
   "precio_m2": {
    "n": 10,
    "mediana": 4555556,
    "promedio": 4250665,
    "minimo": 2247191,
    "maximo": 5214286,
    "desviacion": 943969,
    "coef_variacion": 0.2221
   },
   "confianza": {
    "nivel": "media",
    "motivo": "10 comparables (mínimo 3) y coeficiente de variación 22.21% (máximo 25%)"
   },
   "comparables": [
    {
     "origen": "extension_poligono.xlsx:REMODELAR:73",
     "id_anuncio": "",
     "fuente": "facebook",
     "area_m2": 89.0,
     "precio": 200000000,
     "precio_m2": 2247191
    },
    {
     "origen": "extension_poligono.xlsx:REMODELAR:90",
     "id_anuncio": "",
     "fuente": "facebook",
     "area_m2": 86.0,
     "precio": 265000000,
     "precio_m2": 3081395
    },
    {
     "origen": "extension_poligono.xlsx:REMODELAR:83",
     "id_anuncio": "fincaraiz:192609616",
     "fuente": "fincaraiz",
     "area_m2": 65.0,
     "precio": 250000000,
     "precio_m2": 3846154
    },
    {
     "origen": "extension_poligono.xlsx:Bombona:18",
     "id_anuncio": "fincaraiz:193000855",
     "fuente": "fincaraiz",
     "area_m2": 60.0,
     "precio": 260000000,
     "precio_m2": 4333333
    },
    {
     "origen": "extension_poligono.xlsx:REMODELAR:80",
     "id_anuncio": "fincaraiz:192947650",
     "fuente": "fincaraiz",
     "area_m2": 54.0,
     "precio": 240000000,
     "precio_m2": 4444444
    },
    {
     "origen": "extension_poligono.xlsx:Bombona:16",
     "id_anuncio": "fincaraiz:192983429",
     "fuente": "fincaraiz",
     "area_m2": 60.0,
     "precio": 280000000,
     "precio_m2": 4666667
    },
    {
     "origen": "extension_poligono.xlsx:Bombona:11",
     "id_anuncio": "fincaraiz:191865763",
     "fuente": "fincaraiz",
     "area_m2": 52.0,
     "precio": 247000000,
     "precio_m2": 4750000
    },
    {
     "origen": "extension_poligono.xlsx:REMODELAR:82",
     "id_anuncio": "fincaraiz:193042067",
     "fuente": "fincaraiz",
     "area_m2": 67.0,
     "precio": 320000000,
     "precio_m2": 4776119
    },
    {
     "origen": "extension_poligono.xlsx:Bombona:17",
     "id_anuncio": "fincaraiz:191508829",
     "fuente": "fincaraiz",
     "area_m2": 68.0,
     "precio": 350000000,
     "precio_m2": 5147059
    },
    {
     "origen": "extension_poligono.xlsx:Bombona:13",
     "id_anuncio": "fincaraiz:191455271",
     "fuente": "fincaraiz",
     "area_m2": 70.0,
     "precio": 365000000,
     "precio_m2": 5214286
    }
   ],
   "precio_m2_por_estado_en_zona": {
    "remodelado": {
     "n": 0,
     "mediana": null
    },
    "habitable": {
     "n": 15,
     "mediana": 3909091
    },
    "por_remodelar": {
     "n": 18,
     "mediana": 4708333
    }
   }
  },
  "calidad_datos_zona": {
   "anuncios_en_zona": 82,
   "duplicados_eliminados": 28,
   "anuncios_unicos": 54,
   "anuncios_invalidos": {
    "estado_sin_clasificar": 20,
    "sin_area": 1
   },
   "anuncios_validos": 33
  },
  "entorno": {
   "radio_busqueda_m": 800,
   "estacion_mas_cercana": {
    "nombre": "Bicentenario",
    "sistema": "tranvia",
    "distancia_m": 605
   },
   "estaciones_en_radio": 2,
   "equipamientos_en_radio": {
    "educacion": 35,
    "salud": 4,
    "parques": 14,
    "abastecimiento": 7,
    "seguridad": 1,
    "cultura": 4
   },
   "aproximado": false
  },
  "norma": {
   "tratamiento_pot": null,
   "estado": "encontrado",
   "motivo": "Polígono del POT que contiene el punto (campo 'TRATAMIENTO')"
  },
  "datos_faltantes": [
   "fecha_publicacion_comparables",
   "precios_de_cierre"
  ],
  "metadatos": {
   "version_parametros": "1.0",
   "fecha_generacion": "2026-11-28",
   "fecha_capas_osm": "2026-11-13T23:03:06Z",
   "fuentes": [
    "data/anuncios_muestra.csv",
    "OpenStreetMap (ODbL)",
    "data/geo/pot_tratamientos.geojson"
   ]
  }
 },
 {
  "id_inmueble": "INM-02",
  "inmueble": {
   "direccion": "Cra 38B # 40A-29",
   "barrio": "El Salvador",
   "municipio": "medellin",
   "zona": "buenos_aires_el_salvador",
   "area_m2": 57.0,
   "estado_texto": "Remodelar",
   "estado": "por_remodelar",
   "coordenadas": {
    "lat": 6.23908,
    "lon": -75.561813,
    "precision": "cruce",
    "fuente": "OSM cruce Carrera 38B x Calle 40A (separación 12 m)"
   }
  },
  "mercado": {
   "estado_referencia": "por_remodelar",
   "precio_m2": {
    "n": 13,
    "mediana": 4776119,
    "promedio": 5016885,
    "minimo": 3846154,
    "maximo": 6744186,
    "desviacion": 847683,
    "coef_variacion": 0.169
   },
   "confianza": {
    "nivel": "media",
    "motivo": "13 comparables (mínimo 3) y coeficiente de variación 16.90% (máximo 25%)"
   },
   "comparables": [
    {
     "origen": "extension_poligono.xlsx:REMODELAR:83",
     "id_anuncio": "fincaraiz:192609616",
     "fuente": "fincaraiz",
     "area_m2": 65.0,
     "precio": 250000000,
     "precio_m2": 3846154
    },
    {
     "origen": "extension_poligono.xlsx:Bombona:18",
     "id_anuncio": "fincaraiz:193000855",
     "fuente": "fincaraiz",
     "area_m2": 60.0,
     "precio": 260000000,
     "precio_m2": 4333333
    },
    {
     "origen": "extension_poligono.xlsx:El salvador:9",
     "id_anuncio": "",
     "fuente": "facebook",
     "area_m2": 50.34,
     "precio": 220000000,
     "precio_m2": 4370282
    },
    {
     "origen": "extension_poligono.xlsx:REMODELAR:80",
     "id_anuncio": "fincaraiz:192947650",
     "fuente": "fincaraiz",
     "area_m2": 54.0,
     "precio": 240000000,
     "precio_m2": 4444444
    },
    {
     "origen": "extension_poligono.xlsx:Bombona:16",
     "id_anuncio": "fincaraiz:192983429",
     "fuente": "fincaraiz",
     "area_m2": 60.0,
     "precio": 280000000,
     "precio_m2": 4666667
    },
    {
     "origen": "extension_poligono.xlsx:Bombona:11",
     "id_anuncio": "fincaraiz:191865763",
     "fuente": "fincaraiz",
     "area_m2": 52.0,
     "precio": 247000000,
     "precio_m2": 4750000
    },
    {
     "origen": "extension_poligono.xlsx:REMODELAR:82",
     "id_anuncio": "fincaraiz:193042067",
     "fuente": "fincaraiz",
     "area_m2": 67.0,
     "precio": 320000000,
     "precio_m2": 4776119
    },
    {
     "origen": "extension_poligono.xlsx:REMODELAR:81",
     "id_anuncio": "",
     "fuente": "facebook",
     "area_m2": 43.0,
     "precio": 220000000,
     "precio_m2": 5116279
    },
    {
     "origen": "extension_poligono.xlsx:Bombona:14",
     "id_anuncio": "fincaraiz:191795362",
     "fuente": "fincaraiz",
     "area_m2": 48.6,
     "precio": 250000000,
     "precio_m2": 5144033
    },
    {
     "origen": "extension_poligono.xlsx:Bombona:17",
     "id_anuncio": "fincaraiz:191508829",
     "fuente": "fincaraiz",
     "area_m2": 68.0,
     "precio": 350000000,
     "precio_m2": 5147059
    },
    {
     "origen": "extension_poligono.xlsx:Bombona:13",
     "id_anuncio": "fincaraiz:191455271",
     "fuente": "fincaraiz",
     "area_m2": 70.0,
     "precio": 365000000,
     "precio_m2": 5214286
    },
    {
     "origen": "extension_poligono.xlsx:REMODELAR:6",
     "id_anuncio": "",
     "fuente": "aviso_calle",
     "area_m2": 48.0,
     "precio": 320000000,
     "precio_m2": 6666667
    },
    {
     "origen": "extension_poligono.xlsx:REMODELAR:79",
     "id_anuncio": "arrendamientos_santafe:V12835",
     "fuente": "arrendamientos_santafe",
     "area_m2": 43.0,
     "precio": 290000000,
     "precio_m2": 6744186
    }
   ],
   "precio_m2_por_estado_en_zona": {
    "remodelado": {
     "n": 0,
     "mediana": null
    },
    "habitable": {
     "n": 15,
     "mediana": 3909091
    },
    "por_remodelar": {
     "n": 18,
     "mediana": 4708333
    }
   }
  },
  "calidad_datos_zona": {
   "anuncios_en_zona": 82,
   "duplicados_eliminados": 28,
   "anuncios_unicos": 54,
   "anuncios_invalidos": {
    "estado_sin_clasificar": 20,
    "sin_area": 1
   },
   "anuncios_validos": 33
  },
  "entorno": {
   "radio_busqueda_m": 800,
   "estacion_mas_cercana": {
    "nombre": "Bicentenario",
    "sistema": "tranvia",
    "distancia_m": 637
   },
   "estaciones_en_radio": 2,
   "equipamientos_en_radio": {
    "educacion": 36,
    "salud": 5,
    "parques": 11,
    "abastecimiento": 6,
    "seguridad": 1,
    "cultura": 4
   },
   "aproximado": false
  },
  "norma": {
   "tratamiento_pot": null,
   "estado": "encontrado",
   "motivo": "Polígono del POT que contiene el punto (campo 'TRATAMIENTO')"
  },
  "datos_faltantes": [
   "fecha_publicacion_comparables",
   "precios_de_cierre"
  ],
  "metadatos": {
   "version_parametros": "1.0",
   "fecha_generacion": "2026-11-28",
   "fecha_capas_osm": "2026-11-13T23:03:06Z",
   "fuentes": [
    "data/anuncios_muestra.csv",
    "OpenStreetMap (ODbL)",
    "data/geo/pot_tratamientos.geojson"
   ]
  }
 },
 {
  "id_inmueble": "INM-03",
  "inmueble": {
   "direccion": "Cra 38A # 39-74",
   "barrio": "El Salvador",
   "municipio": "medellin",
   "zona": "buenos_aires_el_salvador",
   "area_m2": 73.0,
   "estado_texto": "Remodelar",
   "estado": "por_remodelar",
   "coordenadas": {
    "lat": 6.237597,
    "lon": -75.562759,
    "precision": "cruce",
    "fuente": "OSM cruce Carrera 38A x Calle 39 (separación 0 m)"
   }
  },
  "mercado": {
   "estado_referencia": "por_remodelar",
   "precio_m2": {
    "n": 10,
    "mediana": 4555556,
    "promedio": 4250665,
    "minimo": 2247191,
    "maximo": 5214286,
    "desviacion": 943969,
    "coef_variacion": 0.2221
   },
   "confianza": {
    "nivel": "media",
    "motivo": "10 comparables (mínimo 3) y coeficiente de variación 22.21% (máximo 25%)"
   },
   "comparables": [
    {
     "origen": "extension_poligono.xlsx:REMODELAR:73",
     "id_anuncio": "",
     "fuente": "facebook",
     "area_m2": 89.0,
     "precio": 200000000,
     "precio_m2": 2247191
    },
    {
     "origen": "extension_poligono.xlsx:REMODELAR:90",
     "id_anuncio": "",
     "fuente": "facebook",
     "area_m2": 86.0,
     "precio": 265000000,
     "precio_m2": 3081395
    },
    {
     "origen": "extension_poligono.xlsx:REMODELAR:83",
     "id_anuncio": "fincaraiz:192609616",
     "fuente": "fincaraiz",
     "area_m2": 65.0,
     "precio": 250000000,
     "precio_m2": 3846154
    },
    {
     "origen": "extension_poligono.xlsx:Bombona:18",
     "id_anuncio": "fincaraiz:193000855",
     "fuente": "fincaraiz",
     "area_m2": 60.0,
     "precio": 260000000,
     "precio_m2": 4333333
    },
    {
     "origen": "extension_poligono.xlsx:REMODELAR:80",
     "id_anuncio": "fincaraiz:192947650",
     "fuente": "fincaraiz",
     "area_m2": 54.0,
     "precio": 240000000,
     "precio_m2": 4444444
    },
    {
     "origen": "extension_poligono.xlsx:Bombona:16",
     "id_anuncio": "fincaraiz:192983429",
     "fuente": "fincaraiz",
     "area_m2": 60.0,
     "precio": 280000000,
     "precio_m2": 4666667
    },
    {
     "origen": "extension_poligono.xlsx:Bombona:11",
     "id_anuncio": "fincaraiz:191865763",
     "fuente": "fincaraiz",
     "area_m2": 52.0,
     "precio": 247000000,
     "precio_m2": 4750000
    },
    {
     "origen": "extension_poligono.xlsx:REMODELAR:82",
     "id_anuncio": "fincaraiz:193042067",
     "fuente": "fincaraiz",
     "area_m2": 67.0,
     "precio": 320000000,
     "precio_m2": 4776119
    },
    {
     "origen": "extension_poligono.xlsx:Bombona:17",
     "id_anuncio": "fincaraiz:191508829",
     "fuente": "fincaraiz",
     "area_m2": 68.0,
     "precio": 350000000,
     "precio_m2": 5147059
    },
    {
     "origen": "extension_poligono.xlsx:Bombona:13",
     "id_anuncio": "fincaraiz:191455271",
     "fuente": "fincaraiz",
     "area_m2": 70.0,
     "precio": 365000000,
     "precio_m2": 5214286
    }
   ],
   "precio_m2_por_estado_en_zona": {
    "remodelado": {
     "n": 0,
     "mediana": null
    },
    "habitable": {
     "n": 15,
     "mediana": 3909091
    },
    "por_remodelar": {
     "n": 18,
     "mediana": 4708333
    }
   }
  },
  "calidad_datos_zona": {
   "anuncios_en_zona": 82,
   "duplicados_eliminados": 28,
   "anuncios_unicos": 54,
   "anuncios_invalidos": {
    "estado_sin_clasificar": 20,
    "sin_area": 1
   },
   "anuncios_validos": 33
  },
  "entorno": {
   "radio_busqueda_m": 800,
   "estacion_mas_cercana": {
    "nombre": "Bicentenario",
    "sistema": "tranvia",
    "distancia_m": 832
   },
   "estaciones_en_radio": 0,
   "equipamientos_en_radio": {
    "educacion": 27,
    "salud": 1,
    "parques": 12,
    "abastecimiento": 4,
    "seguridad": 0,
    "cultura": 3
   },
   "aproximado": false
  },
  "norma": {
   "tratamiento_pot": null,
   "estado": "encontrado",
   "motivo": "Polígono del POT que contiene el punto (campo 'TRATAMIENTO')"
  },
  "datos_faltantes": [
   "fecha_publicacion_comparables",
   "precios_de_cierre"
  ],
  "metadatos": {
   "version_parametros": "1.0",
   "fecha_generacion": "2026-11-28",
   "fecha_capas_osm": "2026-11-13T23:03:06Z",
   "fuentes": [
    "data/anuncios_muestra.csv",
    "OpenStreetMap (ODbL)",
    "data/geo/pot_tratamientos.geojson"
   ]
  }
 },
 {
  "id_inmueble": "INM-04",
  "inmueble": {
   "direccion": "Calle 37 con Cra 33B",
   "barrio": "El Salvador",
   "municipio": "medellin",
   "zona": "buenos_aires_el_salvador",
   "area_m2": 71.0,
   "estado_texto": "OK",
   "estado": "habitable",
   "coordenadas": {
    "lat": 6.234861,
    "lon": -75.560101,
    "precision": "cruce",
    "fuente": "OSM cruce Calle 37 x Carrera 33B (separación 0 m)"
   }
  },
  "mercado": {
   "estado_referencia": "habitable",
   "precio_m2": {
    "n": 9,
    "mediana": 4375000,
    "promedio": 4871967,
    "minimo": 3828125,
    "maximo": 6615385,
    "desviacion": 1148433,
    "coef_variacion": 0.2357
   },
   "confianza": {
    "nivel": "media",
    "motivo": "9 comparables (mínimo 3) y coeficiente de variación 23.57% (máximo 25%)"
   },
   "comparables": [
    {
     "origen": "extension_poligono.xlsx:REMODELAR:88",
     "id_anuncio": "",
     "fuente": "facebook",
     "area_m2": 64.0,
     "precio": 245000000,
     "precio_m2": 3828125
    },
    {
     "origen": "extension_poligono.xlsx:Bombona:9",
     "id_anuncio": "fincaraiz:191455596",
     "fuente": "fincaraiz",
     "area_m2": 82.0,
     "precio": 320000000,
     "precio_m2": 3902439
    },
    {
     "origen": "extension_poligono.xlsx:REMODELAR:85",
     "id_anuncio": "",
     "fuente": "facebook",
     "area_m2": 64.0,
     "precio": 250000000,
     "precio_m2": 3906250
    },
    {
     "origen": "extension_poligono.xlsx:REMODELAR:35",
     "id_anuncio": "",
     "fuente": "aviso_calle",
     "area_m2": 55.0,
     "precio": 215000000,
     "precio_m2": 3909091
    },
    {
     "origen": "extension_poligono.xlsx:REMODELAR:89",
     "id_anuncio": "",
     "fuente": "facebook",
     "area_m2": 80.0,
     "precio": 350000000,
     "precio_m2": 4375000
    },
    {
     "origen": "extension_poligono.xlsx:REMODELAR:84",
     "id_anuncio": "fincaraiz:8146402",
     "fuente": "fincaraiz",
     "area_m2": 62.0,
     "precio": 315000000,
     "precio_m2": 5080645
    },
    {
     "origen": "extension_poligono.xlsx:Bombona:12",
     "id_anuncio": "fincaraiz:11002434",
     "fuente": "fincaraiz",
     "area_m2": 78.0,
     "precio": 450000000,
     "precio_m2": 5769231
    },
    {
     "origen": "extension_poligono.xlsx:Bombona:10",
     "id_anuncio": "fincaraiz:193060833",
     "fuente": "fincaraiz",
     "area_m2": 65.0,
     "precio": 420000000,
     "precio_m2": 6461538
    },
    {
     "origen": "extension_poligono.xlsx:Bombona:15",
     "id_anuncio": "fincaraiz:192171314",
     "fuente": "fincaraiz",
     "area_m2": 65.0,
     "precio": 430000000,
     "precio_m2": 6615385
    }
   ],
   "precio_m2_por_estado_en_zona": {
    "remodelado": {
     "n": 0,
     "mediana": null
    },
    "habitable": {
     "n": 15,
     "mediana": 3909091
    },
    "por_remodelar": {
     "n": 18,
     "mediana": 4708333
    }
   }
  },
  "calidad_datos_zona": {
   "anuncios_en_zona": 82,
   "duplicados_eliminados": 28,
   "anuncios_unicos": 54,
   "anuncios_invalidos": {
    "estado_sin_clasificar": 20,
    "sin_area": 1
   },
   "anuncios_validos": 33
  },
  "entorno": {
   "radio_busqueda_m": 800,
   "estacion_mas_cercana": {
    "nombre": "Buenos Aires",
    "sistema": "tranvia",
    "distancia_m": 1000
   },
   "estaciones_en_radio": 0,
   "equipamientos_en_radio": {
    "educacion": 22,
    "salud": 2,
    "parques": 12,
    "abastecimiento": 1,
    "seguridad": 1,
    "cultura": 0
   },
   "aproximado": false
  },
  "norma": {
   "tratamiento_pot": null,
   "estado": "encontrado",
   "motivo": "Polígono del POT que contiene el punto (campo 'TRATAMIENTO')"
  },
  "datos_faltantes": [
   "fecha_publicacion_comparables",
   "precios_de_cierre"
  ],
  "metadatos": {
   "version_parametros": "1.0",
   "fecha_generacion": "2026-11-28",
   "fecha_capas_osm": "2026-11-13T23:03:06Z",
   "fuentes": [
    "data/anuncios_muestra.csv",
    "OpenStreetMap (ODbL)",
    "data/geo/pot_tratamientos.geojson"
   ]
  }
 },
 {
  "id_inmueble": "INM-05",
  "inmueble": {
   "direccion": null,
   "barrio": "Bombona No1",
   "municipio": "medellin",
   "zona": "buenos_aires_el_salvador",
   "area_m2": 67.0,
   "estado_texto": "Remodelar",
   "estado": "por_remodelar",
   "coordenadas": {
    "lat": 6.244064,
    "lon": -75.56236,
    "precision": "barrio",
    "fuente": "OSM node/369456412 (Bomboná Numero 1)"
   }
  },
  "mercado": {
   "estado_referencia": "por_remodelar",
   "precio_m2": {
    "n": 11,
    "mediana": 4666667,
    "promedio": 4696756,
    "minimo": 3081395,
    "maximo": 6666667,
    "desviacion": 904997,
    "coef_variacion": 0.1927
   },
   "confianza": {
    "nivel": "media",
    "motivo": "11 comparables (mínimo 3) y coeficiente de variación 19.27% (máximo 25%)"
   },
   "comparables": [
    {
     "origen": "extension_poligono.xlsx:REMODELAR:90",
     "id_anuncio": "",
     "fuente": "facebook",
     "area_m2": 86.0,
     "precio": 265000000,
     "precio_m2": 3081395
    },
    {
     "origen": "extension_poligono.xlsx:REMODELAR:83",
     "id_anuncio": "fincaraiz:192609616",
     "fuente": "fincaraiz",
     "area_m2": 65.0,
     "precio": 250000000,
     "precio_m2": 3846154
    },
    {
     "origen": "extension_poligono.xlsx:Bombona:18",
     "id_anuncio": "fincaraiz:193000855",
     "fuente": "fincaraiz",
     "area_m2": 60.0,
     "precio": 260000000,
     "precio_m2": 4333333
    },
    {
     "origen": "extension_poligono.xlsx:El salvador:9",
     "id_anuncio": "",
     "fuente": "facebook",
     "area_m2": 50.34,
     "precio": 220000000,
     "precio_m2": 4370282
    },
    {
     "origen": "extension_poligono.xlsx:REMODELAR:80",
     "id_anuncio": "fincaraiz:192947650",
     "fuente": "fincaraiz",
     "area_m2": 54.0,
     "precio": 240000000,
     "precio_m2": 4444444
    },
    {
     "origen": "extension_poligono.xlsx:Bombona:16",
     "id_anuncio": "fincaraiz:192983429",
     "fuente": "fincaraiz",
     "area_m2": 60.0,
     "precio": 280000000,
     "precio_m2": 4666667
    },
    {
     "origen": "extension_poligono.xlsx:Bombona:11",
     "id_anuncio": "fincaraiz:191865763",
     "fuente": "fincaraiz",
     "area_m2": 52.0,
     "precio": 247000000,
     "precio_m2": 4750000
    },
    {
     "origen": "extension_poligono.xlsx:Bombona:14",
     "id_anuncio": "fincaraiz:191795362",
     "fuente": "fincaraiz",
     "area_m2": 48.6,
     "precio": 250000000,
     "precio_m2": 5144033
    },
    {
     "origen": "extension_poligono.xlsx:Bombona:17",
     "id_anuncio": "fincaraiz:191508829",
     "fuente": "fincaraiz",
     "area_m2": 68.0,
     "precio": 350000000,
     "precio_m2": 5147059
    },
    {
     "origen": "extension_poligono.xlsx:Bombona:13",
     "id_anuncio": "fincaraiz:191455271",
     "fuente": "fincaraiz",
     "area_m2": 70.0,
     "precio": 365000000,
     "precio_m2": 5214286
    },
    {
     "origen": "extension_poligono.xlsx:REMODELAR:6",
     "id_anuncio": "",
     "fuente": "aviso_calle",
     "area_m2": 48.0,
     "precio": 320000000,
     "precio_m2": 6666667
    }
   ],
   "precio_m2_por_estado_en_zona": {
    "remodelado": {
     "n": 0,
     "mediana": null
    },
    "habitable": {
     "n": 15,
     "mediana": 3909091
    },
    "por_remodelar": {
     "n": 17,
     "mediana": 4666667
    }
   }
  },
  "calidad_datos_zona": {
   "anuncios_en_zona": 82,
   "duplicados_eliminados": 28,
   "anuncios_unicos": 54,
   "anuncios_invalidos": {
    "estado_sin_clasificar": 20,
    "sin_area": 1
   },
   "anuncios_validos": 33
  },
  "entorno": {
   "radio_busqueda_m": 800,
   "estacion_mas_cercana": {
    "nombre": "Pabellón del agua EPM",
    "sistema": "tranvia",
    "distancia_m": 174
   },
   "estaciones_en_radio": 3,
   "equipamientos_en_radio": {
    "educacion": 54,
    "salud": 12,
    "parques": 19,
    "abastecimiento": 8,
    "seguridad": 1,
    "cultura": 10
   },
   "aproximado": true
  },
  "norma": {
   "tratamiento_pot": null,
   "estado": "encontrado",
   "motivo": "Polígono del POT que contiene el punto (campo 'TRATAMIENTO')"
  },
  "datos_faltantes": [
   "direccion",
   "coordenadas_exactas",
   "fecha_publicacion_comparables",
   "precios_de_cierre"
  ],
  "metadatos": {
   "version_parametros": "1.0",
   "fecha_generacion": "2026-11-28",
   "fecha_capas_osm": "2026-11-13T23:03:06Z",
   "fuentes": [
    "data/anuncios_muestra.csv",
    "OpenStreetMap (ODbL)",
    "data/geo/pot_tratamientos.geojson"
   ]
  }
 },
 {
  "id_inmueble": "INM-06",
  "inmueble": {
   "direccion": null,
   "barrio": "la castellana",
   "municipio": "medellin",
   "zona": "castellana_laureles",
   "area_m2": 90.0,
   "estado_texto": "REMODELADO",
   "estado": "remodelado",
   "coordenadas": {
    "lat": 6.240226,
    "lon": -75.605418,
    "precision": "barrio",
    "fuente": "OSM node/405051001 (La Castellana)"
   }
  },
  "mercado": {
   "estado_referencia": "remodelado",
   "precio_m2": {
    "n": 6,
    "mediana": 6729529,
    "promedio": 6888653,
    "minimo": 5402174,
    "maximo": 8700000,
    "desviacion": 1170939,
    "coef_variacion": 0.17
   },
   "confianza": {
    "nivel": "media",
    "motivo": "6 comparables (mínimo 3) y coeficiente de variación 17.00% (máximo 25%)"
   },
   "comparables": [
    {
     "origen": "factibilidad_castellana.xlsx:SECTORIAL:4",
     "id_anuncio": "fincaraiz:192780858",
     "fuente": "fincaraiz",
     "area_m2": 92.0,
     "precio": 497000000,
     "precio_m2": 5402174
    },
    {
     "origen": "factibilidad_castellana.xlsx:SECTORIAL:7",
     "id_anuncio": "fincaraiz:193632316",
     "fuente": "fincaraiz",
     "area_m2": 90.0,
     "precio": 550000000,
     "precio_m2": 6111111
    },
    {
     "origen": "factibilidad_castellana.xlsx:SECTORIAL:2",
     "id_anuncio": "fincaraiz:10710482",
     "fuente": "fincaraiz",
     "area_m2": 94.0,
     "precio": 610000000,
     "precio_m2": 6489362
    },
    {
     "origen": "factibilidad_castellana.xlsx:SECTORIAL:3",
     "id_anuncio": "fincaraiz:193287983",
     "fuente": "fincaraiz",
     "area_m2": 99.0,
     "precio": 690000000,
     "precio_m2": 6969697
    },
    {
     "origen": "factibilidad_castellana.xlsx:SECTORIAL:8",
     "id_anuncio": "fincaraiz:192987663",
     "fuente": "fincaraiz",
     "area_m2": 94.0,
     "precio": 720000000,
     "precio_m2": 7659574
    },
    {
     "origen": "factibilidad_castellana.xlsx:SECTORIAL:9",
     "id_anuncio": "fincaraiz:193440669",
     "fuente": "fincaraiz",
     "area_m2": 100.0,
     "precio": 870000000,
     "precio_m2": 8700000
    }
   ],
   "precio_m2_por_estado_en_zona": {
    "remodelado": {
     "n": 6,
     "mediana": 6729529
    },
    "habitable": {
     "n": 6,
     "mediana": 6463980
    },
    "por_remodelar": {
     "n": 0,
     "mediana": null
    }
   }
  },
  "calidad_datos_zona": {
   "anuncios_en_zona": 16,
   "duplicados_eliminados": 3,
   "anuncios_unicos": 13,
   "anuncios_invalidos": {},
   "anuncios_validos": 13
  },
  "entorno": {
   "radio_busqueda_m": 800,
   "estacion_mas_cercana": {
    "nombre": "Santa Lucía",
    "sistema": "metro",
    "distancia_m": 1994
   },
   "estaciones_en_radio": 0,
   "equipamientos_en_radio": {
    "educacion": 23,
    "salud": 6,
    "parques": 11,
    "abastecimiento": 13,
    "seguridad": 1,
    "cultura": 5
   },
   "aproximado": true
  },
  "norma": {
   "tratamiento_pot": null,
   "estado": "encontrado",
   "motivo": "Polígono del POT que contiene el punto (campo 'TRATAMIENTO')"
  },
  "datos_faltantes": [
   "direccion",
   "coordenadas_exactas",
   "fecha_publicacion_comparables",
   "precios_de_cierre"
  ],
  "metadatos": {
   "version_parametros": "1.0",
   "fecha_generacion": "2026-11-28",
   "fecha_capas_osm": "2026-11-13T23:03:06Z",
   "fuentes": [
    "data/anuncios_muestra.csv",
    "OpenStreetMap (ODbL)",
    "data/geo/pot_tratamientos.geojson"
   ]
  }
 },
 {
  "id_inmueble": "INM-07",
  "inmueble": {
   "direccion": null,
   "barrio": "la castellana",
   "municipio": "medellin",
   "zona": "castellana_laureles",
   "area_m2": 90.0,
   "estado_texto": "HABITABLE POR REMODELAR",
   "estado": "habitable",
   "coordenadas": {
    "lat": 6.240226,
    "lon": -75.605418,
    "precision": "barrio",
    "fuente": "OSM node/405051001 (La Castellana)"
   }
  },
  "mercado": {
   "estado_referencia": "habitable",
   "precio_m2": {
    "n": 5,
    "mediana": 6483516,
    "promedio": 6672757,
    "minimo": 5487805,
    "maximo": 8900000,
    "desviacion": 1314425,
    "coef_variacion": 0.197
   },
   "confianza": {
    "nivel": "media",
    "motivo": "5 comparables (mínimo 3) y coeficiente de variación 19.70% (máximo 25%)"
   },
   "comparables": [
    {
     "origen": "factibilidad_castellana.xlsx:SECTORIAL:16",
     "id_anuncio": "fincaraiz:193329233",
     "fuente": "fincaraiz",
     "area_m2": 82.0,
     "precio": 450000000,
     "precio_m2": 5487805
    },
    {
     "origen": "factibilidad_castellana.xlsx:SECTORIAL:15",
     "id_anuncio": "fincaraiz:193226367",
     "fuente": "fincaraiz",
     "area_m2": 82.0,
     "precio": 490000000,
     "precio_m2": 5975610
    },
    {
     "origen": "factibilidad_castellana.xlsx:SECTORIAL:5",
     "id_anuncio": "fincaraiz:192971383",
     "fuente": "fincaraiz",
     "area_m2": 91.0,
     "precio": 590000000,
     "precio_m2": 6483516
    },
    {
     "origen": "factibilidad_castellana.xlsx:SECTORIAL:6",
     "id_anuncio": "fincaraiz:193663348",
     "fuente": "fincaraiz",
     "area_m2": 89.0,
     "precio": 580000000,
     "precio_m2": 6516854
    },
    {
     "origen": "factibilidad_castellana.xlsx:SECTORIAL:14",
     "id_anuncio": "fincaraiz:193631554",
     "fuente": "fincaraiz",
     "area_m2": 100.0,
     "precio": 890000000,
     "precio_m2": 8900000
    }
   ],
   "precio_m2_por_estado_en_zona": {
    "remodelado": {
     "n": 7,
     "mediana": 6969697
    },
    "habitable": {
     "n": 5,
     "mediana": 6483516
    },
    "por_remodelar": {
     "n": 0,
     "mediana": null
    }
   }
  },
  "calidad_datos_zona": {
   "anuncios_en_zona": 16,
   "duplicados_eliminados": 3,
   "anuncios_unicos": 13,
   "anuncios_invalidos": {},
   "anuncios_validos": 13
  },
  "entorno": {
   "radio_busqueda_m": 800,
   "estacion_mas_cercana": {
    "nombre": "Santa Lucía",
    "sistema": "metro",
    "distancia_m": 1994
   },
   "estaciones_en_radio": 0,
   "equipamientos_en_radio": {
    "educacion": 23,
    "salud": 6,
    "parques": 11,
    "abastecimiento": 13,
    "seguridad": 1,
    "cultura": 5
   },
   "aproximado": true
  },
  "norma": {
   "tratamiento_pot": null,
   "estado": "encontrado",
   "motivo": "Polígono del POT que contiene el punto (campo 'TRATAMIENTO')"
  },
  "datos_faltantes": [
   "direccion",
   "coordenadas_exactas",
   "fecha_publicacion_comparables",
   "precios_de_cierre"
  ],
  "metadatos": {
   "version_parametros": "1.0",
   "fecha_generacion": "2026-11-28",
   "fecha_capas_osm": "2026-11-13T23:03:06Z",
   "fuentes": [
    "data/anuncios_muestra.csv",
    "OpenStreetMap (ODbL)",
    "data/geo/pot_tratamientos.geojson"
   ]
  }
 },
 {
  "id_inmueble": "INM-08",
  "inmueble": {
   "direccion": null,
   "barrio": "laureles",
   "municipio": "medellin",
   "zona": "castellana_laureles",
   "area_m2": 92.0,
   "estado_texto": "REMODELADO",
   "estado": "remodelado",
   "coordenadas": {
    "lat": 6.242,
    "lon": -75.595833,
    "precision": "barrio",
    "fuente": "OSM node/375908075 (Laureles)"
   }
  },
  "mercado": {
   "estado_referencia": "remodelado",
   "precio_m2": {
    "n": 6,
    "mediana": 7314636,
    "promedio": 7506809,
    "minimo": 6111111,
    "maximo": 9111111,
    "desviacion": 1207683,
    "coef_variacion": 0.1609
   },
   "confianza": {
    "nivel": "media",
    "motivo": "6 comparables (mínimo 3) y coeficiente de variación 16.09% (máximo 25%)"
   },
   "comparables": [
    {
     "origen": "factibilidad_castellana.xlsx:SECTORIAL:7",
     "id_anuncio": "fincaraiz:193632316",
     "fuente": "fincaraiz",
     "area_m2": 90.0,
     "precio": 550000000,
     "precio_m2": 6111111
    },
    {
     "origen": "factibilidad_castellana.xlsx:SECTORIAL:2",
     "id_anuncio": "fincaraiz:10710482",
     "fuente": "fincaraiz",
     "area_m2": 94.0,
     "precio": 610000000,
     "precio_m2": 6489362
    },
    {
     "origen": "factibilidad_castellana.xlsx:SECTORIAL:3",
     "id_anuncio": "fincaraiz:193287983",
     "fuente": "fincaraiz",
     "area_m2": 99.0,
     "precio": 690000000,
     "precio_m2": 6969697
    },
    {
     "origen": "factibilidad_castellana.xlsx:SECTORIAL:8",
     "id_anuncio": "fincaraiz:192987663",
     "fuente": "fincaraiz",
     "area_m2": 94.0,
     "precio": 720000000,
     "precio_m2": 7659574
    },
    {
     "origen": "factibilidad_castellana.xlsx:SECTORIAL:9",
     "id_anuncio": "fincaraiz:193440669",
     "fuente": "fincaraiz",
     "area_m2": 100.0,
     "precio": 870000000,
     "precio_m2": 8700000
    },
    {
     "origen": "factibilidad_castellana.xlsx:SECTORIAL:17",
     "id_anuncio": "fincaraiz:191578699",
     "fuente": "fincaraiz",
     "area_m2": 90.0,
     "precio": 820000000,
     "precio_m2": 9111111
    }
   ],
   "precio_m2_por_estado_en_zona": {
    "remodelado": {
     "n": 6,
     "mediana": 7314636
    },
    "habitable": {
     "n": 6,
     "mediana": 6463980
    },
    "por_remodelar": {
     "n": 0,
     "mediana": null
    }
   }
  },
  "calidad_datos_zona": {
   "anuncios_en_zona": 16,
   "duplicados_eliminados": 3,
   "anuncios_unicos": 13,
   "anuncios_invalidos": {},
   "anuncios_validos": 13
  },
  "entorno": {
   "radio_busqueda_m": 800,
   "estacion_mas_cercana": {
    "nombre": "Estadio",
    "sistema": "metro",
    "distancia_m": 1516
   },
   "estaciones_en_radio": 0,
   "equipamientos_en_radio": {
    "educacion": 20,
    "salud": 25,
    "parques": 16,
    "abastecimiento": 14,
    "seguridad": 1,
    "cultura": 2
   },
   "aproximado": true
  },
  "norma": {
   "tratamiento_pot": null,
   "estado": "encontrado",
   "motivo": "Polígono del POT que contiene el punto (campo 'TRATAMIENTO')"
  },
  "datos_faltantes": [
   "direccion",
   "coordenadas_exactas",
   "fecha_publicacion_comparables",
   "precios_de_cierre"
  ],
  "metadatos": {
   "version_parametros": "1.0",
   "fecha_generacion": "2026-11-28",
   "fecha_capas_osm": "2026-11-13T23:03:06Z",
   "fuentes": [
    "data/anuncios_muestra.csv",
    "OpenStreetMap (ODbL)",
    "data/geo/pot_tratamientos.geojson"
   ]
  }
 },
 {
  "id_inmueble": "INM-09",
  "inmueble": {
   "direccion": null,
   "barrio": "ditaires",
   "municipio": "itagui",
   "zona": "ditaires_itagui",
   "area_m2": 73.0,
   "estado_texto": "REMODELADA",
   "estado": "remodelado",
   "coordenadas": {
    "lat": 6.168608,
    "lon": -75.627492,
    "precision": "barrio",
    "fuente": "OSM way/553803506 (Parque Ditaires)"
   }
  },
  "mercado": {
   "estado_referencia": "remodelado",
   "precio_m2": {
    "n": 9,
    "mediana": 7058824,
    "promedio": 7038232,
    "minimo": 6060606,
    "maximo": 7661290,
    "desviacion": 449720,
    "coef_variacion": 0.0639
   },
   "confianza": {
    "nivel": "alta",
    "motivo": "9 comparables (mínimo 5) y coeficiente de variación 6.39% (máximo 15%)"
   },
   "comparables": [
    {
     "origen": "factibilidad_proyecto2.xlsx:SECTORIAL:2",
     "id_anuncio": "fincaraiz:193300909",
     "fuente": "fincaraiz",
     "area_m2": 66.0,
     "precio": 400000000,
     "precio_m2": 6060606
    },
    {
     "origen": "factibilidad_proyecto2.xlsx:SECTORIAL:8",
     "id_anuncio": "fincaraiz:192043711",
     "fuente": "fincaraiz",
     "area_m2": 67.0,
     "precio": 460000000,
     "precio_m2": 6865672
    },
    {
     "origen": "factibilidad_proyecto2.xlsx:SECTORIAL:6",
     "id_anuncio": "fincaraiz:192794591",
     "fuente": "fincaraiz",
     "area_m2": 61.0,
     "precio": 421000000,
     "precio_m2": 6901639
    },
    {
     "origen": "factibilidad_proyecto2.xlsx:SECTORIAL:10",
     "id_anuncio": "fincaraiz:192823873",
     "fuente": "fincaraiz",
     "area_m2": 62.0,
     "precio": 430000000,
     "precio_m2": 6935484
    },
    {
     "origen": "factibilidad_proyecto2.xlsx:SECTORIAL:15",
     "id_anuncio": "metrocuadrado:20033-M6279200",
     "fuente": "metrocuadrado",
     "area_m2": 68.0,
     "precio": 480000000,
     "precio_m2": 7058824
    },
    {
     "origen": "factibilidad_proyecto2.xlsx:SECTORIAL:3",
     "id_anuncio": "fincaraiz:192204073",
     "fuente": "fincaraiz",
     "area_m2": 60.0,
     "precio": 430000000,
     "precio_m2": 7166667
    },
    {
     "origen": "factibilidad_proyecto2.xlsx:SECTORIAL:14",
     "id_anuncio": "metrocuadrado:11326-M5606428",
     "fuente": "metrocuadrado",
     "area_m2": 70.0,
     "precio": 510000000,
     "precio_m2": 7285714
    },
    {
     "origen": "factibilidad_proyecto2.xlsx:SECTORIAL:13",
     "id_anuncio": "metrocuadrado:18597-M6040904",
     "fuente": "metrocuadrado",
     "area_m2": 61.0,
     "precio": 451900000,
     "precio_m2": 7408197
    },
    {
     "origen": "factibilidad_proyecto2.xlsx:SECTORIAL:11",
     "id_anuncio": "fincaraiz:193205150",
     "fuente": "fincaraiz",
     "area_m2": 62.0,
     "precio": 475000000,
     "precio_m2": 7661290
    }
   ],
   "precio_m2_por_estado_en_zona": {
    "remodelado": {
     "n": 11,
     "mediana": 7058824
    },
    "habitable": {
     "n": 0,
     "mediana": null
    },
    "por_remodelar": {
     "n": 5,
     "mediana": 5625000
    }
   }
  },
  "calidad_datos_zona": {
   "anuncios_en_zona": 19,
   "duplicados_eliminados": 2,
   "anuncios_unicos": 17,
   "anuncios_invalidos": {},
   "anuncios_validos": 17
  },
  "entorno": {
   "radio_busqueda_m": 800,
   "estacion_mas_cercana": {
    "nombre": "Sabaneta",
    "sistema": "metro",
    "distancia_m": 1743
   },
   "estaciones_en_radio": 0,
   "equipamientos_en_radio": {
    "educacion": 13,
    "salud": 3,
    "parques": 1,
    "abastecimiento": 0,
    "seguridad": 3,
    "cultura": 1
   },
   "aproximado": true
  },
  "norma": {
   "tratamiento_pot": null,
   "estado": "no_disponible",
   "motivo": "La capa POT cubre solo: medellin"
  },
  "datos_faltantes": [
   "direccion",
   "coordenadas_exactas",
   "fecha_publicacion_comparables",
   "precios_de_cierre"
  ],
  "metadatos": {
   "version_parametros": "1.0",
   "fecha_generacion": "2026-11-28",
   "fecha_capas_osm": "2026-11-13T23:03:06Z",
   "fuentes": [
    "data/anuncios_muestra.csv",
    "OpenStreetMap (ODbL)",
    "data/geo/pot_tratamientos.geojson"
   ]
  }
 },
 {
  "id_inmueble": "INM-10",
  "inmueble": {
   "direccion": null,
   "barrio": "ditaires",
   "municipio": "itagui",
   "zona": "ditaires_itagui",
   "area_m2": 64.0,
   "estado_texto": "SIN REMODELAR (OBRA NEGRA)",
   "estado": "por_remodelar",
   "coordenadas": {
    "lat": 6.168608,
    "lon": -75.627492,
    "precision": "barrio",
    "fuente": "OSM way/553803506 (Parque Ditaires)"
   }
  },
  "mercado": {
   "estado_referencia": "por_remodelar",
   "precio_m2": {
    "n": 3,
    "mediana": 5396825,
    "promedio": 5552910,
    "minimo": 4833333,
    "maximo": 6428571,
    "desviacion": 808992,
    "coef_variacion": 0.1457
   },
   "confianza": {
    "nivel": "media",
    "motivo": "3 comparables (mínimo 3) y coeficiente de variación 14.57% (máximo 25%)"
   },
   "comparables": [
    {
     "origen": "factibilidad_proyecto2.xlsx:SECTORIAL:20",
     "id_anuncio": "fincaraiz:193263982",
     "fuente": "fincaraiz",
     "area_m2": 60.0,
     "precio": 290000000,
     "precio_m2": 4833333
    },
    {
     "origen": "factibilidad_proyecto2.xlsx:SECTORIAL:16",
     "id_anuncio": "ciencuadras:3073540",
     "fuente": "ciencuadras",
     "area_m2": 63.0,
     "precio": 340000000,
     "precio_m2": 5396825
    },
    {
     "origen": "factibilidad_proyecto2.xlsx:SECTORIAL:4",
     "id_anuncio": "fincaraiz:192958554",
     "fuente": "fincaraiz",
     "area_m2": 70.0,
     "precio": 450000000,
     "precio_m2": 6428571
    }
   ],
   "precio_m2_por_estado_en_zona": {
    "remodelado": {
     "n": 12,
     "mediana": 6997154
    },
    "habitable": {
     "n": 0,
     "mediana": null
    },
    "por_remodelar": {
     "n": 4,
     "mediana": 5682284
    }
   }
  },
  "calidad_datos_zona": {
   "anuncios_en_zona": 19,
   "duplicados_eliminados": 2,
   "anuncios_unicos": 17,
   "anuncios_invalidos": {},
   "anuncios_validos": 17
  },
  "entorno": {
   "radio_busqueda_m": 800,
   "estacion_mas_cercana": {
    "nombre": "Sabaneta",
    "sistema": "metro",
    "distancia_m": 1743
   },
   "estaciones_en_radio": 0,
   "equipamientos_en_radio": {
    "educacion": 13,
    "salud": 3,
    "parques": 1,
    "abastecimiento": 0,
    "seguridad": 3,
    "cultura": 1
   },
   "aproximado": true
  },
  "norma": {
   "tratamiento_pot": null,
   "estado": "no_disponible",
   "motivo": "La capa POT cubre solo: medellin"
  },
  "datos_faltantes": [
   "direccion",
   "coordenadas_exactas",
   "fecha_publicacion_comparables",
   "precios_de_cierre"
  ],
  "metadatos": {
   "version_parametros": "1.0",
   "fecha_generacion": "2026-11-28",
   "fecha_capas_osm": "2026-11-13T23:03:06Z",
   "fuentes": [
    "data/anuncios_muestra.csv",
    "OpenStreetMap (ODbL)",
    "data/geo/pot_tratamientos.geojson"
   ]
  }
 },
 {
  "id_inmueble": "INM-11",
  "inmueble": {
   "direccion": null,
   "barrio": "ditaires",
   "municipio": "itagui",
   "zona": "ditaires_itagui",
   "area_m2": 63.0,
   "estado_texto": "SIN REMODELAR (OBRA NEGRA)",
   "estado": "por_remodelar",
   "coordenadas": {
    "lat": 6.168608,
    "lon": -75.627492,
    "precision": "barrio",
    "fuente": "OSM way/553803506 (Parque Ditaires)"
   }
  },
  "mercado": {
   "estado_referencia": "por_remodelar",
   "precio_m2": {
    "n": 3,
    "mediana": 5625000,
    "promedio": 5628968,
    "minimo": 4833333,
    "maximo": 6428571,
    "desviacion": 797626,
    "coef_variacion": 0.1417
   },
   "confianza": {
    "nivel": "media",
    "motivo": "3 comparables (mínimo 3) y coeficiente de variación 14.17% (máximo 25%)"
   },
   "comparables": [
    {
     "origen": "factibilidad_proyecto2.xlsx:SECTORIAL:20",
     "id_anuncio": "fincaraiz:193263982",
     "fuente": "fincaraiz",
     "area_m2": 60.0,
     "precio": 290000000,
     "precio_m2": 4833333
    },
    {
     "origen": "factibilidad_proyecto2.xlsx:SECTORIAL:12",
     "id_anuncio": "metrocuadrado:17017-M5712498",
     "fuente": "metrocuadrado",
     "area_m2": 64.0,
     "precio": 360000000,
     "precio_m2": 5625000
    },
    {
     "origen": "factibilidad_proyecto2.xlsx:SECTORIAL:4",
     "id_anuncio": "fincaraiz:192958554",
     "fuente": "fincaraiz",
     "area_m2": 70.0,
     "precio": 450000000,
     "precio_m2": 6428571
    }
   ],
   "precio_m2_por_estado_en_zona": {
    "remodelado": {
     "n": 12,
     "mediana": 6997154
    },
    "habitable": {
     "n": 0,
     "mediana": null
    },
    "por_remodelar": {
     "n": 4,
     "mediana": 5796371
    }
   }
  },
  "calidad_datos_zona": {
   "anuncios_en_zona": 19,
   "duplicados_eliminados": 2,
   "anuncios_unicos": 17,
   "anuncios_invalidos": {},
   "anuncios_validos": 17
  },
  "entorno": {
   "radio_busqueda_m": 800,
   "estacion_mas_cercana": {
    "nombre": "Sabaneta",
    "sistema": "metro",
    "distancia_m": 1743
   },
   "estaciones_en_radio": 0,
   "equipamientos_en_radio": {
    "educacion": 13,
    "salud": 3,
    "parques": 1,
    "abastecimiento": 0,
    "seguridad": 3,
    "cultura": 1
   },
   "aproximado": true
  },
  "norma": {
   "tratamiento_pot": null,
   "estado": "no_disponible",
   "motivo": "La capa POT cubre solo: medellin"
  },
  "datos_faltantes": [
   "direccion",
   "coordenadas_exactas",
   "fecha_publicacion_comparables",
   "precios_de_cierre"
  ],
  "metadatos": {
   "version_parametros": "1.0",
   "fecha_generacion": "2026-11-28",
   "fecha_capas_osm": "2026-11-13T23:03:06Z",
   "fuentes": [
    "data/anuncios_muestra.csv",
    "OpenStreetMap (ODbL)",
    "data/geo/pot_tratamientos.geojson"
   ]
  }
 }
];
