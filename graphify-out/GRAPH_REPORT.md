# Graph Report - EventsHub  (2026-12-10)

## Corpus Check
- 109 files · ~107,554 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 10, .nswag 1, .css 1)

## Summary
- 926 nodes · 1498 edges · 68 communities (46 shown, 22 thin omitted)
- Extraction: 89% EXTRACTED · 11% INFERRED · 0% AMBIGUOUS · INFERRED: 160 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `57dc08c1`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Event
- Task
- EventsHub Architecture Document
- EventsHub.Application.Core.Mapping
- EventsHub.UnitTests.csproj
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
- App.tsx
- dependencies
- Requirements
- EventsHub.Domain
- scripts
- Requirement: Per-member overrides
- Projections and Read Model Rebuilding
- IMapper
- tsconfig.json
- Result Pattern vs Exceptions
- Part 1: .NET + npm in the same repo (e.g. EventsHub)
- EventsControllerTests.cs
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
- ActivityDashboard.tsx
- explore.md
- CLAUDE.md (project guidance)
- 20260907164228_InitialCreate.Designer.cs
- OpenAPI Manual Setup Guide (OpenApi 1.md)
- Part 4: npm only, `package.json` in a subfolder (Husky v9)
- EventsHub Web README
- EventsHub Root README
- Part 2: .NET only (Husky.Net)
- husky-setup.md
- task-runner.json
- lint-staged
- axios

## God Nodes (most connected - your core abstractions)
1. `MapperTests` - 49 edges
2. `Mapper` - 33 edges
3. `Profile` - 30 edges
4. `Event` - 26 edges
5. `TypeMap` - 24 edges
6. `EventsHub Architecture Document` - 21 edges
7. `EventsRpcClient` - 20 edges
8. `WeatherForecastRpcClient` - 19 edges
9. `compilerOptions` - 18 edges
10. `compilerOptions` - 15 edges

## Surprising Connections (you probably didn't know these)
- `1. A public `Mapper` built from profiles replaces `MapperRegistry`` --references--> `Mapper`  [INFERRED]
  openspec/changes/mapper-overrides-nested-collections/design.md → src/EventsHub.Application/Core/Mapping/Mapper.cs
- `Context` --references--> `Mapper`  [INFERRED]
  openspec/changes/mapper-overrides-nested-collections/design.md → src/EventsHub.Application/Core/Mapping/Mapper.cs
- `1. Live in `EventsHub.Application/Core`, no new project` --references--> `MappingProfiles`  [INFERRED]
  openspec/changes/archive/2026-10-14-replace-automapper-custom-mapper/design.md → src/EventsHub.Application/Core/Mapping/MappingProfiles.cs
- `1. Mapper core` --references--> `MappingProfiles`  [INFERRED]
  openspec/changes/mapper-overrides-nested-collections/tasks.md → src/EventsHub.Application/Core/Mapping/MappingProfiles.cs
- `Risks / Trade-offs` --references--> `EditEvent`  [INFERRED]
  openspec/changes/archive/2026-10-14-replace-automapper-custom-mapper/design.md → src/EventsHub.Application/Events/Commands/EditEvent.cs

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Events CRUD integration requests against /Events** — tests_eventshub_integrationtests_events_events___list___200, tests_eventshub_integrationtests_events_events___get___200, tests_eventshub_integrationtests_events_events___get___404, tests_eventshub_integrationtests_events_events___create__200, tests_eventshub_integrationtests_events_events___edit___204, tests_eventshub_integrationtests_events_events___delete__200 [EXTRACTED 1.00]
- **EventsHub Key Architectural Decisions** — docs_architecture_layered_by_project, docs_architecture_sqlite_file_database, docs_architecture_separate_documentation_host, docs_architecture_url_based_versioning, docs_architecture_real_database_in_unit_tests [EXTRACTED 1.00]
- **OpenAPI Document and C# Client Generation Flow** — docs_guides_openapi_1_openapi_host_program, docs_guides_openapi_1_nswag_config, docs_guides_openapi_1_nswag_local_tool, docs_guides_openapi_1_generation_pipeline, src_eventshub_openapi_readme_generated_rpc_clients [EXTRACTED 1.00]
- **Mutation requests reusing Get-404 test script** — tests_eventshub_integrationtests_events_events___create__200, tests_eventshub_integrationtests_events_events___edit___204, tests_eventshub_integrationtests_events_events___delete__200, tests_eventshub_integrationtests_events_events___get___404 [INFERRED 0.85]
- **CQRS Distributed Reliability Patterns** — docs_fundamentals_cqrsfundamentals_eventual_consistency, docs_fundamentals_cqrsfundamentals_outbox_pattern, docs_fundamentals_cqrsfundamentals_sagas, docs_fundamentals_cqrsfundamentals_idempotency_concurrency, docs_fundamentals_cqrsfundamentals_projections [INFERRED 0.85]

## Communities (68 total, 22 thin omitted)

### Community 0 - "Event"
Cohesion: 0.07
Nodes (28): Command, Event, CreateEvent, Handler, Command, Id, Handler, GetEventQueries (+20 more)

### Community 1 - "Task"
Cohesion: 0.05
Nodes (22): EventsHub.OpenApi.Client, EventsController, ApiException, ApiException, Result, Headers, Response, StatusCode (+14 more)

### Community 2 - "EventsHub Architecture Document"
Cohesion: 0.20
Nodes (14): EventsHub Architecture Document, API Startup (migrate + seed + CORS), Brittle Bruno Test with Fixed Event Id, Activity vs Event Model Divergence (lat/long types), Request Flow: Loading the Event List, EventsHub.Api README, CORS Origins localhost:3000, Events API Endpoints (/api/v1/events, /{id}, weatherforecast) (+6 more)

### Community 3 - "EventsHub.Application.Core.Mapping"
Cohesion: 0.15
Nodes (4): EventsHub.UnitTests.Core, EventsHub.Application.Core.Mapping, EventsHub.UnitTests.Events, MapperServiceCollectionExtensions

### Community 4 - "EventsHub.UnitTests.csproj"
Cohesion: 0.08
Nodes (25): net10.0, coverlet.collector (6.0.4), MediatR (14.2.0), Microsoft.AspNetCore.Mvc.NewtonsoftJson (10.0.11), Microsoft.AspNetCore.OpenApi (10.0.11), Microsoft.EntityFrameworkCore.Design (10.0.11), Microsoft.EntityFrameworkCore.Sqlite (10.0.11), Microsoft.NET.Test.Sdk (17.14.0) (+17 more)

### Community 5 - "EventsHub.IntegrationTests README"
Cohesion: 0.29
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
Cohesion: 0.09
Nodes (26): @babel/core, babel-plugin-react-compiler, @emotion/react, @emotion/styled, eslint, eslint-config-prettier, @eslint/js, eslint-plugin-react-hooks (+18 more)

### Community 14 - "Software Testing Fundamentals Guide"
Cohesion: 0.19
Nodes (12): Test Naming Method_WhenCondition_ExpectedResult, Shared AppDbContext Test State, Integration Testing with WebApplicationFactory, Testing with DbContext (InMemory vs SQLite vs real DB), Software Testing Fundamentals Guide, Arrange-Act-Assert Pattern, FIRST Principles for Good Tests, MethodUnderTest_Scenario_ExpectedResult Naming (+4 more)

### Community 15 - "CQRS (Greg Young)"
Cohesion: 0.17
Nodes (11): CQRS: Commands vs Queries (Clean Arch topic), Validation with FluentValidation, MediatR and Pipeline Behaviors, Feature-based Folders (Vertical Slices), CQRS Fundamentals Guide, Commands, Queries, and Events, CQRS (Greg Young), CQRS in Web APIs (HTTP verb mapping) (+3 more)

### Community 16 - "https"
Cohesion: 0.20
Nodes (9): ASPNETCORE_ENVIRONMENT, applicationUrl, commandName, dotnetRunMessages, environmentVariables, launchBrowser, profiles, https (+1 more)

### Community 17 - "EventsHub.OpenApi"
Cohesion: 0.22
Nodes (8): ASPNETCORE_ENVIRONMENT, applicationUrl, commandName, environmentVariables, launchBrowser, profiles, EventsHub.OpenApi, $schema

### Community 18 - "App.tsx"
Cohesion: 0.25
Nodes (7): @fontsource/roboto, @mui/icons-material, react, react-dom, App(), NavBar(), Props

### Community 19 - "dependencies"
Cohesion: 0.25
Nodes (8): dependencies, @emotion/react, @emotion/styled, @fontsource/roboto, @mui/icons-material, @mui/material, react, react-dom

### Community 21 - "Requirements"
Cohesion: 0.10
Nodes (19): object-mapping Specification, Purpose, Requirement: Incompatible members fail at startup, Requirement: Mapping is defined by profiles, Requirement: Mapping onto an existing instance, Requirement: Mapping to a new instance, Requirement: Null handling, Requirement: Profiles are discovered from assemblies (+11 more)

### Community 22 - "EventsHub.Domain"
Cohesion: 0.16
Nodes (8): EventsHub.Domain, EventsHub.Application.Events.Queries, EventsHub.Application.Events.Commands, EventsHub.UnitTests, EventsHub.Persistence, DeleteEvent, GetEventsList, DbInitializer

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
Cohesion: 0.05
Nodes (38): 1. Live in `EventsHub.Application/Core`, no new project, 2. Public surface mirrors AutoMapper's subset in use, 3. Convention is member-name equality, resolved once at startup, 4. Immutable registry shared as a singleton, 5. Errors, 6. Extension point for future profiles, Context, Decisions (+30 more)

### Community 29 - "Part 1: .NET + npm in the same repo (e.g. EventsHub)"
Cohesion: 0.13
Nodes (15): Optional: add Prettier (code formatting), Part 1: .NET + npm in the same repo (e.g. EventsHub), Skipping hooks (use sparingly), Step 10: Commit the Husky files, Step 11: Setup for a new teammate or CI, Step 1: Check prerequisites, Step 2: Install Husky.Net as a local tool, Step 3: Install the Git hooks (+7 more)

### Community 30 - "EventsControllerTests.cs"
Cohesion: 0.21
Nodes (5): EventsHub.Api.Controllers, EventsHub.UnitTests.Controllers, EventsHubBaseController, Mediator, WeatherForecastController

### Community 36 - "Decisions"
Cohesion: 0.14
Nodes (13): 1. A public `Mapper` built from profiles replaces `MapperRegistry`, 2. Maps are compiled once into delegates, 3. A mismatched member is an error unless something converts it, 4. Nested members are replaced, not merged, 5. Collections target `List<T>`, 6. Namespace follows the folder, 7. Profiles are discovered with a public parameterless constructor, Context (+5 more)

### Community 37 - "MapperTests"
Cohesion: 0.05
Nodes (57): 3. Remove AutoMapper and document, Mapper, Profile, Maps, Address, City, AddressCopy, City (+49 more)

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
Cohesion: 0.29
Nodes (6): Anemic Domain / Leaky Abstractions / Over-Engineering, API Contracts and OpenAPI, Mapping and DTO Boundaries (AutoMapper/Mapster/manual), Rich Domain Model / Aggregates, EventsHub.Application README, Intended Application Layer Contents (use cases, DTOs, validation, interfaces)

### Community 42 - "ActivityDashboard.tsx"
Cohesion: 0.23
Nodes (11): @mui/material, ActivityCard(), Props, ActivityDashboard(), Props, ActivityList(), Props, ActivityDetail() (+3 more)

### Community 43 - "explore.md"
Cohesion: 0.18
Nodes (10): Check for context, Ending Discovery, Guardrails, OpenSpec Awareness, Planning a Change, The Stance, What You Don't Have To Do, What You Might Do (+2 more)

### Community 44 - "CLAUDE.md (project guidance)"
Cohesion: 0.15
Nodes (10): .claude/CLAUDE.md (graphify skill pointer), architecture-docs Skill, CLAUDE.md (project guidance), Commit Convention feat(<branch>) - <description>, Branch Naming Prefixes (feature/fix/hotfix/chore), Install Graphify + OpenSpec Guide, Graphify (graphifyy knowledge graph tool), Graphify Git Hooks (post-commit/post-checkout rebuild) (+2 more)

### Community 45 - "20260907164228_InitialCreate.Designer.cs"
Cohesion: 0.16
Nodes (3): EventsHub.Persistence.Migrations, InitialCreate, AppDbContextModelSnapshot

### Community 46 - "OpenAPI Manual Setup Guide (OpenApi 1.md)"
Cohesion: 0.23
Nodes (13): Generated Client Lands in src/src (nswag relative path), Current State and Known Inconsistencies, OpenAPI and Client Generation Pipeline, OpenAPI Host Does Not Register AppDbContext, OpenAPI Manual Setup Guide (OpenApi 1.md), Generation Pipeline (run host -> fetch JSON -> nswag run), EventsHub.nswag Codegen Config, NSwag Local Dotnet Tool (nswag.consolecore 14.7.1) (+5 more)

### Community 47 - "Part 4: npm only, `package.json` in a subfolder (Husky v9)"
Cohesion: 0.14
Nodes (14): Optional: add Prettier (code formatting), Part 4: npm only, `package.json` in a subfolder (Husky v9), Skipping hooks (use sparingly), Step 10: Setup for a new teammate or CI, Step 1: Check prerequisites, Step 2: Install Husky, Step 3: Point the `prepare` script at the subfolder, Step 4: Install the hooks (+6 more)

### Community 48 - "EventsHub Web README"
Cohesion: 0.29
Nodes (4): ASP.NET Core dev certificate trust, index.html (Events Hub), EventsHub Web README, vite-plugin-mkcert HTTPS

### Community 49 - "EventsHub Root README"
Cohesion: 0.22
Nodes (5): Git in Practice Guide, Merge, Cherry-pick and Squash, Pull Requests (gh CLI), EventsHub Root README, EventsHub.UnitTests README

### Community 50 - "Part 2: .NET only (Husky.Net)"
Cohesion: 0.14
Nodes (14): Part 2: .NET only (Husky.Net), Skipping hooks (use sparingly), Step 10: Commit the Husky files, Step 11: Setup for a new teammate or CI, Step 1: Check prerequisites, Step 2: Create a local tool manifest, Step 3: Install Husky as a local tool, Step 4: Install the Git hooks (+6 more)

### Community 52 - "husky-setup.md"
Cohesion: 0.50
Nodes (3): How to use this guide, Installing Husky in a Project: .NET and npm, Where to run the commands (read this once)

### Community 64 - "lint-staged"
Cohesion: 0.67
Nodes (3): lint-staged, *.{json,md,css}, *.{ts,tsx}

### Community 65 - "axios"
Cohesion: 0.50
Nodes (3): axios, dependencies, axios

## Ambiguous Edges - Review These
- `Events - Create- 200 (Bruno request)` → `Events - Get - 404 (Bruno request)`  [AMBIGUOUS]
  tests/EventsHub.IntegrationTests/Events/Events - Create- 200.yml · relation: semantically_similar_to

## Knowledge Gaps
- **150 isolated node(s):** `net10.0`, `Microsoft.AspNetCore.OpenApi (10.0.11)`, `Microsoft.EntityFrameworkCore.Design (10.0.11)`, `Microsoft.NET.Sdk.Web`, `@emotion/react` (+145 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 443 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **22 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Mapper` connect `MapperTests` to `IMapper`, `EventsHub.Application.Core.Mapping`, `Decisions`, `TypeMap`?**
  _High betweenness centrality (0.032) - this node is a cross-community bridge._
- **Are the 26 inferred relationships involving `Mapper` (e.g. with `1. Mapper core` and `3. Remove AutoMapper and document`) actually correct?**
  _`Mapper` has 26 INFERRED edges - model-reasoned connections that need verification._
- **What connects `net10.0`, `Microsoft.AspNetCore.OpenApi (10.0.11)`, `Microsoft.EntityFrameworkCore.Design (10.0.11)` to the rest of the system?**
  _150 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Event` be split into smaller, more focused modules?**
  _Cohesion score 0.06553911205073996 - nodes in this community are weakly interconnected._
- **Why does `Profile` connect `MapperTests` to `Event`, `Task`, `EventsHub.Application.Core.Mapping`, `TypeMap`, `IMapper`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **Are the 9 inferred relationships involving `Profile` (e.g. with `2. Public surface mirrors AutoMapper's subset in use` and `4. Immutable registry shared as a singleton`) actually correct?**
  _`Profile` has 9 INFERRED edges - model-reasoned connections that need verification._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Events - Create- 200 (Bruno request)` and `Events - Get - 404 (Bruno request)`?**
  _Edge tagged AMBIGUOUS (relation: semantically_similar_to) - confidence is low._