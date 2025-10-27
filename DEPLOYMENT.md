# Deployment Guide - Análisis Electoral Buenos Aires

## 🎯 Stack Tecnológico

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Visualización**: Chart.js 4.4.0
- **Hosting**: Firebase Hosting
- **Datos**: JSON estático (estructura_datos.json)

## 📦 Archivos del Proyecto

```
elecciones_nacionales/
├── index.html              # Página principal
├── styles.css              # Estilos CSS
├── app.js                  # Lógica JavaScript
├── estructura_datos.json   # Datos electorales (60 datasets)
├── firebase.json           # Configuración Firebase
├── .firebaserc            # Proyecto Firebase
└── DEPLOYMENT.md          # Esta guía
```

## 🚀 Ver Aplicación Localmente

### Opción 1: Servidor Python (ACTIVO AHORA)
```bash
# Ya está corriendo en puerto 8000
# Abre en tu navegador: http://localhost:8000
```

### Opción 2: Firebase Emulator
```bash
firebase emulators:start
# Abre: http://localhost:5000
```

## 🔥 Desplegar en Firebase

### Paso 1: Login en Firebase
```bash
firebase login
```

### Paso 2: Crear proyecto en Firebase Console
1. Ve a https://console.firebase.google.com/
2. Crea un nuevo proyecto llamado "elecciones-nacionales" (o el nombre que prefieras)
3. Actualiza `.firebaserc` con el nombre de tu proyecto

### Paso 3: Desplegar
```bash
firebase deploy --only hosting
```

### Paso 4: Ver aplicación en producción
```bash
# Firebase te dará una URL como:
# https://elecciones-nacionales.web.app
```

## 🧪 Testing con Emuladores

Iniciar emuladores de Firebase:
```bash
firebase emulators:start
```

Esto iniciará:
- **Hosting**: http://localhost:5000
- **Firebase UI**: http://localhost:4000

## 📊 Características de la Aplicación

### Filtros Implementados
- ✅ Por elección (2021-2025)
- ✅ Por distrito (15 distritos de Buenos Aires)
- ✅ Por fuerza política (normalización automática)

### Visualizaciones
- ✅ Resumen general con cards estadísticos
- ✅ Gráficos comparativos (barras)
- ✅ Evolución temporal (líneas)
- ✅ Mapas interactivos de Buenos Aires
- ✅ Análisis estadístico avanzado

### Análisis Estadístico
- ✅ Tendencias generales
- ✅ Crecimiento por fuerza política (2021-2025)
- ✅ Identificación de bastiones electorales
- ✅ Detección de cambios significativos

## 🎨 Paleta de Colores por Partido

- **LA LIBERTAD AVANZA**: #9400D3 (Violeta)
- **FUERZA PATRIA/UxP**: #0099CC (Celeste)
- **JUNTOS POR EL CAMBIO**: #FFD700 (Amarillo)
- **FRENTE DE IZQUIERDA**: #DC143C (Rojo)

## 📱 Responsive Design

La aplicación es completamente responsive y funciona en:
- 💻 Desktop
- 📱 Tablets
- 📱 Smartphones

## 🔧 Configuración Avanzada

### Optimización de Carga
Los archivos JS/CSS tienen cache de 1 año configurado en `firebase.json`.

### CORS
No se necesita configuración CORS ya que todo es estático.

### Analytics (Opcional)
Para agregar Google Analytics:
1. Ve a Firebase Console > Analytics
2. Agrega el código de seguimiento en `index.html`

## 📈 Datos Incluidos

- **4 Elecciones**:
  - Legislativas Nacionales 2025 (26/10/2025)
  - Legislativas Provinciales 2025 (Sep 2025)
  - Generales 2023 (22/10/2023)
  - Legislativas 2021 (14/11/2021)

- **15 Distritos**:
  - La Matanza, Lomas de Zamora, Quilmes, Almirante Brown
  - La Plata, General Pueyrredón, Morón, Tres de Febrero
  - San Isidro, Tigre, Moreno, San Miguel
  - Merlo, Lanús, Avellaneda

- **Total Datasets**: 60 (15 distritos × 4 elecciones)

## 🚨 Solución de Problemas

### La aplicación no carga los datos
- Verifica que `estructura_datos.json` existe
- Abre la consola del navegador (F12) y revisa errores
- Verifica que el servidor está sirviendo archivos JSON correctamente

### Los gráficos no se muestran
- Verifica que Chart.js se cargó correctamente
- Revisa la consola del navegador
- Asegúrate de tener conexión a internet (Chart.js se carga desde CDN)

### Error 404 en Firebase
- Verifica que firebase.json tiene la configuración correcta
- Asegúrate de haber desplegado con `firebase deploy`

## 📞 Próximos Pasos Sugeridos

- [ ] Agregar exportación a CSV/Excel
- [ ] Implementar más tipos de gráficos (pie, scatter)
- [ ] Agregar Google Analytics
- [ ] Crear comparaciones más detalladas
- [ ] Agregar sistema de búsqueda
- [ ] Implementar modo oscuro
- [ ] Agregar más elecciones históricas

## 📄 Licencia

Datos recopilados manualmente de fuentes oficiales.
Aplicación web de código abierto.
