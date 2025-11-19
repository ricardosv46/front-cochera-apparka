# Frontend - Apparkala

Sistema de Gestión de Cochera - Frontend desarrollado con React + Vite + TypeScript.

## Tecnologías

- **React 19** con TypeScript
- **Vite** - Build tool
- **Tailwind CSS** - Estilos
- **React Query** - Gestión de estado del servidor y caché
- **Axios** - Cliente HTTP
- **Zustand** - Estado global (autenticación)
- **React Router DOM** - Navegación y protección de rutas

## Instalación

```bash
npm install
```

## Configuración

Crea un archivo `.env` en la raíz del proyecto:

```
VITE_API_URL=http://localhost:8000
```

## Desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

## Build

```bash
npm run build
```

## Características

- ✅ Login simulado (acepta cualquier credencial)
- ✅ Protección de rutas con autenticación
- ✅ Gestión completa de vehículos (registrar, buscar, eliminar)
- ✅ Visualización de estado de casillas
- ✅ Registro de pagos
- ✅ Consulta de deudores
- ✅ Historial de movimientos
- ✅ Dashboard con resumen general

## Notas

- El login es completamente simulado en el frontend. El backend no tiene autenticación.
- Todas las rutas están protegidas excepto `/login`.
- El estado de autenticación se persiste en localStorage.
