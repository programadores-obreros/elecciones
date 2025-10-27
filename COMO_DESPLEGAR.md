# 🚀 Cómo Desplegar en Firebase

## ⚠️ IMPORTANTE: Cuenta de Firebase

Actualmente estás logueado con una cuenta que tiene acceso a `tribunadiscaweb`.

Para desplegar en **resultados-electorales-46d42**, necesitas:

1. Hacer login con la cuenta correcta de Firebase
2. O agregar la cuenta actual como colaborador en Firebase Console

---

## 📋 OPCIÓN 1: Login con la Cuenta Correcta (RECOMENDADO)

```bash
# 1. Logout de la cuenta actual
firebase logout

# 2. Login con la cuenta que creó el proyecto "resultados-electorales-46d42"
firebase login

# 3. Verifica que veas el proyecto
firebase projects:list

# 4. Deberías ver algo como:
# resultados-electorales-46d42 │ resultados... │ ...

# 5. Despliega
firebase deploy --only hosting
```

---

## 📋 OPCIÓN 2: Agregar Colaborador (Si quieres usar la cuenta actual)

1. Ve a [Firebase Console](https://console.firebase.google.com/)
2. Selecciona el proyecto **resultados-electorales-46d42**
3. Click en el ⚙️ (Settings) > **Users and permissions**
4. Click en **Add member**
5. Agrega el email de tu cuenta actual de Firebase
6. Dale rol de **Editor** o **Owner**
7. Guarda
8. Espera unos minutos y ejecuta:

```bash
firebase projects:list
# Ahora deberías ver resultados-electorales-46d42

firebase deploy --only hosting
```

---

## 📋 OPCIÓN 3: Deployment Manual (Sin Firebase CLI)

Si prefieres no usar Firebase CLI:

1. Ve a [Firebase Console](https://console.firebase.google.com/)
2. Selecciona **resultados-electorales-46d42**
3. En el menú lateral: **Hosting**
4. Click en **Get started** o **Add another site**
5. Sigue el wizard para configurar hosting
6. Descarga Firebase CLI en tu máquina con la cuenta correcta
7. Ejecuta `firebase deploy --only hosting`

---

## 🔍 Verificar Qué Cuenta Estás Usando

```bash
# Ver el email de la cuenta actual
firebase login:list

# Debería mostrar algo como:
# ✔ user@gmail.com (current)
```

---

## ✅ Una Vez que Tengas Acceso al Proyecto

```bash
# Desplegar
firebase deploy --only hosting

# Deberías ver:
# ✔ Deploy complete!
#
# Project Console: https://console.firebase.google.com/project/resultados-electorales-46d42
# Hosting URL: https://resultados-electorales-46d42.web.app
```

---

## 🎯 URLs Finales (Después del Deploy)

Tu aplicación estará disponible en:

- **URL Principal**: https://resultados-electorales-46d42.web.app
- **URL Alternativa**: https://resultados-electorales-46d42.firebaseapp.com

---

## 📊 Qué se Va a Desplegar

Archivos que se subirán a Firebase Hosting:

```
✅ index.html (5.2 KB)
✅ styles.css (8.5 KB)
✅ app.js (31 KB)
✅ firebase-config.js (1.4 KB)
✅ estructura_datos.json (109 KB)
```

**Total**: ~155 KB (muy liviano y rápido)

---

## 🔥 Firebase Analytics

Una vez desplegado, Firebase Analytics empezará a rastrear:

- ✅ Visitas a la página
- ✅ Cambios de filtros
- ✅ Navegación entre tabs
- ✅ Visualizaciones de distritos

Puedes ver las métricas en:
Firebase Console > Analytics > Dashboard

---

## ⚠️ Troubleshooting

### Error: "Invalid project selection"
**Solución**: Estás usando una cuenta sin acceso al proyecto. Usa Opción 1 o 2.

### Error: "Permission denied"
**Solución**: Tu cuenta no tiene permisos de Editor/Owner. Usa Opción 2.

### Error: "Deployment failed"
**Solución**: Verifica tu conexión a internet y vuelve a intentar.

---

## 📞 Comandos Útiles

```bash
# Ver proyectos disponibles
firebase projects:list

# Ver cuenta actual
firebase login:list

# Cambiar de cuenta
firebase logout
firebase login

# Ver historial de deployments
firebase hosting:releases:list

# Rollback a versión anterior (si necesitas)
firebase hosting:rollback
```

---

## 🎉 ¡Listo!

Una vez que completes el deployment, tu aplicación estará **VIVA EN INTERNET** 🌐

Comparte las URLs con quien quieras:
- https://resultados-electorales-46d42.web.app
- https://resultados-electorales-46d42.firebaseapp.com
