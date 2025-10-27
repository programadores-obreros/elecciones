# 🚀 DEPLOYMENT FINAL - Instrucciones

## ✅ Cuenta Configurada

**Email**: partidoobreromadero@gmail.com
**Proyecto**: resultados-electorales-46d42

---

## 🔥 PASOS PARA DESPLEGAR (Ejecuta en tu terminal)

### 1. Abre una Terminal Nueva

Presiona `Ctrl + Alt + T` o abre tu terminal preferida.

### 2. Navega al Proyecto

```bash
cd /home/manjarodesktop/2025/po/elecciones_nacionales
```

### 3. Login en Firebase

```bash
firebase login
```

**IMPORTANTE**:
- Se abrirá tu navegador
- Selecciona la cuenta: **partidoobreromadero@gmail.com**
- Acepta los permisos
- Regresa a la terminal

### 4. Verifica el Proyecto

```bash
firebase projects:list
```

Deberías ver:
```
resultados-electorales-46d42
```

### 5. Despliega 🚀

```bash
firebase deploy --only hosting
```

Espera a ver:
```
✔  Deploy complete!

Hosting URL: https://resultados-electorales-46d42.web.app
```

---

## 🎯 ALTERNATIVA: Deployment Rápido (Un Solo Comando)

Si prefieres hacer todo en un paso:

```bash
cd /home/manjarodesktop/2025/po/elecciones_nacionales && firebase login && firebase deploy --only hosting
```

---

## 📊 Qué se Va a Desplegar

```
✅ index.html              (5.2 KB)  - HTML principal
✅ styles.css              (8.5 KB)  - Estilos CSS
✅ app.js                  (31 KB)   - Lógica JavaScript
✅ firebase-config.js      (1.4 KB)  - Firebase SDK
✅ estructura_datos.json   (109 KB)  - Datos electorales
```

**Total**: ~155 KB

---

## 🌐 URLs Finales (Después del Deploy)

Tu aplicación estará en:

- **URL Principal**: https://resultados-electorales-46d42.web.app
- **URL Alternativa**: https://resultados-electorales-46d42.firebaseapp.com

---

## ✅ Checklist de Deployment

- [x] Logout de cuenta anterior ✓
- [ ] Login con partidoobreromadero@gmail.com
- [ ] Verificar acceso al proyecto
- [ ] Ejecutar firebase deploy
- [ ] Verificar que la app está funcionando en la URL

---

## 📱 Después del Deployment

1. Abre la URL en tu navegador
2. Verifica que los filtros funcionan
3. Prueba todas las secciones (Resumen, Comparativa, Evolución, Mapas, Estadísticas)
4. Comparte la URL con quien quieras

---

## 🔍 Verificar el Deploy

```bash
# Ver historial de deployments
firebase hosting:releases:list

# Ver detalles del proyecto
firebase projects:info

# Abrir la app directamente desde terminal
firebase hosting:open
```

---

## ⚠️ Si Algo Sale Mal

### Error: "Project not found"
**Solución**: Verifica que estás logueado con partidoobreromadero@gmail.com

```bash
firebase login:list
```

### Error: "Permission denied"
**Solución**: La cuenta debe ser Owner o Editor del proyecto

1. Ve a https://console.firebase.google.com/
2. Proyecto: resultados-electorales-46d42
3. Settings > Users and permissions
4. Verifica que partidoobreromadero@gmail.com tiene permisos

### Error: "Deployment failed"
**Solución**: Vuelve a intentar

```bash
firebase deploy --only hosting --debug
```

---

## 🎉 ¡Listo para Desplegar!

**Ejecuta en tu terminal:**

```bash
cd /home/manjarodesktop/2025/po/elecciones_nacionales
firebase login
firebase deploy --only hosting
```

**¡Tu aplicación estará viva en internet en menos de 2 minutos!** 🚀
