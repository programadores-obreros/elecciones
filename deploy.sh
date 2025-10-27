#!/bin/bash

# Script de Deployment para Firebase Hosting
# Proyecto: resultados-electorales-46d42

echo "======================================"
echo "🚀 Deployment - Análisis Electoral"
echo "======================================"
echo ""

# Colores
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Verificar que estamos en el directorio correcto
if [ ! -f "index.html" ]; then
    echo -e "${RED}❌ Error: No se encuentra index.html${NC}"
    echo "Por favor ejecuta este script desde el directorio del proyecto"
    exit 1
fi

echo -e "${BLUE}📋 Verificando archivos...${NC}"
echo ""

# Lista de archivos requeridos
required_files=("index.html" "styles.css" "app.js" "estructura_datos.json" "firebase.json")

for file in "${required_files[@]}"; do
    if [ -f "$file" ]; then
        size=$(du -h "$file" | cut -f1)
        echo -e "${GREEN}✓${NC} $file ($size)"
    else
        echo -e "${RED}✗${NC} $file - ${RED}FALTA${NC}"
        exit 1
    fi
done

echo ""
echo -e "${BLUE}📊 Estadísticas del proyecto:${NC}"
echo "- Archivos HTML: $(find . -name "*.html" | wc -l)"
echo "- Archivos CSS: $(find . -name "*.css" | wc -l)"
echo "- Archivos JS: $(find . -name "*.js" | wc -l)"
echo "- Tamaño total: $(du -sh . | cut -f1)"
echo ""

# Verificar login de Firebase
echo -e "${BLUE}🔐 Verificando autenticación...${NC}"
if firebase projects:list &> /dev/null; then
    echo -e "${GREEN}✓${NC} Autenticado en Firebase"
else
    echo -e "${YELLOW}⚠${NC}  No estás autenticado en Firebase"
    echo ""
    echo "Por favor ejecuta primero:"
    echo -e "${BLUE}firebase login${NC}"
    exit 1
fi

echo ""
echo -e "${BLUE}🎯 Proyecto configurado:${NC} resultados-electorales-46d42"
echo ""

# Preguntar confirmación
read -p "¿Deseas continuar con el deployment? (s/n): " -n 1 -r
echo ""

if [[ ! $REPLY =~ ^[Ss]$ ]]; then
    echo -e "${YELLOW}⚠${NC}  Deployment cancelado"
    exit 0
fi

echo ""
echo -e "${BLUE}🚀 Desplegando en Firebase Hosting...${NC}"
echo ""

# Desplegar
firebase deploy --only hosting

if [ $? -eq 0 ]; then
    echo ""
    echo -e "${GREEN}======================================"
    echo "✅ DEPLOYMENT EXITOSO"
    echo "======================================${NC}"
    echo ""
    echo -e "Tu aplicación está disponible en:"
    echo -e "${BLUE}🌐 https://resultados-electorales-46d42.web.app${NC}"
    echo -e "${BLUE}🌐 https://resultados-electorales-46d42.firebaseapp.com${NC}"
    echo ""
    echo "Firebase Analytics está activo en el proyecto"
    echo "Puedes ver las métricas en Firebase Console"
    echo ""
else
    echo ""
    echo -e "${RED}======================================"
    echo "❌ ERROR EN EL DEPLOYMENT"
    echo "======================================${NC}"
    echo ""
    echo "Posibles soluciones:"
    echo "1. Verifica que tengas acceso al proyecto"
    echo "2. Ejecuta: firebase login"
    echo "3. Verifica: firebase projects:list"
    echo ""
fi
