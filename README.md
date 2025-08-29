# Fenice Landing Page - React

Landing page para FENICE - Centro de Diagnóstico por Imágenes Odontológicas

## 🚀 Cómo correr el proyecto

### Prerrequisitos

- Node.js 18.0 o superior
- npm o yarn

### Instalación

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/AlvaroSanchez10/FeniceWeb.git
   cd FeniceWeb
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   # o
   yarn install
   ```

### Comandos disponibles

#### Desarrollo
```bash
npm run dev
# o
yarn dev
```
Abre [http://localhost:3000](http://localhost:3000) en tu navegador para ver el resultado.

#### Producción
```bash
# Construir para producción
npm run build
# o
yarn build

# Previsualizar build de producción
npm run preview
# o
yarn preview
```

#### Linting
```bash
npm run lint
# o
yarn lint
```

### 📁 Estructura del proyecto

```
├── public/
│   └── images/             # Imágenes del proyecto
├── src/
│   ├── components/
│   │   ├── Header.jsx      # Componente del header con navegación
│   │   └── Carousel.jsx    # Componente del carousel
│   ├── pages/
│   │   ├── Home.jsx        # Página principal
│   │   ├── Informacion.jsx # Página de información y contacto
│   │   └── Laboratorio.jsx # Página del laboratorio dental
│   ├── App.jsx             # Componente principal con routing
│   ├── main.jsx            # Punto de entrada
│   └── index.css           # Estilos globales
├── index.html               # HTML raíz usado por Vite
├── package.json
├── vite.config.js          # Configuración de Vite
├── tailwind.config.js      # Configuración de Tailwind CSS
└── README.md
```

### 🌐 Puertos

Por defecto este proyecto abre en `http://localhost:3000` (configurado en `vite.config.js`).

### 🛠️ Tecnologías

- React 18
- Vite (Build tool)
- React Router DOM
- Tailwind CSS
- Lucide React (Iconos)
- JavaScript (JSX)

### ✨ Características

- **Navegación completa**: Todas las secciones del header tienen su página correspondiente
- **Responsive**: Diseño adaptativo para móviles, tablets y desktop
- **Navegación móvil**: Menú hamburguesa para dispositivos móviles
- **Formulario de contacto**: Formulario funcional en la página de información
- **Integración WhatsApp**: CTAs que conectan directamente con WhatsApp
- **Carousel interactivo**: Navegación automática y manual
- **SEO optimizado**: Meta tags y estructura semántica

### 🚀 Deployment

Para desplegar en producción:

1. **Build del proyecto**
   ```bash
   npm run build
   ```

2. **Los archivos de producción estarán en la carpeta `dist/`**

3. **Subir la carpeta `dist/` a tu servidor web**

### 📱 Funcionalidades por página

- **Home**: Carousel principal enfocado en laboratorio dental
- **Información**: Formulario de contacto e información de contacto
- **Laboratorio**: Servicios de laboratorio dental y tecnología CAD/CAM
