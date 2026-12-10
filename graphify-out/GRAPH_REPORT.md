# Graph Report - EventsHub  (2026-12-10)

## Corpus Check
- 132 files · ~120,910 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 10, .scss 2, .nswag 1)

## Summary
- 1094 nodes · 1882 edges · 83 communities (57 shown, 26 thin omitted)
- Extraction: 88% EXTRACTED · 12% INFERRED · 0% AMBIGUOUS · INFERRED: 230 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3f21c394`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Event
- Task
- EventsHub Architecture Document
- EventsControllerTests
- EventsHub.Api.UnitTests.csproj
- EventsHub.IntegrationTests README
- WeatherForecast
- The Dependency Rule
- compilerOptions
- ADDED Requirements
- devDependencies
- Event
- compilerOptions
- EventsHub/package.json
- Software Testing Fundamentals Guide
- CQRS (Greg Young)
- https
- EventsHub.OpenApi
- @mui/material
- dependencies
- AppDbContext
- Requirements
- EventsHub.Persistence
- scripts
- Requirement: Per-member overrides
- Projections and Read Model Rebuilding
- IMapper
- tsconfig.json
- Result Pattern vs Exceptions
- Part 1: .NET + npm in the same repo (e.g. EventsHub)
- .SeedAsync
- HandlerTestBase
- index.d.ts
- Configuration and the Options Pattern
- Events Bruno folder
- WeatherForecast Bruno folder
- Decisions
- MapperTests
- Part 3: npm only, `package.json` in the repo root (Husky v9)
- TypeMap
- openspec-explore/SKILL.md
- Layered by Project, Not by Behavior
- Handler
- explore.md
- Graphify (graphifyy knowledge graph tool)
- 20260907164228_InitialCreate.Designer.cs
- OpenAPI Manual Setup Guide (OpenApi 1.md)
- Part 4: npm only, `package.json` in a subfolder (Husky v9)
- EventsHub Web README
- CLAUDE.md (project guidance)
- Part 2: .NET only (Husky.Net)
- Guía de implementación con contenedores (Docker + PostgreSQL + Testcontainers)
- husky-setup.md
- task-runner.json
- lint-staged
- web/package.json
- 5. Parte D — Orquestación con Docker Compose
- 2. Parte A — Cambiar de SQLite a PostgreSQL
- 9. Parte F (OPCIONAL) — HTTPS con proxy inverso (Caddy + mkcert)
- eslint.config.js
- Handler
- DateTime
- vite.config.ts
- 3. Parte B — Contenedor del back-end (API)
- 4. Parte C — Contenedor del front-end (SPA)
- 7. Aspectos transversales
- allowScripts
- overrides

## God Nodes (most connected - your core abstractions)
1. `MapperTests` - 49 edges
2. `Mapper` - 35 edges
3. `Profile` - 30 edges
4. `Event` - 30 edges
5. `TypeMap` - 24 edges
6. `AppDbContext` - 22 edges
7. `EventsHub Architecture Document` - 21 edges
8. `EventsRpcClient` - 20 edges
9. `EventsControllerTests` - 20 edges
10. `WeatherForecastRpcClient` - 19 edges

## Surprising Connections (you probably didn't know these)
- `1. A public `Mapper` built from profiles replaces `MapperRegistry`` --references--> `Mapper`  [INFERRED]
  openspec/changes/mapper-overrides-nested-collections/design.md → src/EventsHub.Application/Core/Mapping/Mapper.cs
- `Context` --references--> `Mapper`  [INFERRED]
  openspec/changes/mapper-overrides-nested-collections/design.md → src/EventsHub.Application/Core/Mapping/Mapper.cs
- `Context` --references--> `Handler`  [INFERRED]
  openspec/changes/archive/2026-10-14-replace-automapper-custom-mapper/design.md → src/EventsHub.Application/Events/Commands/EditEvent.cs
- `Paso A.1 — Reemplazar el paquete del provider` --references--> `HandlerTestBase`  [INFERRED]
  Docs/guides/ContainersImplementationGuide.md → tests/EventsHub.Application.UnitTests/Events/HandlerTestBase.cs
- `1. Mapper core` --references--> `EventsController`  [INFERRED]
  openspec/changes/archive/2026-10-14-replace-automapper-custom-mapper/tasks.md → src/EventsHub.Api/Controllers/EventsController.cs

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Events CRUD integration requests against /Events** — tests_eventshub_integrationtests_events_events___list___200, tests_eventshub_integrationtests_events_events___get___200, tests_eventshub_integrationtests_events_events___get___404, tests_eventshub_integrationtests_events_events___create__200, tests_eventshub_integrationtests_events_events___edit___204, tests_eventshub_integrationtests_events_events___delete__200 [EXTRACTED 1.00]
- **EventsHub Key Architectural Decisions** — docs_architecture_layered_by_project, docs_architecture_sqlite_file_database, docs_architecture_separate_documentation_host, docs_architecture_url_based_versioning, docs_architecture_real_database_in_unit_tests [EXTRACTED 1.00]
- **OpenAPI Document and C# Client Generation Flow** — docs_guides_openapi_1_openapi_host_program, docs_guides_openapi_1_nswag_config, docs_guides_openapi_1_nswag_local_tool, docs_guides_openapi_1_generation_pipeline, src_eventshub_openapi_readme_generated_rpc_clients [EXTRACTED 1.00]
- **Mutation requests reusing Get-404 test script** — tests_eventshub_integrationtests_events_events___create__200, tests_eventshub_integrationtests_events_events___edit___204, tests_eventshub_integrationtests_events_events___delete__200, tests_eventshub_integrationtests_events_events___get___404 [INFERRED 0.85]
- **CQRS Distributed Reliability Patterns** — docs_fundamentals_cqrsfundamentals_eventual_consistency, docs_fundamentals_cqrsfundamentals_outbox_pattern, docs_fundamentals_cqrsfundamentals_sagas, docs_fundamentals_cqrsfundamentals_idempotency_concurrency, docs_fundamentals_cqrsfundamentals_projections [INFERRED 0.85]

## Communities (83 total, 26 thin omitted)

### Community 0 - "Event"
Cohesion: 0.13
Nodes (15): Handler, Query, Id, Event, Category, City, Date, Description (+7 more)

### Community 1 - "Task"
Cohesion: 0.06
Nodes (22): EventsHub.OpenApi.Client, Handler, ApiException, ApiException, Result, Headers, Response, StatusCode (+14 more)

### Community 2 - "EventsHub Architecture Document"
Cohesion: 0.29
Nodes (12): EventsHub Architecture Document, API Startup (migrate + seed + CORS), Brittle Bruno Test with Fixed Event Id, Request Flow: Loading the Event List, EventsHub Root README, EventsHub.Api README, CORS Origins localhost:3000, EventsHub.Application README (+4 more)

### Community 3 - "EventsControllerTests"
Cohesion: 0.11
Nodes (4): Notas finales de la Parte E, EventsController, EventsControllerTests, Db

### Community 4 - "EventsHub.Api.UnitTests.csproj"
Cohesion: 0.06
Nodes (32): MediatR (14.2.0), Microsoft.AspNetCore.Mvc.NewtonsoftJson (10.0.11), Microsoft.AspNetCore.OpenApi (10.0.11), Microsoft.EntityFrameworkCore.Design (10.0.11), Microsoft.EntityFrameworkCore.Sqlite (10.0.11), Moq (4.20.72), Newtonsoft.Json (13.0.4), NSwag.AspNetCore (14.7.1) (+24 more)

### Community 5 - "EventsHub.IntegrationTests README"
Cohesion: 0.26
Nodes (11): baseUrl (local environment), Events - Create- 200 (Bruno request), Events - Delete- 200 (Bruno request), Events - Edit - 204 (Bruno request), Events - Get - 200 (Bruno request), Events - Get - 404 (Bruno request), Events - List - 200 (Bruno request), EventsHub.IntegrationTests OpenCollection (+3 more)

### Community 6 - "WeatherForecast"
Cohesion: 0.25
Nodes (6): EventsHub.Api, WeatherForecast, Date, Summary, TemperatureC, TemperatureF

### Community 7 - "The Dependency Rule"
Cohesion: 0.10
Nodes (21): Clean Architecture Fundamentals Guide, Architecture Tests (NetArchTest/ArchUnitNET), Clean Architecture (Robert C. Martin), Dependency Injection and Composition Root, Hexagonal Architecture (Ports & Adapters), IEventRepository (example abstraction), Onion Architecture, Repository and Unit of Work (+13 more)

### Community 8 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowArbitraryExtensions, allowImportingTsExtensions, erasableSyntaxOnly, jsx, lib, module, moduleDetection (+11 more)

### Community 9 - "ADDED Requirements"
Cohesion: 0.10
Nodes (19): ADDED Requirements, Purpose, Requirement: Incompatible members fail at startup, Requirement: Mapping is defined by profiles, Requirement: Mapping onto an existing instance, Requirement: Mapping to a new instance, Requirement: Null handling, Requirement: Profiles are discovered from assemblies (+11 more)

### Community 10 - "devDependencies"
Cohesion: 0.10
Nodes (21): devDependencies, @babel/core, babel-plugin-react-compiler, eslint, eslint-config-prettier, @eslint/js, eslint-plugin-react-hooks, eslint-plugin-react-refresh (+13 more)

### Community 11 - "Event"
Cohesion: 0.12
Nodes (16): Event, Category, City, Date, Description, Id, IsCancelled, Latitude (+8 more)

### Community 12 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 13 - "EventsHub/package.json"
Cohesion: 0.11
Nodes (18): @babel/core, babel-plugin-react-compiler, @emotion/react, @emotion/styled, lint-staged, prettier, react-calendar, sass-embedded (+10 more)

### Community 14 - "Software Testing Fundamentals Guide"
Cohesion: 0.18
Nodes (13): Test Naming Method_WhenCondition_ExpectedResult, Shared AppDbContext Test State, Integration Testing with WebApplicationFactory, Testing with DbContext (InMemory vs SQLite vs real DB), Software Testing Fundamentals Guide, Arrange-Act-Assert Pattern, FIRST Principles for Good Tests, MethodUnderTest_Scenario_ExpectedResult Naming (+5 more)

### Community 15 - "CQRS (Greg Young)"
Cohesion: 0.17
Nodes (11): CQRS: Commands vs Queries (Clean Arch topic), Validation with FluentValidation, MediatR and Pipeline Behaviors, Feature-based Folders (Vertical Slices), CQRS Fundamentals Guide, Commands, Queries, and Events, CQRS (Greg Young), CQRS in Web APIs (HTTP verb mapping) (+3 more)

### Community 16 - "https"
Cohesion: 0.20
Nodes (9): ASPNETCORE_ENVIRONMENT, applicationUrl, commandName, dotnetRunMessages, environmentVariables, launchBrowser, profiles, https (+1 more)

### Community 17 - "EventsHub.OpenApi"
Cohesion: 0.22
Nodes (8): ASPNETCORE_ENVIRONMENT, applicationUrl, commandName, environmentVariables, launchBrowser, profiles, EventsHub.OpenApi, $schema

### Community 18 - "@mui/material"
Cohesion: 0.06
Nodes (39): date-fns, @fontsource/roboto, mobx, mobx-react-lite, @mui/icons-material, @mui/material, react, react-dom (+31 more)

### Community 19 - "dependencies"
Cohesion: 0.12
Nodes (17): dependencies, axios, date-fns, @emotion/react, @emotion/styled, @fontsource/roboto, mobx, mobx-react-lite (+9 more)

### Community 20 - "AppDbContext"
Cohesion: 0.15
Nodes (11): 8. Checklist de entrega, Paso E.2 — `GlobalTestSetup` de Api.UnitTests (cambio mínimo), Tabla resumen de archivos, AppDbContext, Events, GlobalTestSetup, AppDbContext, EventsHub.Api.UnitTests (+3 more)

### Community 21 - "Requirements"
Cohesion: 0.10
Nodes (19): object-mapping Specification, Purpose, Requirement: Incompatible members fail at startup, Requirement: Mapping is defined by profiles, Requirement: Mapping onto an existing instance, Requirement: Mapping to a new instance, Requirement: Null handling, Requirement: Profiles are discovered from assemblies (+11 more)

### Community 22 - "EventsHub.Persistence"
Cohesion: 0.07
Nodes (17): EventsHub.Domain, EventsHub.Application.Core.Mapping, EventsHub.Application.UnitTests.Events, EventsHub.Application.Events.Queries, EventsHub.Api.UnitTests.Controllers, EventsHub.Api.Controllers, EventsHub.Application.Events.Commands, EventsHub.Persistence (+9 more)

### Community 23 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, preview

### Community 24 - "Requirement: Per-member overrides"
Cohesion: 0.11
Nodes (17): ADDED Requirements, MODIFIED Requirements, Requirement: Destination construction is validated at startup, Requirement: Incompatible members fail at startup, Requirement: Nested and collection members, Requirement: Per-member overrides, Scenario: Collection of mapped elements, Scenario: Collection that cannot be built (+9 more)

### Community 25 - "Projections and Read Model Rebuilding"
Cohesion: 0.67
Nodes (3): Event Sourcing, Eventual Consistency, Projections and Read Model Rebuilding

### Community 26 - "IMapper"
Cohesion: 0.06
Nodes (34): 1. Live in `EventsHub.Application/Core`, no new project, 2. Public surface mirrors AutoMapper's subset in use, 3. Convention is member-name equality, resolved once at startup, 4. Immutable registry shared as a singleton, 5. Errors, 6. Extension point for future profiles, Context, Decisions (+26 more)

### Community 29 - "Part 1: .NET + npm in the same repo (e.g. EventsHub)"
Cohesion: 0.13
Nodes (15): Optional: add Prettier (code formatting), Part 1: .NET + npm in the same repo (e.g. EventsHub), Skipping hooks (use sparingly), Step 10: Commit the Husky files, Step 11: Setup for a new teammate or CI, Step 1: Check prerequisites, Step 2: Install Husky.Net as a local tool, Step 3: Install the Git hooks (+7 more)

### Community 30 - ".SeedAsync"
Cohesion: 0.19
Nodes (8): Paso E.6 — Qué podría comportarse distinto en PostgreSQL, Command, Event, Command, Event, Handler, CreateEventTests, EditEventTests

### Community 31 - "HandlerTestBase"
Cohesion: 0.13
Nodes (12): 6. Parte E — Pruebas con Testcontainers, Paso E.1 — Paquetes (dos proyectos), Paso E.3 — `PostgresFixture` de Application.UnitTests, Paso E.4 — `HandlerTestBase` sobre PostgreSQL, Paso E.5 — Compilar toda la solución, Paso E.7 — Ejecutar, Por qué cada proyecto levanta su propio contenedor, Por qué `PostgresFixture` vive en el namespace `...UnitTests.Events` (+4 more)

### Community 36 - "Decisions"
Cohesion: 0.14
Nodes (13): 1. A public `Mapper` built from profiles replaces `MapperRegistry`, 2. Maps are compiled once into delegates, 3. A mismatched member is an error unless something converts it, 4. Nested members are replaced, not merged, 5. Collections target `List<T>`, 6. Namespace follows the folder, 7. Profiles are discovered with a public parameterless constructor, Context (+5 more)

### Community 37 - "MapperTests"
Cohesion: 0.06
Nodes (53): 3. Remove AutoMapper and document, Mapper, Profile, Maps, Address, City, AddressCopy, City (+45 more)

### Community 38 - "Part 3: npm only, `package.json` in the repo root (Husky v9)"
Cohesion: 0.13
Nodes (15): Optional: add Prettier (code formatting), Part 3: npm only, `package.json` in the repo root (Husky v9), Skipping hooks (use sparingly), Step 10: Commit the Husky files, Step 11: Setup for a new teammate or CI, Step 1: Check prerequisites, Step 2: Make sure `package.json` and `.gitignore` exist, Step 3: Install Husky (+7 more)

### Community 39 - "TypeMap"
Cohesion: 0.09
Nodes (15): 1. Mapper core, 2. Documentation and end-to-end, Workflow follow-up, IMappingExpression, IMemberOptions, MemberOptions, IsConfigured, Source (+7 more)

### Community 40 - "openspec-explore/SKILL.md"
Cohesion: 0.17
Nodes (11): Check for context, Ending Discovery, Guardrails, Handling Different Entry Points, OpenSpec Awareness, Planning a Change, The Stance, What You Don't Have To Do (+3 more)

### Community 41 - "Layered by Project, Not by Behavior"
Cohesion: 0.18
Nodes (8): Activity vs Event Model Divergence (lat/long types), Anemic Domain / Leaky Abstractions / Over-Engineering, API Contracts and OpenAPI, Mapping and DTO Boundaries (AutoMapper/Mapster/manual), Rich Domain Model / Aggregates, Events API Endpoints (/api/v1/events, /{id}, weatherforecast), Intended Application Layer Contents (use cases, DTOs, validation, interfaces), Event Entity Schema (string GUID Id, required members)

### Community 42 - "Handler"
Cohesion: 0.21
Nodes (8): Por qué una base de datos NUEVA por prueba (handlers), Handler, Query, GetEventListTests, OrderCopy, Number, Ship, Stops

### Community 43 - "explore.md"
Cohesion: 0.18
Nodes (10): Check for context, Ending Discovery, Guardrails, OpenSpec Awareness, Planning a Change, The Stance, What You Don't Have To Do, What You Might Do (+2 more)

### Community 44 - "Graphify (graphifyy knowledge graph tool)"
Cohesion: 0.22
Nodes (7): .claude/CLAUDE.md (graphify skill pointer), architecture-docs Skill, Install Graphify + OpenSpec Guide, Graphify (graphifyy knowledge graph tool), Graphify Git Hooks (post-commit/post-checkout rebuild), .graphifyignore Excluded Paths, OpenSpec (spec-driven development workflow)

### Community 46 - "OpenAPI Manual Setup Guide (OpenApi 1.md)"
Cohesion: 0.23
Nodes (13): Generated Client Lands in src/src (nswag relative path), Current State and Known Inconsistencies, OpenAPI and Client Generation Pipeline, OpenAPI Host Does Not Register AppDbContext, OpenAPI Manual Setup Guide (OpenApi 1.md), Generation Pipeline (run host -> fetch JSON -> nswag run), EventsHub.nswag Codegen Config, NSwag Local Dotnet Tool (nswag.consolecore 14.7.1) (+5 more)

### Community 47 - "Part 4: npm only, `package.json` in a subfolder (Husky v9)"
Cohesion: 0.14
Nodes (14): Optional: add Prettier (code formatting), Part 4: npm only, `package.json` in a subfolder (Husky v9), Skipping hooks (use sparingly), Step 10: Setup for a new teammate or CI, Step 1: Check prerequisites, Step 2: Install Husky, Step 3: Point the `prepare` script at the subfolder, Step 4: Install the hooks (+6 more)

### Community 48 - "EventsHub Web README"
Cohesion: 0.29
Nodes (4): ASP.NET Core dev certificate trust, index.html (Events Hub), EventsHub Web README, vite-plugin-mkcert HTTPS

### Community 49 - "CLAUDE.md (project guidance)"
Cohesion: 0.29
Nodes (6): CLAUDE.md (project guidance), Commit Convention feat(<branch>) - <description>, Git in Practice Guide, Branch Naming Prefixes (feature/fix/hotfix/chore), Merge, Cherry-pick and Squash, Pull Requests (gh CLI)

### Community 50 - "Part 2: .NET only (Husky.Net)"
Cohesion: 0.14
Nodes (14): Part 2: .NET only (Husky.Net), Skipping hooks (use sparingly), Step 10: Commit the Husky files, Step 11: Setup for a new teammate or CI, Step 1: Check prerequisites, Step 2: Create a local tool manifest, Step 3: Install Husky as a local tool, Step 4: Install the Git hooks (+6 more)

### Community 51 - "Guía de implementación con contenedores (Docker + PostgreSQL + Testcontainers)"
Cohesion: 0.20
Nodes (9): 0. Decisiones de diseño, 1. Prerrequisitos, Arquitectura resultante (Partes A–E), Convenciones de terminal, Cómo leer esta guía, Formato de cada paso, Guía de implementación con contenedores (Docker + PostgreSQL + Testcontainers), Leyenda de iconos (+1 more)

### Community 52 - "husky-setup.md"
Cohesion: 0.50
Nodes (3): How to use this guide, Installing Husky in a Project: .NET and npm, Where to run the commands (read this once)

### Community 64 - "lint-staged"
Cohesion: 0.67
Nodes (3): lint-staged, *.{json,md,css}, *.{ts,tsx}

### Community 65 - "web/package.json"
Cohesion: 0.50
Nodes (3): dependencies, axios, axios

### Community 71 - "5. Parte D — Orquestación con Docker Compose"
Cohesion: 0.20
Nodes (7): 5. Parte D — Orquestación con Docker Compose, Comandos útiles, Paso D.1 — Variables de entorno, Paso D.2 — `docker-compose.yml`, Paso D.3 — Levantar todo, Paso D.4 — Verificación (demostración), Paso F.4 — Overlay de Compose para HTTPS

### Community 72 - "2. Parte A — Cambiar de SQLite a PostgreSQL"
Cohesion: 0.25
Nodes (8): 2. Parte A — Cambiar de SQLite a PostgreSQL, Paso A.1 — Reemplazar el paquete del provider, Paso A.2 — Cadena de conexión (DOS archivos), Paso A.3 — `Program.cs`, Paso A.4 — Fechas en UTC en el seed (cambio obligatorio con Npgsql), Paso A.5 — Forzar `Kind=Utc` en `Event.Date` (fix robusto), Paso A.6 — Regenerar la migración, Paso A.7 — Probar la API contra un Postgres en contenedor (antes de dockerizar la API)

### Community 73 - "9. Parte F (OPCIONAL) — HTTPS con proxy inverso (Caddy + mkcert)"
Cohesion: 0.25
Nodes (8): 9. Parte F (OPCIONAL) — HTTPS con proxy inverso (Caddy + mkcert), Paso F.1 — Instalar mkcert y generar el certificado, Paso F.2 — Ignorar `certs/` en git, Paso F.3 — Configuración del proxy (Caddy), Paso F.5 — Qué NO cambia en la SPA ni en el CORS, Paso F.6 — `Program.cs`: encabezados reenviados (X-Forwarded-*), Paso F.7 — Verificación y vuelta al modo HTTP, Variante opcional: nginx como proxy

### Community 74 - "eslint.config.js"
Cohesion: 0.25
Nodes (7): eslint, eslint-config-prettier, @eslint/js, eslint-plugin-react-hooks, eslint-plugin-react-refresh, globals, typescript-eslint

### Community 75 - "Handler"
Cohesion: 0.38
Nodes (4): Command, Id, Handler, DeleteEventTests

### Community 77 - "vite.config.ts"
Cohesion: 0.40
Nodes (4): @rolldown/plugin-babel, vite, vite-plugin-mkcert, @vitejs/plugin-react

### Community 78 - "3. Parte B — Contenedor del back-end (API)"
Cohesion: 0.50
Nodes (4): 3. Parte B — Contenedor del back-end (API), Paso B.1 — `.dockerignore` (raíz del repo), Paso B.2 — Dockerfile de la API, Paso B.3 — Construir y probar la imagen de la API

### Community 79 - "4. Parte C — Contenedor del front-end (SPA)"
Cohesion: 0.50
Nodes (4): 4. Parte C — Contenedor del front-end (SPA), Paso C.1 — `web/.dockerignore`, Paso C.2 — `web/nginx.conf`, Paso C.3 — `web/Dockerfile`

### Community 80 - "7. Aspectos transversales"
Cohesion: 0.50
Nodes (4): 7.1 Seguridad básica, 7.2 Problemas frecuentes, 7.3 Qué NO cubre esta guía (posibles extensiones), 7. Aspectos transversales

## Ambiguous Edges - Review These
- `Events - Create- 200 (Bruno request)` → `Events - Get - 404 (Bruno request)`  [AMBIGUOUS]
  tests/EventsHub.IntegrationTests/Events/Events - Create- 200.yml · relation: semantically_similar_to

## Knowledge Gaps
- **162 isolated node(s):** `Mediator`, `net10.0`, `Microsoft.AspNetCore.OpenApi (10.0.11)`, `Microsoft.EntityFrameworkCore.Design (10.0.11)`, `Microsoft.NET.Sdk.Web` (+157 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 517 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **26 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `AppDbContext` connect `AppDbContext` to `Event`, `Task`, `EventsControllerTests`, `2. Parte A — Cambiar de SQLite a PostgreSQL`, `Handler`, `Handler`, `EventsHub.Persistence`, `.SeedAsync`, `HandlerTestBase`?**
  _High betweenness centrality (0.095) - this node is a cross-community bridge._
- **Are the 28 inferred relationships involving `Mapper` (e.g. with `1. Mapper core` and `3. Remove AutoMapper and document`) actually correct?**
  _`Mapper` has 28 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Mediator`, `net10.0`, `Microsoft.AspNetCore.OpenApi (10.0.11)` to the rest of the system?**
  _162 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Event` be split into smaller, more focused modules?**
  _Cohesion score 0.12631578947368421 - nodes in this community are weakly interconnected._
- **Why does `EventsHub.Api.UnitTests` connect `AppDbContext` to `EventsHub Architecture Document`?**
  _High betweenness centrality (0.083) - this node is a cross-community bridge._
- **Are the 9 inferred relationships involving `Profile` (e.g. with `2. Public surface mirrors AutoMapper's subset in use` and `4. Immutable registry shared as a singleton`) actually correct?**
  _`Profile` has 9 INFERRED edges - model-reasoned connections that need verification._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Events - Create- 200 (Bruno request)` and `Events - Get - 404 (Bruno request)`?**
  _Edge tagged AMBIGUOUS (relation: semantically_similar_to) - confidence is low._