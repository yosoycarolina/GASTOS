# Mis Gastos

Aplicación web minimalista para registrar y visualizar gastos **diarios, semanales y mensuales**. Funciona **sin base de datos**: los datos se guardan en el navegador con `localStorage`.

## Características

- Registrar gastos con descripción, monto, categoría y fecha.
- Ver resúmenes por periodo: **Diario**, **Semanal** y **Mensual**.
- Totales, número de gastos y promedio por periodo.
- Gráfico de gastos por categoría.
- Lista de movimientos con opción de eliminar.
- Sin backend ni base de datos: todo se guarda localmente en tu navegador.

## Stack

- [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Recharts](https://recharts.org/)
- Persistencia con `localStorage`

## Requisitos

- Node.js `^20.19.0 || >=22.12.0` (ver `.nvmrc`). Con [nvm](https://github.com/nvm-sh/nvm): `nvm use`.

## Desarrollo

```bash
npm install      # instalar dependencias
npm run dev      # servidor de desarrollo
npm run build    # build de producción
npm run preview  # previsualizar el build
npm run lint     # ESLint
npm run typecheck # comprobación de tipos
```

## Notas

- Los datos viven únicamente en el navegador donde uses la app (`localStorage`, clave `gastos.expenses.v1`). No se sincronizan entre dispositivos.
