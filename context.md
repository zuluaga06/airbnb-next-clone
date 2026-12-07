# Contexto del proyecto — Airbnb Clone

## 1. Descripción general

Aplicación web de alquiler vacacional inspirada en Airbnb, desarrollada con Next.js 16, React, TypeScript y Tailwind CSS.

La aplicación tendrá tres páginas conectadas mediante navegación interna, sin recargas completas. El diseño será mobile-first, priorizando un viewport de 375 px y adaptándose a escritorio desde 768 px.

Los datos serán simulados localmente, sin conexión a un backend.

## 2. Páginas principales

### Home — `/`

Página de inicio para explorar alojamientos.

Componentes y elementos:
- Navbar: logo, búsqueda y menú de usuario.
- SearchBar: búsqueda en tiempo real.
- CategoryFilters: categorías con iconos y etiquetas.
- PropertyGrid: cuadrícula de alojamientos.
- PropertyCard: fotografía, título, precio por noche y valoración.
- LoadingState: indicador de carga inicial.

### Catálogo — `/catalog`

Página de resultados de búsqueda.

Componentes y elementos:
- CatalogHeader: número de resultados.
- SortSelector: orden ascendente o descendente por precio.
- PropertyGrid y PropertyCard: reutilizados desde Home.
- MapPlaceholder: mapa simulado, debajo de los resultados en móvil y a la derecha en escritorio.

### Detalle — `/rooms/[id]`

Página con información completa de un alojamiento.

Componentes y elementos:
- PhotoGallery: galería con botones anterior y siguiente.
- PropertyHeader: título, valoración, reseñas y ubicación.
- HostInfo: avatar, nombre y años como anfitrión.
- AmenitiesGrid: servicios y comodidades.
- BookingCard: precio por noche, contador de huéspedes y botón de reserva.
- LoadingState: indicador de carga de los datos.

## 3. Componentes compartidos

- Navbar
- SearchBar
- CategoryFilters
- PropertyCard
- PropertyGrid
- LoadingState

Cada componente tendrá una única responsabilidad y estará definido en su propio archivo dentro de `/components`.

## 4. Usuario objetivo

Personas que buscan alojamiento para vacaciones, escapadas o viajes. Quieren explorar opciones, comparar precios, consultar fotografías y servicios, conocer al anfitrión y revisar los detalles antes de reservar.

La experiencia debe ser intuitiva, visual y especialmente cómoda desde dispositivos móviles.

## 5. Tecnologías y arquitectura

- Next.js 16 con App Router.
- React con componentes funcionales.
- TypeScript para tipar datos y propiedades.
- Tailwind CSS para todos los estilos.
- `useState` para gestionar estados e interacciones.
- `useEffect` para simular la carga de datos.
- `Link` de Next.js para navegación interna.
- Datos simulados locales.

Estructura prevista:

- `/app`: páginas y rutas.
- `/components`: componentes reutilizables.
- `/types`: interfaces y tipos de TypeScript.
- `context.md`: contexto funcional en la raíz.

## 6. Criterios de calidad

- Diseño mobile-first: 375 px antes de aplicar breakpoints.
- Adaptación a escritorio desde 768 px.
- Componentes pequeños, enfocados y reutilizables.
- Aproximadamente 80 líneas máximas de JSX y lógica por componente.
- Navegación sin recargas completas.
- Tailwind CSS sin estilos inline.
- Sin librerías de componentes preconstruidos.
- Interfaces TypeScript para las estructuras principales.
- Estados de carga visibles en las páginas correspondientes.
