# Horizonte Viajes — Explorador de destinos, vuelos y hoteles

**Desarrollo Frontend II (PFY2202) · Semana 7 · Duoc UC**  
**Actividad formativa:** Garantizando la calidad en componentes frontend  
**Caso asignado:** Agencia de viajes · Forma B

## 1. Descripción del proyecto

**Horizonte Viajes** es una aplicación web desarrollada con **React, JavaScript, HTML y CSS**, orientada a explorar destinos turísticos y consultar alternativas de vuelos y alojamiento desde una misma interfaz.

El recorrido comienza con un catálogo de destinos obtenido mediante una **API REST simulada**. Al elegir uno, la aplicación realiza una **consulta GraphQL** que recupera exclusivamente los vuelos y hoteles asociados a su identificador. De esta manera, los datos presentados se mantienen consistentes con la selección del usuario sin necesidad de recargar la página.

La solución integra **React Router**, **Apollo Client** y **Mock Service Worker (MSW)**, con separación entre vistas, acceso a datos, estado y servicios simulados. Incluye manejo de errores, reintentos, validación de respuestas, optimización de consultas y una interfaz adaptable a escritorio y dispositivos móviles.

**Ampliación de Semana 7:** se conserva la aplicación y la batería de Jest + React Testing Library + MSW de la Semana 6, se refuerza la cobertura de rutas, cliente GraphQL y errores del servicio REST, y se incorpora **Cypress 16.5** para ejecutar recorridos E2E reales en Chrome. La interfaz mantiene componentes reutilizables inspirados en Atomic Design.

> **Alcance:** los destinos, vuelos, alojamientos, precios, fechas y disponibilidades corresponden a datos de demostración. La aplicación permite explorar y comparar alternativas; no emite pasajes, confirma reservas ni procesa pagos.

## 2. Funcionalidades implementadas

| Módulo | Funcionalidad |
| --- | --- |
| **Inicio** | Presentación de la agencia y acceso directo al catálogo de destinos. |
| **Destinos** | Listado dinámico de seis destinos, con país, descripción y actividades populares obtenidos desde REST. |
| **Opciones de viaje** | Consulta de vuelos y hoteles vinculados al destino elegido, mediante GraphQL. |
| **Vuelos** | Aerolínea, origen, llegada, fecha de salida, precio en CLP y cantidad de cupos. |
| **Hoteles** | Nombre, ubicación, fechas de entrada y salida, tarifa por noche y habitaciones disponibles. |
| **Disponibilidad** | Mensajes diferenciados para vuelos agotados y alojamientos sin habitaciones. |
| **Navegación** | Menú activo, rutas por identificador de destino, regreso al catálogo y página 404. |
| **Recuperación** | Indicadores de carga, mensajes de error comprensibles y acciones de reintento. |
| **Adaptabilidad** | Tarjetas organizadas en varias columnas en escritorio y en una columna en móvil. |

### Destinos incluidos

| Destino | País | Ejemplos de actividades |
| --- | --- | --- |
| San Pedro de Atacama | Chile | Valle de la Luna, Géiseres del Tatio y observación astronómica |
| Buenos Aires | Argentina | Caminito, Teatro Colón y Puerto Madero |
| Río de Janeiro | Brasil | Cristo Redentor, Pan de Azúcar y Copacabana |
| Cusco | Perú | Machu Picchu, Valle Sagrado y Plaza de Armas |
| París | Francia | Torre Eiffel, Museo del Louvre y Montmartre |
| Tokio | Japón | Templo Sensō-ji, Shibuya y Torre de Tokio |

Cada destino cuenta con **dos vuelos y dos hoteles** en los datos de ejemplo. Los registros se relacionan mediante `destinoId`, no por la posición que ocupan en una lista.

**Consideración de viaje:** para San Pedro de Atacama, las opciones aéreas llegan a **Calama (Aeropuerto El Loa)**. La interfaz informa que el recorrido continúa por carretera y que el traslado terrestre no está incluido.

## 3. Tecnologías y responsabilidades

| Tecnología | Uso dentro de Horizonte Viajes |
| --- | --- |
| **React 19 + JSX** | Construcción de la interfaz mediante componentes y páginas. |
| **Vite 8** | Servidor de desarrollo, compilación y vista previa de producción. |
| **React Router 8** | Navegación mediante `HashRouter`, rutas dinámicas y ruta no encontrada. |
| **JavaScript (ES Modules)** | Lógica de componentes, servicios y validaciones. |
| **CSS** | Identidad visual, diseño responsive y estados de interacción. |
| **MSW 2** | Interceptación de peticiones y simulación de REST y GraphQL en el navegador. |
| **Apollo Client 4** | Consultas GraphQL, caché y estado de carga/error de las opciones de viaje. |
| **GraphQL** | Consulta parametrizada de vuelos y hoteles por destino. |
| **RxJS** | Dependencia utilizada por Apollo Client. |
| **ESLint** | Análisis estático del código y de las pruebas Jest y Cypress con globals definidos por entorno. |
| **Jest 29 + Babel 7** | Ejecución de pruebas, instrumentación del código y cobertura. |
| **React Testing Library y jest-dom** | Validación de renderizado, estados e interacciones en componentes. |
| **Testing Library user-event** | Simulación de clics de navegación y reintentos del usuario. |
| **jest-fixed-jsdom** | Entorno compatible con APIs de Node.js requeridas por MSW 2. |
| **MSW 2 (`setupServer`)** | Respuestas controladas REST y GraphQL durante las pruebas de integración. |
| **Cypress 16.5** | Pruebas E2E automatizadas en un navegador real, con aserciones sobre navegación, datos, disponibilidad y recuperación. |

La información de acceso a datos **no está escrita directamente en los componentes de presentación**: las páginas consumen servicios y hooks, mientras MSW administra las respuestas simuladas.

## 4. Estructura del proyecto

```text
pruebas-e2e-Frank-Cordoba-PFY2202/
├── evidencias/
│   ├── cobertura-jest.png
│   └── cypress-e2e-chrome.png
├── public/
│   ├── brujula.svg
│   └── mockServiceWorker.js
├── src/
│   ├── components/molecules/
│   │   ├── TarjetaDestino.jsx
│   │   ├── TarjetaDestino.test.jsx
│   │   ├── TarjetaVuelo.jsx
│   │   ├── TarjetaVuelo.test.jsx
│   │   ├── TarjetaHotel.jsx
│   │   └── TarjetaHotel.test.jsx
│   ├── config/api.js
│   ├── graphql/
│   │   ├── consultas.js
│   │   └── consultas.test.js
│   ├── hooks/
│   │   ├── useDestinos.js
│   │   └── useDestinos.test.js
│   ├── mocks/
│   │   ├── data/
│   │   │   ├── destinos.js
│   │   │   ├── vuelos.js
│   │   │   └── hoteles.js
│   │   ├── browser.js
│   │   ├── server.js
│   │   ├── graphqlHandlers.js
│   │   └── handlers.js
│   ├── pages/
│   │   ├── Inicio.jsx
│   │   ├── Inicio.test.jsx
│   │   ├── Destinos.jsx
│   │   ├── Destinos.test.jsx
│   │   ├── OpcionesViaje.jsx
│   │   ├── OpcionesViaje.test.jsx
│   │   ├── NoEncontrado.jsx
│   │   └── NoEncontrado.test.jsx
│   ├── services/
│   │   ├── apolloClient.js
│   │   ├── apolloClient.test.js
│   │   ├── destinosService.js
│   │   └── destinosService.test.js
│   ├── App.jsx
│   ├── App.test.jsx
│   ├── index.css
│   ├── main.jsx
│   └── setupTests.js
├── cypress/
│   ├── e2e/horizonte-viajes.cy.js
│   ├── support/e2e.js
│   ├── support/commands.js
│   └── fixtures/example.json
├── cypress.config.js
├── babel.config.cjs
├── jest.config.cjs
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

`node_modules/`, `dist/` y `coverage/` son directorios generados y no deben versionarse. Las imágenes de `evidencias/` sí se conservan en el repositorio como respaldo de pruebas.

### Diseño modular aplicado

- **Moléculas (`src/components/molecules`):** `TarjetaDestino`, `TarjetaVuelo` y `TarjetaHotel` presentan los datos recibidos mediante `props` y mantienen las clases CSS existentes.
- **Páginas:** `Destinos` y `OpcionesViaje` coordinan consultas, estados de carga, errores, resultados vacíos y reintentos; delegan la presentación de cada registro en una tarjeta.
- **Hook y servicios:** `useDestinos` administra carga y caché; `destinosService` valida las respuestas REST.
- **Mocks:** `browser.js` inicia MSW en la aplicación, mientras `server.js` lo inicia para Jest. Ambos reutilizan los mismos handlers REST y GraphQL.

Esta organización aplica la recomendación de la evaluación anterior: reutilizar componentes con una responsabilidad clara, en lugar de concentrar toda la interfaz en los archivos de las páginas.

### Flujo de integración

```text
Usuario
  │
  ├─ Abre Destinos
  │    └─ Destinos.jsx → useDestinos → destinosService
  │                              → GET api/destinos → MSW → destinos.js
  │
  └─ Selecciona un destino (destinoId)
       └─ OpcionesViaje.jsx → Apollo Client → POST graphql
                                       → MSW → graphqlHandlers.js
                                       → vuelos.js + hoteles.js
                                       → alternativas del destino elegido
```

`main.jsx` **espera `worker.start()` antes de renderizar React**. Esto evita que la primera solicitud se ejecute antes de que MSW pueda interceptarla. `ApolloProvider` pone el cliente GraphQL a disposición de los componentes.

## 5. Integración de servicios

### REST — Catálogo de destinos

**Operación:** `GET api/destinos`  
**Origen:** `src/mocks/data/destinos.js`  
**Consumo:** `obtenerDestinos()` desde `useDestinos()`

Cada destino incluye:

```javascript
{
  id: "dest-1",
  nombre: "San Pedro de Atacama",
  pais: "Chile",
  descripcion: "Paisajes desérticos, cielos estrellados y experiencias únicas.",
  actividades: ["Valle de la Luna", "Géiseres del Tatio", "Observación astronómica"]
}
```

El servicio comprueba que la respuesta sea un arreglo y que cada destino tenga identificador, nombre, país, descripción y actividades de los tipos esperados.

### GraphQL — Vuelos y hoteles

**Operación:** `POST graphql`  
**Consulta:** `ObtenerOpcionesViaje($destinoId: ID!)`  
**Consumo:** `useQuery()` de Apollo Client en `OpcionesViaje.jsx`

```graphql
query ObtenerOpcionesViaje($destinoId: ID!) {
  vuelos(destinoId: $destinoId) {
    id
    destinoId
    aerolinea
    origen
    llegada
    fechaSalida
    precio
    cuposDisponibles
  }
  hoteles(destinoId: $destinoId) {
    id
    destinoId
    nombre
    ubicacion
    fechaEntrada
    fechaSalida
    precioPorNoche
    habitacionesDisponibles
  }
}
```

El manejador GraphQL comprueba que `destinoId` exista en el catálogo y filtra ambos conjuntos de datos por ese identificador. Una selección inválida produce un error comprensible y ofrece regresar a los destinos.

### Decisiones de implementación

- **URL consistente:** `src/config/api.js` construye ambas rutas desde `import.meta.env.BASE_URL`, para utilizar la subruta configurada por Vite.
- **Navegación:** `HashRouter` conserva la navegación interna al actualizar o abrir una ruta directamente en alojamiento estático.
- **Caché REST:** los datos válidos se reutilizan durante **5 minutos**; una solicitud pendiente se comparte para evitar duplicados simultáneos. El reintento solicita una respuesta nueva.
- **Control de solicitudes:** se impide que un efecto desmontado actualice una vista antigua, y el servicio REST dispone de un límite de **10 segundos** para la petición.
- **GraphQL:** Apollo Client administra la caché y el estado de la consulta, que depende del identificador seleccionado.
- **Formato local:** los precios se presentan en pesos chilenos (`es-CL`, `CLP`).
- **Disponibilidad de mocks:** MSW se inicia también en la compilación estática, porque no existe un backend externo para esta demostración.

## 6. Requisitos y puesta en marcha

**Requisitos:** Node.js compatible con Vite 8, npm y un editor de código. El proyecto se trabajó en Windows con PowerShell.

Desde la carpeta `pruebas-e2e-Frank-Cordoba-PFY2202`, donde se encuentra `package.json`:

**Instalar dependencias:**

```powershell
npm.cmd install
```

**Iniciar el entorno de desarrollo:**

```powershell
npm.cmd run dev
```

**Ejecutar pruebas automatizadas (Jest y React Testing Library):**

```powershell
npm.cmd test
```

**Medir cobertura global (Stmts, Funcs, Lines) y generar reporte HTML:**

```powershell
npm.cmd run test:coverage
```

El reporte HTML se genera en `coverage/lcov-report/index.html`; puede abrirse localmente para revisar los archivos y líneas cubiertos. `coverage/` debe permanecer excluido del repositorio, ya que puede regenerarse.

**Verificar calidad y generar producción:**

```powershell
npm.cmd run lint
npm.cmd run build
```

**Abrir Cypress (requiere el servidor Vite encendido en otra terminal):**

```powershell
npm.cmd run test:e2e:open
```

En Cypress, seleccionar **E2E Testing**, **Chrome** y `horizonte-viajes.cy.js`.

**Ejecutar las cuatro pruebas E2E en Chrome sin interfaz gráfica (con Vite encendido):**

```powershell
npm.cmd run test:e2e
```

Cypress usa `baseUrl` definido en `cypress.config.js`, con la subruta `/pruebas-e2e-Frank-Cordoba-PFY2202/`. La aplicación debe estar disponible en el puerto **5173**.

**Probar la versión compilada:**

En una terminal ejecuta:

```powershell
npm.cmd run build
npm.cmd run preview
```

Con esa terminal abierta, en otra ejecuta Cypress sobre el puerto de vista previa:

```powershell
npm.cmd run test:e2e -- --config "baseUrl=http://localhost:4173/pruebas-e2e-Frank-Cordoba-PFY2202/"
```

Se verificó que las cuatro pruebas E2E también pasan en la versión compilada (4 aprobadas, 0 fallidas).

En PowerShell se utiliza `npm.cmd` para ejecutar los comandos directamente. La compilación genera `dist/`; esta carpeta y `node_modules/` no se incorporan al código fuente versionado.

El archivo `public/mockServiceWorker.js` ya forma parte del proyecto: no es necesario regenerarlo para iniciar la aplicación normalmente.

## 7. Uso de la aplicación

1. Abre **Inicio** y selecciona **Explorar destinos**.
2. Revisa los seis destinos, sus países y actividades populares.
3. En una tarjeta, pulsa **Ver vuelos y hoteles**.
4. Compara tarifas, fechas y disponibilidad de las alternativas asociadas al destino.
5. Usa **Volver a destinos** para seleccionar otro lugar.
6. Si surge un error de consulta, utiliza la opción de recuperación que ofrece la pantalla.

### Rutas internas

| Ruta | Vista |
| --- | --- |
| `#/` | Inicio |
| `#/destinos` | Catálogo de destinos |
| `#/destinos/:destinoId` | Vuelos y hoteles para el destino elegido |
| Ruta no definida | Página 404 con opciones para continuar navegando |

## 8. Escenarios de error y recuperación

El servicio REST contempla mensajes diferenciados para problemas de conexión, HTTP 404, HTTP 5xx, respuesta JSON inválida y estructura de destinos incorrecta.

Para reproducir los escenarios controlados, agrega el parámetro **antes del fragmento `#`** de la ruta:

| Parámetro de prueba | Respuesta simulada | Comportamiento esperado |
| --- | --- | --- |
| Sin parámetro | HTTP 200 | Se muestran seis destinos. |
| `?escenario=404` | HTTP 404 | Se informa que no se encontró el servicio. |
| `?escenario=500` | HTTP 500 | Se informa indisponibilidad temporal. |
| `?escenario=500-una-vez` | Primero 500, después 200 | El usuario puede reintentar y recuperar el listado sin recargar. |

El escenario `500-una-vez` utiliza un indicador en memoria: una vez consumido el primer fallo en esa ejecución, las siguientes solicitudes del escenario responden con éxito.

Los errores GraphQL se manejan por separado: si el identificador del destino no es válido, la aplicación ofrece **Elegir otro destino**; ante otros fallos, ofrece **Reintentar consulta**.

## 9. Pruebas automatizadas y resultados

### 9.1. Jest, React Testing Library y MSW

Se ejecutaron **36 pruebas aprobadas en 12 suites** mediante `npm.cmd run test:coverage`. Los tests se mantienen junto al código correspondiente. MSW intercepta las solicitudes REST y GraphQL durante los tests con el mismo conjunto de handlers utilizado por la aplicación, evitando depender de servicios externos.

| Archivo de pruebas | Escenarios verificados |
| --- | --- |
| `src/App.test.jsx` | Navegación real por `HashRouter`, menú activo, ruta desconocida y recuperación al inicio. |
| `src/pages/Inicio.test.jsx` | Contenido de inicio y enlace a los destinos. |
| `src/pages/Destinos.test.jsx` | Catálogo, carga, errores, resultados vacíos y reintento. |
| `src/pages/OpcionesViaje.test.jsx` | Vuelos y hoteles, carga, disponibilidad, resultados vacíos y error de selección. |
| `src/pages/NoEncontrado.test.jsx` | Mensaje 404 y enlaces para continuar navegando. |
| `src/components/molecules/TarjetaDestino.test.jsx` | Información y navegación de tarjetas de destino. |
| `src/components/molecules/TarjetaVuelo.test.jsx` | Información de vuelos, precios, cupos y estados agotados. |
| `src/components/molecules/TarjetaHotel.test.jsx` | Tarifas, fechas, disponibilidad y estados agotados. |
| `src/hooks/useDestinos.test.js` | Solicitud exitosa, manejo del error y reintento. |
| `src/graphql/consultas.test.js` | Consulta GraphQL por identificador y manejo de destino inválido. |
| `src/services/apolloClient.test.js` | Caché, consulta GraphQL de vuelos/hoteles y rechazo de destino inexistente. |
| `src/services/destinosService.test.js` | Respuesta correcta, HTTP 403/404/500, JSON inválido, estructura incorrecta y fallo de conexión. |

#### Cobertura obtenida

| Métrica | Resultado medido | Mínimo de las instrucciones | Referencia CL de la pauta |
| --- | ---: | ---: | ---: |
| Sentencias (Stmts) | **93,00%** | 60% | 90% |
| Funciones (Funcs) | **96,77%** | 60% | 90% |
| Líneas (Lines) | **95,78%** | 60% | 90% |
| Ramas (Branch) | **87,20%** | No exigido | No especificado |

Los indicadores **Stmts, Funcs y Lines** superan el 90% descrito en el nivel Completamente Logrado. `jest.config.cjs` establece un umbral global mínimo de 90% para esas tres métricas: la comprobación falla automáticamente si alguna baja de ese valor. El informe se genera en `coverage/lcov-report/index.html`. Jest mide los archivos funcionales mediante `collectCoverageFrom`, excluyendo tests, archivos de arranque, configuración y mocks; no se excluyen los componentes, páginas ni servicios de la aplicación para alterar artificialmente la medición.

Los módulos `App.jsx`, `NoEncontrado.jsx` y `apolloClient.js`, identificados por el docente en Semana 6 como áreas sin pruebas, alcanzaron **100%** de cobertura. `destinosService.js` mejoró a **90,32% de sentencias y 93,33% de líneas** mediante pruebas adicionales de errores.

**Evidencia:** [Reporte de cobertura de Jest (36 pruebas, 12 suites)](evidencias/cobertura-jest.png).

### 9.2. Cypress: pruebas End-to-End

Se implementó una especificación en `cypress/e2e/horizonte-viajes.cy.js` con **cuatro pruebas E2E aprobadas**. Cypress ejecuta el navegador Chrome frente a la aplicación Vite en funcionamiento; MSW intercepta REST y GraphQL dentro de la aplicación para suministrar datos controlados.

| N.º | Recorrido automatizado | Validaciones principales |
| --- | --- | --- |
| 1 | Inicio → Explorar destinos | Navegación a `#/destinos`, título correcto y **seis** tarjetas de destino. |
| 2 | Inicio → San Pedro de Atacama → Vuelos y hoteles | Ruta por identificador, dos vuelos (LATAM y JetSMART) y dos hoteles (Hotel Desierto Estelar y Refugio Valle de la Luna). |
| 3 | Inicio → Buenos Aires → Consultar disponibilidad → Regresar | Vuelo agotado, hotel sin disponibilidad y retorno al listado de seis destinos. |
| 4 | Acceso al catálogo con error HTTP 500 temporal → Reintentar consulta | Mensaje accesible de error, reintento, recuperación de seis destinos y desaparición de la alerta. |

**Ejecución final en Chrome 158 (headless):** 4 pruebas aprobadas, 0 fallidas, 0 omitidas; salida `All specs passed!`. La misma especificación también se ejecutó correctamente contra la compilación de producción de Vite.

**Evidencia:** [Resultado de Cypress E2E en Chrome](evidencias/cypress-e2e-chrome.png).

### 9.3. Calidad de código y compilación

| Verificación | Resultado |
| --- | --- |
| `npm.cmd run test:coverage` | **36/36 tests aprobados**; cobertura superior al 90% en las tres métricas solicitadas. |
| `npm.cmd run test:e2e` | **4/4 pruebas E2E aprobadas en desarrollo.** |
| `npm.cmd run test:e2e -- --config "baseUrl=http://localhost:4173/pruebas-e2e-Frank-Cordoba-PFY2202/"` | **4/4 pruebas E2E aprobadas sobre la compilación de producción.** |
| `npm.cmd run lint` | **0 errores y 0 advertencias.** Los globals de Cypress se declaran en la configuración de ESLint, sin desactivar `no-undef`. |
| `npm.cmd run build` | **Compilación exitosa** con Vite. |

El build puede mostrar una advertencia no bloqueante por un chunk de MSW de más de 500 kB. Se preserva la configuración funcional ya probada, sin forzar una división de paquetes que afecte el arranque de Apollo/MSW.

### 9.4. Evidencias de pruebas de Semana 7

| Evidencia | Propósito |
| --- | --- |
| [Cobertura Jest](evidencias/cobertura-jest.png) | Reporte de 36 pruebas aprobadas en 12 suites y porcentajes de cobertura. |
| [Cypress E2E en Chrome](evidencias/cypress-e2e-chrome.png) | Ejecución automatizada de cuatro flujos E2E aprobados. |

**Horizonte Viajes · Desarrollo Frontend II · PFY2202 · Semana 7**
