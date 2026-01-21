DOCUMENTACIÓN - REACT APP CON VITE Y REACT ROUTER

DESCRIPCIÓN GENERAL
Este es un proyecto React con Vite que implementa enrutamiento básico usando React Router DOM. La estructura es modular y escalable.

ESTRUCTURA DE CARPETAS
src/pages/ - Páginas principales (Home.jsx, Login.jsx)
src/components/ - Componentes reutilizables (Navigation.jsx)
src/services/ - Llamadas a APIs y servicios (vacío, para expandir)
src/router/ - Configuración de rutas (routes.js)
src/store/ - Gestión de estado global (vacío, para Redux o Context)
src/ - Archivos principales (App.jsx, main.jsx, App.css, index.css)
public/ - Archivos estáticos

FUNCIONALIDAD DE CADA CARPETA

pages/
Contiene las páginas principales de la aplicación.
- Home.jsx: Página de inicio
- Login.jsx: Página de login

components/
Componentes reutilizables en toda la app.
- Navigation.jsx: Menú de navegación con enlaces
- Navigation.css: Estilos del menú

services/
Aquí van las llamadas a APIs y funciones de obtención de datos. Usa axios para peticiones HTTP.

router/
Contiene la configuración centralizada de rutas en routes.js. Define todas las URLs de la aplicación.

store/
Para gestión de estado global (Redux, Context API, etc.). Actualmente vacío.

ARCHIVOS PRINCIPALES

App.jsx
Componente raíz que configura:
- BrowserRouter: Habilita navegación SPA
- Routes: Define rutas de la aplicación
- Navigation: Menú que aparece en todas las páginas

Navigation.jsx
Menú de navegación con componente Link de React Router. Permite navegar sin recargar la página. Tiene enlaces a Home y Login.

RUTAS DISPONIBLES
/ -> Home.jsx (página principal)
/login -> Login.jsx (página de login)

Para agregar nuevas rutas:
1. Crear página en src/pages/
2. Importarla en App.jsx
3. Agregar una nueva ruta en <Routes>

DEPENDENCIAS
react ^19.2.0 - Librería React
react-dom ^19.2.0 - Renderizado en DOM
react-router-dom ^7.12.0 - Enrutamiento
axios ^1.13.2 - Cliente HTTP

COMANDOS DISPONIBLES
npm run dev - Inicia servidor de desarrollo
npm run build - Construye para producción
npm run lint - Valida código con ESLint
npm run preview - Vista previa de compilación

CÓMO FUNCIONA LA NAVEGACIÓN
Sin React Router: Click en enlace recarga la página completa y se pierde el estado.
Con React Router: Click en Link cambia la URL sin recargar, el estado se mantiene, experiencia más fluida.

FLUJO DE LA APLICACIÓN
index.html -> main.jsx -> App.jsx -> Navigation + Routes -> Home o Login según URL

PRÓXIMAS MEJORAS
- Implementar autenticación en Login
- Crear servicios de API en src/services/
- Agregar estado global en src/store/
- Crear más componentes (Footer, Header, etc)
- Agregar validación de formularios
- Protección de rutas (PrivateRoute)
- Mejorar estilos con Tailwind CSS

NOTAS IMPORTANTES
- Vite es más rápido que Create React App
- React Router v7 permite navegación sin recarga
- La estructura es modular y fácil de expandir
- CSS está colocal con sus componentes para mejor mantenibilidad

**Última actualización:** 21 de Enero de 2026
