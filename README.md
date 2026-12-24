# Desafío 3 - Automatización API

Pruebas funcionales y de integración para la API de Library con Playwright y TypeScript.

## Servicio

URL base: `https://rahulshettyacademy.com/Library/`

El dominio `raulcedenoacademy.com/library` que aparece en el enunciado no existe; este es el servicio real. Las rutas distinguen mayúsculas (`Addbook.php`, `GetBook.php`, `DeleteBook.php`) y la API no tiene endpoint de actualización.

## Pruebas

- `tests/addBook.spec.ts`: alta de libro, validación de respuesta, ID y tiempo, más caso de error 500.
- `tests/getBook.spec.ts`: consulta de libro existente y caso 404.
- `tests/deleteBook.spec.ts`: eliminación de libro existente y caso 404.
- `tests/integration.spec.ts`: crea dos libros, los consulta, los elimina y verifica que ya no existen.

## Ejecución

```bash
npm install
npm test
```

Suites individuales:

```bash
npm run test:add
npm run test:get
npm run test:delete
npm run test:integration
```

## Reporte

Cada ejecución genera el reporte HTML de Playwright en `playwright-report/`. Para abrirlo:

```bash
npm run report
```

## Documentación

Los endpoints están documentados en [`docs/openapi.yaml`](docs/openapi.yaml).

## Notas

Cada prueba hace un `GET` inicial para reutilizar la conexión TLS y medir el tiempo de respuesta de la API. En la prueba de eliminación se validó que el tiempo sea menor a 500 ms.
