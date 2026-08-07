# TechFlow Soluciones

Landing page de una página para **TechFlow Soluciones**, servicios de soporte TI 100% online y remoto para pymes en Chile. Construida con React 19, TypeScript, Vite y Tailwind CSS v4.

## Stack

- [Vite](https://vitejs.dev/) + [React 19](https://react.dev/) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com/) (configuración CSS-first, sin `tailwind.config.js`)
- [lucide-react](https://lucide.dev/) para iconografía

## Requisitos

- Node.js 18 o superior

## Desarrollo local

```bash
npm install
npm run dev
```

La app queda disponible en `http://localhost:3000`.

## Scripts disponibles

| Script            | Descripción                                      |
| ----------------- | ------------------------------------------------- |
| `npm run dev`     | Levanta el servidor de desarrollo con Vite        |
| `npm run build`   | Genera el build de producción en `dist/`          |
| `npm run preview` | Sirve localmente el build de producción           |
| `npm run lint`    | Verifica tipos con `tsc --noEmit`                 |
| `npm run clean`   | Elimina la carpeta `dist/`                        |

## Estructura del proyecto

```
src/
  components/   Secciones y componentes de la landing (Hero, Servicios, Planes, etc.)
  data/         Contenido de texto y datos de contacto centralizados
  utils/        Utilidades (envío de leads por WhatsApp)
  types.ts      Tipos compartidos
  App.tsx       Composición de la página
  main.tsx      Punto de entrada de React
```

## Notas

- El sitio no tiene backend propio: los formularios de contacto y de diagnóstico arman un mensaje con los datos ingresados y lo envían por WhatsApp al número configurado en `src/data/content.ts` (`CONTACT.whatsappNumber`).
- Los datos de contacto (WhatsApp y correo) están centralizados en `src/data/content.ts` — actualízalos ahí y se reflejan en todo el sitio.
