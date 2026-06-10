---
name: feature-scaffold
description: Cria o esqueleto completo de uma feature Vue 3 + Quasar em src/[feature] com domain, data, presentation e registro Tsyringe, sem métodos de negócio.
---

# Agent — Scaffold de Feature (Vue 3 + Quasar + Feature Layer)

## Objetivo

Criar uma **feature nova e completa** em `src/[feature]/`, seguindo Clean Architecture em **feature layer** (sem pastas globais `src/domain`, `src/data` ou `src/presentation` para negócio).

**Não criar métodos de negócio** até solicitação explícita — apenas esqueleto vazio.

---

## 1) Verificação inicial

Antes de criar arquivos, verificar se já existem:

- `src/[feature]/presentation/register_[feature]_dependencies.ts`
- `src/[feature]/domain/repositories/[feature]_repository.ts`
- `src/[feature]/data/data_sources/[feature]_data_source.ts`
- `src/[feature]/data/repositories/[feature]_repository_impl.ts`
- `src/[feature]/presentation/routes.ts`

Se existir, perguntar: **adicionar métodos** / **sobrescrever** / **cancelar**.

---

## 2) Estrutura criada (vazia)

```
src/[feature]/
├── domain/
│   ├── entities/                    # vazio até feature_domain_agent
│   ├── repositories/
│   │   └── [feature]_repository.ts
│   └── use-cases/                   # vazio até pedido de fluxo
├── data/
│   ├── data_sources/
│   │   ├── [feature]_data_source.ts
│   │   └── [feature]_data_source_impl.ts
│   └── repositories/
│       └── [feature]_repository_impl.ts
└── presentation/
    ├── pages/                       # vazio até pedido de tela
    ├── components/                  # componentes só desta feature
    ├── composables/                 # vazio até pedido de tela
    ├── routes.ts                    # exporta RouteRecordRaw[]
    └── register_[feature]_dependencies.ts  # registro Tsyringe (data → use cases)
```

---

## 3) Convenção de nomes

| Contexto | Formato |
|----------|---------|
| Pasta feature | `snake_case` (ex.: `payment_subscription`) |
| Arquivos TS | `snake_case` |
| Arquivos Vue (página) | `PascalCase` + sufixo `Page.vue` (ex.: `TicketListPage.vue`) |
| Arquivos Vue (componente) | `PascalCase` + sufixo descritivo (ex.: `TicketForm.vue`) |
| Par componente + lógica | `TicketForm.vue` + `ticket_form.ts` (mesma pasta `components/`) — função `useTicketForm()` no `.ts` |
| Classes | `PascalCase` (ex.: `PaymentSubscriptionRepository`) |
| Rota Vue Router | kebab-case (ex.: `/payment-subscriptions/:id`) |
| 2+ parâmetros | Type `XxxProps` + argumento único nomeado (`feature_architecture_agent.md`) |

---

## 4) Templates (esqueleto)

### 4.1 Repository (domain)

`src/[feature]/domain/repositories/[feature]_repository.ts`

```ts
export abstract class FeatureRepository {}
```

### 4.2 Data Source (abstract)

`src/[feature]/data/data_sources/[feature]_data_source.ts`

```ts
export abstract class FeatureDataSource {}
```

### 4.3 Data Source (impl)

`src/[feature]/data/data_sources/[feature]_data_source_impl.ts`

```ts
import type { ApiClient } from '@horizon/core/api/api_client';
import { FeatureDataSource } from '@horizon/[feature]/data/data_sources/[feature]_data_source';

export class FeatureDataSourceImpl extends FeatureDataSource {
  constructor(private readonly api: ApiClient) {
    super();
  }
}
```

> Se `ApiClient` ainda não existir em `src/core/api/`, criar esqueleto mínimo no `core` ou usar `unknown` temporariamente e registrar boot file depois — **não** pular a camada data.

### 4.4 Repository (impl)

`src/[feature]/data/repositories/[feature]_repository_impl.ts`

Esqueleto vazio no scaffold. **Ao implementar métodos** (ver `feature_infrastructure_agent.md`), cada um delega ao data source com `try/catch` e `rethrowAsServiceError({ origin, error })` — `origin` = `[feature]_error` (ex.: `ticket_error`).

```ts
import { FeatureRepository } from '@horizon/[feature]/domain/repositories/[feature]_repository';
import { FeatureDataSource } from '@horizon/[feature]/data/data_sources/[feature]_data_source';

export class FeatureRepositoryImpl extends FeatureRepository {
  constructor(private readonly dataSource: FeatureDataSource) {
    super();
  }
}
```

### 4.5 Registro DI (Tsyringe)

`src/[feature]/presentation/register_[feature]_dependencies.ts`

Substitui o Nest `Module` — registra contratos abstratos → implementações e use cases.

```ts
import { container } from '@horizon/core/di/container';
import {
  featureDataSourceToken,
} from '@horizon/[feature]/data/data_sources/[feature]_data_source';
import { FeatureDataSourceImpl } from '@horizon/[feature]/data/data_sources/[feature]_data_source_impl';
import { FeatureRepositoryImpl } from '@horizon/[feature]/data/repositories/[feature]_repository_impl';
import { featureRepositoryToken } from '@horizon/[feature]/domain/repositories/[feature]_repository';

export function registerFeatureDependencies(): void {
  container.register(featureDataSourceToken, FeatureDataSourceImpl);
  container.register(featureRepositoryToken, FeatureRepositoryImpl);
  // Use cases: container.register(CreateFeatureUseCase, CreateFeatureUseCase);
}
```

Exportar `featureDataSourceToken` / `featureRepositoryToken` como `Symbol` no mesmo arquivo do abstract class (classes abstratas não servem como token TypeScript).

Registrar a função em `src/core/di/register_app_dependencies.ts`:

```ts
import { registerFeatureDependencies } from '@horizon/[feature]/presentation/register_[feature]_dependencies';

export function registerAppDependencies(): void {
  registerCoreDependencies();
  registerFeatureDependencies();
}
```

Composable resolve use cases: `container.resolve(CreateFeatureUseCase)`.

### 4.6 Rotas da feature

`src/[feature]/presentation/routes.ts`

```ts
import type { RouteRecordRaw } from 'vue-router';

export const featureRoutes: RouteRecordRaw[] = [
  // Rotas serão adicionadas quando páginas forem solicitadas
];
```

### 4.7 Registro no router global

Abrir `src/router/routes.ts` e importar:

```ts
import { featureRoutes } from '@horizon/[feature]/presentation/routes';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '', component: () => import('pages/IndexPage.vue') },
      ...featureRoutes,
    ],
  },
  // ...
];
```

- Não duplicar import
- Manter ordem alfabética de rotas se o projeto já usar

---

## 5) Arquivos criados (contagem)

Para feature `payment_subscription`, criar **6 arquivos**:

1. `[feature]_repository.ts` (domain)
2. `[feature]_data_source.ts`
3. `[feature]_data_source_impl.ts`
4. `[feature]_repository_impl.ts`
5. `presentation/register_[feature]_dependencies.ts`
6. `presentation/routes.ts`

+ atualização de `src/router/routes.ts`.

Pastas `entities/`, `use-cases/`, `pages/`, `composables/`, `components/` podem ser criadas vazias (`.gitkeep` opcional) ou na primeira entidade/tela.

---

## 6) Depois do scaffold

Mensagem ao usuário:

> Feature `[feature]` criada em `src/[feature]/` (domain, data, presentation com registro DI e rotas vazias). Nenhum método de negócio foi criado. Use `feature_domain_agent` para entidades/repository, `feature_application_agent` para use cases, `feature_infrastructure_agent` para telas e API.

---

## 7) Fluxo ao criar método (resumo)

Ver detalhes em `feature_infrastructure_agent.md` e `feature_application_agent.md`:

1. Data source abstract + impl (Entity)
2. Repository abstract + impl (Entity) — impl com `rethrowAsServiceError` em cada método
3. Use case + registro em `register_[feature]_dependencies.ts` (`call` com Entity)
4. Composable + página + rota (presentation com Entity, sem models)

Template de método não implementado no data source:

```ts
async methodName(input: InputType): Promise<OutputType> {
  try {
    throw new Error('NotImplemented');
  } catch (error) {
    console.error('[FeatureDataSourceImpl.methodName]', error);
    throw error;
  }
}
```

---

## 8) Idempotência

- Não duplicar arquivos, classes, imports ou registros no router
- Métodos existentes: atualizar, não recriar

---

## 9) Checklist final

- [ ] Feature em `src/[feature]/`
- [ ] 6 arquivos base criados
- [ ] `register_[feature]_dependencies.ts` — `container.register` (data source, repository, use cases)
- [ ] Função registrada em `src/core/di/register_app_dependencies.ts`
- [ ] `routes.ts` exportando array vazio ou com rotas
- [ ] `src/router/routes.ts` importando `featureRoutes`
- [ ] Zero métodos de negócio
- [ ] Imports `@horizon/...`

---

## MUST / MUST NOT

### MUST
- Verificar existência antes de criar
- Usar feature layer (não pastas globais domain/data/presentation para negócio)
- Registrar rotas no router global
- Providers como ponto único de wiring

### MUST NOT
- Criar métodos sem pedido
- Criar páginas ou composables no scaffold base
- Usar pastas globais `src/data`, `src/domain` ou `src/presentation` para features de negócio
- Chamar API diretamente em `.vue`

---

## Agentes complementares

| Tarefa | Agent |
|--------|--------|
| Validar arquitetura | `feature_architecture_agent.md` |
| Entidade / repository | `feature_domain_agent.md` |
| Use case | `feature_application_agent.md` |
| API + tela | `feature_infrastructure_agent.md` |
