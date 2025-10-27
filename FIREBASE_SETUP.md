# 🔥 Firebase Setup & Deployment Guide

## ✅ Configuración Completada

### Credenciales Firebase Integradas

Tu proyecto **resultados-electorales-46d42** está configurado con:

```javascript
{
  apiKey: "AIzaSyAn7g7xzAVwBE52SQu_aEQB0kYGe6tQHgA",
  authDomain: "resultados-electorales-46d42.firebaseapp.com",
  projectId: "resultados-electorales-46d42",
  storageBucket: "resultados-electorales-46d42.firebasestorage.app",
  messagingSenderId: "419778809881",
  appId: "1:419778809881:web:3b8e20276ad50479141a88",
  measurementId: "G-RSDE2Y7RKC"
}
```

### Archivos Configurados

- ✅ `.firebaserc` - Project ID actualizado
- ✅ `firebase.json` - Hosting configurado
- ✅ `firebase-config.js` - SDK y Analytics integrados
- ✅ `index.html` - Firebase SDK incluido
- ✅ `deploy.sh` - Script de deployment automatizado

---

## 🚀 Cómo Desplegar (3 Opciones)

### Opción 1: Script Automático (RECOMENDADO)

```bash
./deploy.sh
```

Este script:
- ✅ Verifica todos los archivos
- ✅ Comprueba autenticación
- ✅ Despliega automáticamente
- ✅ Muestra URLs finales

---

### Opción 2: Firebase CLI Manual

```bash
# 1. Asegúrate de estar logueado (si es necesario)
firebase login

# 2. Verifica el proyecto
firebase use resultados-electorales-46d42

# 3. Despliega
firebase deploy --only hosting
```

---

### Opción 3: Usar la Cuenta Correcta

Si ves el error "Invalid project selection", significa que estás logueado con una cuenta diferente:

```bash
# 1. Logout de la cuenta actual
firebase logout

# 2. Login con la cuenta que tiene acceso al proyecto
firebase login

# 3. Verifica que veas el proyecto
firebase projects:list

# 4. Despliega
firebase deploy --only hosting
```

---

## 🌐 URLs de tu Aplicación

Una vez desplegado, tu aplicación estará disponible en:

- **URL Principal**: https://resultados-electorales-46d42.web.app
- **URL Alternativa**: https://resultados-electorales-46d42.firebaseapp.com

---

## 📊 Firebase Analytics Configurado

### Eventos Rastreados Automáticamente:

1. **filter_change**: Cuando el usuario cambia filtros
   - `filter_type`: eleccion, distrito, partido
   - `filter_value`: valor seleccionado

2. **tab_view**: Cuando el usuario cambia de pestaña
   - `tab_name`: resumen, comparativa, evolucion, mapas, estadisticas

3. **distrito_view**: Cuando visualiza un distrito específico
   - `distrito`: nombre del distrito

### Ver Analytics:

1. Ve a [Firebase Console](https://console.firebase.google.com/)
2. Selecciona tu proyecto: **resultados-electorales-46d42**
3. Click en "Analytics" en el menú lateral
4. Explora los dashboards

---

## 🧪 Testing Local Antes de Desplegar

### Servidor Python (Ya activo)
```bash
# Ya está corriendo en:
http://localhost:8000
```

### Firebase Emulators (Ya activo)
```bash
# Ya está corriendo en:
http://127.0.0.1:5002
```

Para iniciar nuevamente:
```bash
firebase emulators:start --only hosting
```

---

## 📁 Estructura Final del Proyecto

```
elecciones_nacionales/
├── index.html                    # ✅ HTML principal
├── styles.css                    # ✅ Estilos
├── app.js                        # ✅ Lógica principal
├── firebase-config.js            # ✅ Firebase SDK + Analytics
├── estructura_datos.json         # ✅ 60 datasets (3.3MB)
├── firebase.json                 # ✅ Config hosting
├── .firebaserc                   # ✅ Project ID
├── deploy.sh                     # ✅ Script deployment
├── FIREBASE_SETUP.md            # ✅ Esta guía
└── DEPLOYMENT.md                # ✅ Guía general
```

---

## 🎯 Características Desplegadas

### Frontend
- ✅ 5 secciones analíticas interactivas
- ✅ Filtros dinámicos (año, distrito, partido)
- ✅ Gráficos con Chart.js
- ✅ Mapa interactivo de Buenos Aires
- ✅ Análisis estadístico avanzado

### Datos
- ✅ 4 elecciones (2021-2025)
- ✅ 15 distritos de Buenos Aires
- ✅ 60 datasets completos

### Firebase
- ✅ Hosting configurado
- ✅ Analytics activo
- ✅ SSL automático (HTTPS)
- ✅ CDN global de Firebase

---

## 🔍 Verificar Deployment

Después de desplegar, verifica:

```bash
# 1. Estado del deployment
firebase hosting:channel:list

# 2. Versiones desplegadas
firebase hosting:releases:list

# 3. Abrir en navegador
firebase hosting:open
```

---

## ⚠️ Troubleshooting

### Error: "Invalid project selection"
**Causa**: Estás logueado con una cuenta diferente
**Solución**:
```bash
firebase logout
firebase login
# Usa la cuenta con acceso a resultados-electorales-46d42
```

### Error: "Permission denied"
**Causa**: No tienes permisos en el proyecto
**Solución**:
1. Ve a Firebase Console
2. Settings > Users and permissions
3. Verifica que tu email está agregado con rol "Owner" o "Editor"

### Error: "Deployment failed"
**Causa**: Problemas de red o archivos
**Solución**:
```bash
# Verificar archivos
ls -la

# Intentar de nuevo
firebase deploy --only hosting --debug
```

### Los gráficos no se ven en producción
**Causa**: Problema con CDN de Chart.js
**Solución**: El CDN está configurado correctamente, verifica tu conexión

---

## 📈 Próximos Pasos

Después del deployment:

1. ✅ Verifica que la app funciona en la URL de producción
2. ✅ Abre Firebase Analytics y observa eventos
3. ✅ Comparte la URL con usuarios
4. ✅ Monitorea el uso en Firebase Console

### Mejoras Opcionales:

- [ ] Configurar dominio personalizado
- [ ] Agregar más eventos de Analytics
- [ ] Implementar A/B testing
- [ ] Agregar Performance Monitoring
- [ ] Configurar Cloud Functions (si necesitas backend)

---

## 📞 Comandos Útiles

```bash
# Ver logs de hosting
firebase hosting:logs

# Rollback a versión anterior
firebase hosting:channel:deploy previous

# Limpiar cache
firebase hosting:cache:invalidate

# Ver uso actual
firebase projects:info
```

---

## 🎉 ¡Listo para Producción!

Tu aplicación de análisis electoral está **100% configurada** y lista para desplegar.

**Ejecuta**: `./deploy.sh` cuando estés listo para hacer el deployment.

**URLs Finales**:
- https://resultados-electorales-46d42.web.app
- https://resultados-electorales-46d42.firebaseapp.com
