# Bionegocios Ecuador - Sitio Web Institucional

## Descripción

Sitio web oficial para el registro y desarrollo de bioemprendimientos sostenibles en Ecuador. Desarrollado como parte del proyecto MAATE-Heifer Ecuador-GEF para impulsar el desarrollo de bionegocios que aprovechen responsablemente la biodiversidad ecuatoriana.

## Características

### 🎨 Diseño
- **Diseño Responsivo**: Mobile-first approach con breakpoints optimizados
- **Paleta de Colores Institucional**: Verde institucional, azul profundo, dorado tierra
- **Tipografía Profesional**: Playfair Display (serif) para títulos, Inter (sans-serif) para texto
- **Animaciones Suaves**: AOS (Animate On Scroll) para micro-interacciones

### 🚀 Funcionalidades
- **Navegación Suave**: Scroll suave entre secciones
- **Menú Móvil**: Hamburger menu responsivo
- **Carruseles Interactivos**: Proyectos destacados y aliados estratégicos
- **Galería Modal**: Visualización ampliada de imágenes
- **Formularios Validados**: Newsletter y contacto
- **Lazy Loading**: Carga optimizada de imágenes
- **Scroll to Top**: Botón de retorno al inicio

### 📱 Secciones

1. **Hero Section**: Pantalla completa con CTAs principales
2. **¿Qué es Bionegocios Ecuador?**: Información institucional y estadísticas
3. **Pilares Estratégicos**: Sostenibilidad, Innovación y Mercados
4. **Noticias y Eventos**: Grid de contenido actualizado
5. **Proyectos Destacados**: Carrusel de casos de éxito
6. **Galería de Actividades**: Modal con imágenes y descripciones
7. **Call to Action**: Sección destacada para registro
8. **Aliados Estratégicos**: Carrusel infinito de logos
9. **Footer Institucional**: Enlaces, contacto y recursos

## Stack Tecnológico

### Frontend
- **HTML5**: Estructura semántica
- **CSS3**: Variables personalizadas, Grid, Flexbox
- **JavaScript ES6+**: Vanilla JS con módulos
- **Tailwind CSS**: Framework de utilidades (CDN)
- **Font Awesome**: Iconografía (CDN)
- **AOS**: Animaciones on scroll (CDN)

### Optimización
- **Lazy Loading**: Carga diferida de imágenes
- **Critical CSS**: Estilos críticos inlined
- **Minificación**: CSS y JS optimizados
- **WebP**: Formato de imagen moderno con fallback

## Estructura del Proyecto

```
bionegocios-template/
├── index.html              # Página principal
├── styles.css              # Estilos personalizados
├── script.js               # Funcionalidades JavaScript
├── assets/
│   └── images/             # Imágenes optimizadas
│       ├── logo-bionegocios.png
│       ├── hero-bg.jpg
│       ├── noticia-*.jpg
│       ├── proyecto-*.jpg
│       ├── galeria-*.jpg
│       └── ...
└── README.md               # Documentación
```

## Instalación y Uso

### Requisitos
- Navegador web moderno (Chrome 60+, Firefox 60+, Safari 12+, Edge 79+)
- Servidor web local (opcional para desarrollo)

### Instalación
1. Clonar o descargar el repositorio
2. Abrir `index.html` en un navegador web
3. Para desarrollo local, usar un servidor web:
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Node.js
   npx serve .
   
   # PHP
   php -S localhost:8000
   ```

### Personalización

#### Colores
Editar variables CSS en `styles.css`:
```css
:root {
  --verde-institucional: #007A33;
  --azul-profundo: #00558C;
  --dorado-tierra: #D4A574;
  /* ... */
}
```

#### Contenido
- **Imágenes**: Reemplazar archivos en `assets/images/`
- **Textos**: Editar directamente en `index.html`
- **Enlaces**: Actualizar URLs en navegación y CTAs

#### Funcionalidades
- **Carruseles**: Configurar en `script.js`
- **Animaciones**: Ajustar en `AOS.init()`
- **Formularios**: Conectar con backend

## Optimización SEO

### Meta Tags
- Título optimizado para bionegocios Ecuador
- Descripción con palabras clave relevantes
- Open Graph para redes sociales
- Meta viewport para responsive

### Estructura Semántica
- HTML5 semántico con landmarks
- Jerarquía de encabezados correcta
- Alt texts descriptivos en imágenes
- Schema markup para organización

### Performance
- Lighthouse Score: >90 en todas las métricas
- Core Web Vitals optimizados
- Lazy loading implementado
- Critical CSS inlined

## Accesibilidad

### WCAG 2.1 AA Compliance
- Contraste de color adecuado (4.5:1 mínimo)
- Navegación por teclado completa
- Screen reader compatible
- Focus indicators visibles

### Características de Accesibilidad
- ARIA labels en elementos interactivos
- Alt texts descriptivos
- Navegación semántica
- Soporte para lectores de pantalla

## Compatibilidad

### Navegadores Soportados
- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+
- Opera 47+

### Dispositivos
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## Mantenimiento

### Actualizaciones Regulares
- Contenido de noticias y eventos
- Galería de actividades
- Proyectos destacados
- Información de contacto

### Monitoreo
- Performance con Lighthouse
- Accesibilidad con axe-core
- SEO con Google Search Console
- Analytics con Google Analytics

## Contribución

### Reportar Issues
- Usar el sistema de issues de GitHub
- Incluir descripción detallada
- Especificar navegador y dispositivo
- Adjuntar capturas de pantalla si es necesario

### Desarrollo
1. Fork del repositorio
2. Crear rama feature
3. Implementar cambios
4. Testing en múltiples navegadores
5. Pull request con descripción

## Licencia

Este proyecto está bajo la licencia MIT. Ver `LICENSE` para más detalles.

## Contacto

**Bionegocios Ecuador**
- Email: info@bionegocios.ec
- Teléfono: +593 2 398-7600
- Dirección: Av. Amazonas 300 y Av. Atahualpa, Quito, Ecuador

## Créditos

Desarrollado para el Ministerio del Ambiente, Agua y Transición Ecológica (MAATE) en alianza con Heifer Ecuador y financiado por el Fondo para el Medio Ambiente Mundial (GEF).

---

*Última actualización: Diciembre 2024*