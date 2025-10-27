# 🗳️ Sistema de Datos Electorales - Argentina

## Estructura del Proyecto

Este proyecto almacena y visualiza datos electorales de Argentina con capacidad de comparación histórica.

### Archivos Principales

- `estructura_datos.json` - Datos completos de todas las elecciones
- `DISTRITOS_BUENOS_AIRES.md` - Lista de trabajo para recopilación
- `index.html` - Aplicación web de visualización (se creará después)

---

## Estructura de Datos

### Diseño Jerárquico

```
elecciones/
├── 2025_legislativas/
│   ├── provincias/
│   │   ├── buenos_aires/
│   │   │   └── distritos/
│   │   │       └── la_matanza/
│   │   │           ├── resultados[]
│   │   │           └── estadísticas
│   │   └── caba/
│   │       └── comunas/
│   └── metadata
├── 2023_generales/
└── 2021_legislativas/
```

### Ventajas de esta Estructura

1. **Comparación Temporal**: Fácil comparar el mismo distrito en diferentes años
2. **Escalable**: Se pueden agregar más elecciones sin modificar la estructura
3. **Consultas Rápidas**: Estructura JSON permite búsquedas directas
4. **Reutilizable**: Los datos de partidos se definen una vez y se reutilizan

---

## Workflow de Recopilación

### Paso 1: Captura de Datos (AHORA)
1. Solicito distrito: "La Matanza"
2. Pasas captura de pantalla del sitio oficial
3. Analizo imagen y extraigo:
   - Top 3+ partidos con porcentajes
   - Votos totales
   - Mesas escrutadas
   - Cualquier otro dato visible
4. Actualizo `estructura_datos.json`
5. Repetir para siguiente distrito

### Paso 2: Validación
- Verificar que todos los datos están correctos
- Sumar totales para validar coherencia

### Paso 3: Visualización
- Crear aplicación web interactiva
- Permitir comparaciones entre elecciones
- Gráficos y tablas

---

## Formato de Datos por Distrito

```json
{
  "nombre": "La Matanza",
  "censo": 1234567,
  "mesasTotales": 5000,
  "mesasEscrutadas": 4879,
  "percEscrutado": 97.58,
  "votosTotales": 987654,
  "participacion": 80.12,
  "resultados": [
    {
      "partido": "LA LIBERTAD AVANZA",
      "codigo": "110",
      "votos": 345678,
      "porcentaje": 35.00,
      "posicion": 1
    }
  ]
}
```

---

## Próximos Pasos

1. ✅ Estructura de datos definida
2. ⏳ Recopilar datos de 10 distritos prioritarios de Buenos Aires
3. ⏳ Recopilar datos de 15 comunas de CABA
4. ⏳ Crear aplicación web de visualización
5. ⏳ Agregar datos de elecciones anteriores (2023, 2021)
6. ⏳ Implementar comparaciones

---

## Comenzamos Recopilación

**Distrito 1 de 10: La Matanza**

Por favor, abre en tu navegador:
https://resultados.elecciones.gob.ar/

Y navega a: Buenos Aires → La Matanza

Luego pásame la captura de pantalla de los resultados.
