# Guía de Instalación - Bionegocios Ecuador

## Requisitos Previos

### Opción 1: Sin Node.js (Recomendado para usuarios no técnicos)
- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Servidor web local (opcional)

### Opción 2: Con Node.js (Para desarrolladores)
- Node.js 14.0.0 o superior
- npm o yarn

## Instalación Rápida

### Método 1: Abrir directamente
1. Descargar o clonar el repositorio
2. Abrir `index.html` en cualquier navegador web
3. ¡Listo! El sitio web está funcionando

### Método 2: Servidor local simple
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# PHP
php -S localhost:8000

# Node.js (si tienes Node instalado)
npx serve . -p 8000
```

Luego abrir: `http://localhost:8000`

## Instalación para Desarrollo

### 1. Clonar el repositorio
```bash
git clone https://github.com/bionegocios-ecuador/website.git
cd bionegocios-ecuador
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Ejecutar servidor de desarrollo
```bash
npm run dev
```

### 4. Abrir en el navegador
Visitar: `http://localhost:3000`

## Personalización

### Cambiar Colores
Editar el archivo `tailwind.config.js`:
```javascript
colors: {
  'verde-institucional': '#007A33',  // Cambiar aquí
  'azul-profundo': '#00558C',        // Cambiar aquí
  // ...
}
```

### Cambiar Contenido
- **Textos**: Editar directamente en `index.html`
- **Imágenes**: Reemplazar archivos en `assets/images/`
- **Estilos**: Modificar `styles.css`

### Agregar Nuevas Secciones
1. Agregar HTML en `index.html`
2. Agregar estilos en `styles.css`
3. Agregar funcionalidad en `script.js`

## Generación de Imágenes Placeholder

### Usar el generador incluido
1. Abrir `generate-placeholders.html` en el navegador
2. Hacer clic en "Descargar" para cada imagen
3. Guardar las imágenes en `assets/images/`
4. Actualizar las referencias en `index.html`

### Reemplazar con imágenes reales
1. Obtener imágenes de alta calidad (mínimo 1920x1080 para hero)
2. Optimizar con herramientas como:
   - [TinyPNG](https://tinypng.com/)
   - [Squoosh](https://squoosh.app/)
   - [ImageOptim](https://imageoptim.com/)
3. Guardar en formato WebP con fallback JPG
4. Actualizar referencias en el HTML

## Optimización de Performance

### Antes del despliegue
```bash
# Construir versión optimizada
npm run build

# Verificar tamaño de archivos
ls -la dist/
```

### Verificar performance
1. Abrir Chrome DevTools
2. Ir a la pestaña "Lighthouse"
3. Ejecutar auditoría de Performance
4. Objetivo: Score >90

## Despliegue

### Opción 1: Hosting estático
- **Netlify**: Arrastrar carpeta del proyecto
- **Vercel**: Conectar repositorio Git
- **GitHub Pages**: Activar en configuración del repo
- **Firebase Hosting**: `firebase deploy`

### Opción 2: Servidor propio
1. Subir archivos al servidor web
2. Configurar servidor para servir archivos estáticos
3. Configurar HTTPS (recomendado)
4. Configurar dominio personalizado

### Opción 3: CDN
- **Cloudflare**: Para mejor performance global
- **AWS CloudFront**: Para integración con AWS
- **Azure CDN**: Para integración con Microsoft

## Configuración de Dominio

### DNS
```
A     @      IP_DEL_SERVIDOR
CNAME www    tu-dominio.com
```

### SSL/HTTPS
- **Let's Encrypt**: Gratuito y automático
- **Cloudflare**: SSL incluido
- **Certificado comercial**: Para máxima confianza

## Monitoreo y Analytics

### Google Analytics
1. Crear cuenta en Google Analytics
2. Obtener código de seguimiento
3. Agregar en `index.html` antes de `</head>`

### Google Search Console
1. Verificar propiedad del sitio
2. Enviar sitemap
3. Monitorear indexación

## Mantenimiento

### Actualizaciones regulares
- [ ] Contenido de noticias y eventos
- [ ] Galería de actividades
- [ ] Proyectos destacados
- [ ] Información de contacto

### Backup
- [ ] Backup semanal de archivos
- [ ] Backup de base de datos (si aplica)
- [ ] Backup de configuración del servidor

### Seguridad
- [ ] Actualizar dependencias regularmente
- [ ] Monitorear logs de acceso
- [ ] Implementar WAF (Web Application Firewall)
- [ ] Configurar rate limiting

## Solución de Problemas

### El sitio no carga
1. Verificar que el servidor esté ejecutándose
2. Verificar la URL en el navegador
3. Revisar la consola del navegador para errores
4. Verificar que todos los archivos estén presentes

### Las imágenes no se muestran
1. Verificar rutas de las imágenes
2. Verificar permisos de archivos
3. Verificar formato de imagen (WebP, JPG, PNG)
4. Verificar tamaño de archivo

### El diseño se ve mal
1. Verificar que Tailwind CSS esté cargando
2. Verificar que `styles.css` esté incluido
3. Limpiar caché del navegador
4. Verificar viewport meta tag

### JavaScript no funciona
1. Verificar que `script.js` esté incluido
2. Revisar consola del navegador para errores
3. Verificar que las librerías externas carguen
4. Verificar compatibilidad del navegador

## Contacto y Soporte

- **Email**: info@bionegocios.ec
- **Teléfono**: +593 2 398-7600
- **GitHub**: [bionegocios-ecuador/website](https://github.com/bionegocios-ecuador/website)
- **Documentación**: Ver `README.md`

---

*Última actualización: Diciembre 2024*
