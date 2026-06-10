---
name: feature-infrastructure
description: Especialista em data e presentation dentro de src/[feature] para Vue 3 + Quasar. Data sources HTTP, repository impl, páginas e composables.
---

# Agent — Data + Presentation (Feature Vue 3 + Quasar)

## Objetivo

Implementar **adaptadores** da feature:

- **`data/`** — HTTP (API Horizon), mapeamento JSON → Entity
- **`presentation/`** — UI (páginas, componentes, composables, rotas) com **Entity** do domain

Tudo sob `src/[feature]/`.

---

## Estrutura

```
src/[feature]/
├── data/
│   ├── data_sources/
│   │   ├── [feature]_data_source.ts
│   │   └── [feature]_data_source_impl.ts
│   └── repositories/
│       └── [feature]_repository_impl.ts
└── presentation/
    ├── pages/
    │   └── TicketDetailPage.vue
    ├── components/
    │   ├── TicketForm.vue
    │   └── ticket_form.ts              # lógica do componente (useTicketForm)
    ├── composables/
    │   └── use_ticket_detail.ts
    ├── routes.ts
    └── register_[feature]_dependencies.ts
```

---

## Data Source

### Contrato (abstract)

`src/[feature]/data/data_sources/[feature]_data_source.ts`

```ts
import { TicketEntity } from '@horizon/ticket/domain/entities/ticket_entity';

export abstract class TicketDataSource {
  abstract findById(id: string): Promise<TicketEntity | null>;
}
```

### Implementação

`src/[feature]/data/data_sources/[feature]_data_source_impl.ts`

```ts
import type { ApiClient } from '@horizon/core/api/api_client';
import { AppExceptions } from '@horizon/core/domain/entities/error/app_exceptions';
import { ServiceError } from '@horizon/core/domain/entities/error/service_error';
import { TicketDataSource } from '@horizon/ticket/data/data_sources/ticket_data_source';
import { TicketEntity } from '@horizon/ticket/domain/entities/ticket_entity';

export class TicketDataSourceImpl extends TicketDataSource {
  constructor(private readonly api: ApiClient) {
    super();
  }

  async findById(id: string): Promise<TicketEntity | null> {
    try {
      const response = await this.api.get<Record<string, unknown>>(`/tickets/${id}`);
      return response ? TicketEntity.fromJson(response) : null;
    } catch (error) {
      if (error instanceof ServiceError) {
        throw error;
      }
      console.error('[TicketDataSourceImpl.findById]', error);
      throw error;
    }
  }
}
```

### Erros conhecidos no data source (`AppExceptions`)

Arquivo único: `@horizon/core/domain/entities/error/app_exceptions`.

**Organização:** constantes agrupadas **por feature**, com comentário de seção:

```ts
export enum AppExceptions {
  unknown = 'unknown',

  // # user
  userNotFound = 'user_not_found',

  // # ticket
  ticketNotFound = 'ticket_not_found',
}
```

| Regra | Detalhe |
|-------|---------|
| Código novo | Se o fluxo exige erro conhecido e **não existe** em `AppExceptions`, **criar** na seção da feature antes de lançar |
| Nome da chave | camelCase + contexto da feature |
| Valor do enum | snake_case estável (`'ticket_not_found'`) |
| Lançamento | `throw new ServiceError({ origin, message: AppExceptions.xxx, statusCode, error: detalhe })` **dentro do data source** |
| `origin` | Constante da feature (`ticket_error`, `user_error`, …) |
| `null` vs erro | Ausência **válida** → `null`; ausência **erro de negócio** → `ServiceError` + `AppExceptions` |

**Exemplo** — `findByEmail` deve falhar se não existir:

```ts
const USER_ERROR_ORIGIN = 'user_error';

async findByEmail(email: string): Promise<UserEntity> {
  try {
    const row = await this.api.get<Record<string, unknown>>('/users/by-email', { params: { email } });
    if (!row) {
      throw new ServiceError({
        origin: USER_ERROR_ORIGIN,
        message: AppExceptions.userNotFound,
        statusCode: 404,
        error: { email },
      });
    }
    return UserEntity.fromJson(row);
  } catch (error) {
    if (error instanceof ServiceError) {
      throw error;
    }
    console.error('[UserDataSourceImpl.findByEmail]', error);
    throw error;
  }
}
```

### Regras data source (geral)

| Regra | Detalhe |
|-------|---------|
| HTTP | Apenas em `*_data_source_impl.ts` via `ApiClient` |
| Retorno | Mapear para **Entity** (`fromJson`) |
| Domain | Nunca retornar JSON cru para fora de `data/` |
| Erros conhecidos | `ServiceError` + entrada em `AppExceptions` |
| Assinatura | 2+ parâmetros → `XxxProps`; 1 parâmetro → posicional OK |

---

## Repository Implementation

`src/[feature]/data/repositories/[feature]_repository_impl.ts`

Todo método público do `*RepositoryImpl` **delega** ao data source dentro de `try/catch` e usa **`rethrowAsServiceError`**:

```ts
import { rethrowAsServiceError } from '@horizon/core/domain/entities/error/rethrow_as_service_error';
import { TicketRepository } from '@horizon/ticket/domain/repositories/ticket_repository';
import { TicketDataSource } from '@horizon/ticket/data/data_sources/ticket_data_source';
import { TicketEntity } from '@horizon/ticket/domain/entities/ticket_entity';

const TICKET_ERROR_ORIGIN = 'ticket_error';

export class TicketRepositoryImpl extends TicketRepository {
  constructor(private readonly dataSource: TicketDataSource) {
    super();
  }

  async findById(id: string): Promise<TicketEntity | null> {
    try {
      return await this.dataSource.findById(id);
    } catch (error) {
      rethrowAsServiceError({ origin: TICKET_ERROR_ORIGIN, error });
    }
  }
}
```

---

## Presentation — sem models

**Não existe** `presentation/models/`. Composable, página e componentes usam **`Entity`** do domain diretamente (`ref<Entity>`, `v-model` nos campos da entidade).

| Onde | Entity? |
|------|---------|
| `presentation/composables/` | ✅ `ref<Entity>`; chama use case com Entity |
| `presentation/pages/`, `components/` | ✅ binding Quasar (`v-model`) nos campos da Entity |
| `data/data_sources/*_impl.ts` | ✅ envia campos da Entity à API; `Entity.fromJson` na resposta |
| `domain/use-cases/` | ✅ só **Entity** em `call` |
| `presentation/models/` | ❌ **proibido** |

Data source — envio direto dos campos da Entity:

```ts
const response = await this.api.post<Record<string, unknown>>('/tickets', {
  description: ticket.description,
});
return TicketEntity.fromJson(response);
```

---

## Composable (orquestração de tela)

`src/[feature]/presentation/composables/use_ticket_detail.ts`

Substitui o controller Nest — conecta use case à UI reativa.

```ts
import { ref } from 'vue';
import { useQuasar } from 'quasar';
import { TicketEntity } from '@horizon/ticket/domain/entities/ticket_entity';
import { container } from '@horizon/core/di/container';
import { FindTicketByIdUseCase } from '@horizon/ticket/domain/use-cases/find_ticket_by_id_use_case';
import { ServiceError } from '@horizon/core/domain/entities/error/service_error';
import { AppExceptions } from '@horizon/core/domain/entities/error/app_exceptions';

export function useTicketDetail() {
  const $q = useQuasar();
  const loading = ref(false);
  const ticket = ref<TicketEntity | null>(null);
  const findTicketById = container.resolve(FindTicketByIdUseCase);

  async function load(id: string) {
    loading.value = true;
    try {
      ticket.value = await findTicketById.call(id);
    } catch (error) {
      if (error instanceof ServiceError && error.message === AppExceptions.ticketNotFound) {
        $q.notify({ type: 'negative', message: 'Ticket not found' });
        return;
      }
      $q.notify({ type: 'negative', message: 'Unexpected error' });
      throw error;
    } finally {
      loading.value = false;
    }
  }

  return { loading, ticket, load };
}
```

### Regras composable

| Regra | Detalhe |
|-------|---------|
| Use cases | Via `container.resolve(UseCase)` — nunca `RepositoryImpl` / `DataSourceImpl` |
| Estado | `ref`/`computed` para loading, dados de tela, erros de UI |
| Negócio | Delegar ao use case; não reimplementar regras de status/preço/etc. |
| Erros | Mapear `ServiceError` + `AppExceptions` para `Notify` / mensagem amigável |
| Entity na UI | Composable expõe `ref<Entity>`; template faz binding direto nos campos |

---

## Página (componente fino)

`src/[feature]/presentation/pages/TicketDetailPage.vue`

```vue
<template>
  <q-page padding>
    <q-inner-loading :showing="loading" />
    <div v-if="ticket">
      <div class="text-h6">{{ ticket.description }}</div>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { useTicketDetail } from '@horizon/ticket/presentation/composables/use_ticket_detail';

const route = useRoute();
const { loading, ticket, load } = useTicketDetail();

onMounted(() => {
  void load(route.params.id as string);
});
</script>
```

### Regras página

| Regra | Detalhe |
|-------|---------|
| Script | `<script setup lang="ts">` obrigatório |
| Lógica | Delegar ao composable — página só liga rota/props/eventos |
| HTTP | **Proibido** `fetch`/axios na página |
| Quasar | `q-page`, `q-table`, `q-form`, etc. — markup e binding apenas |
| Dados | **Entity** via composable — sem `presentation/models/` |

---

## Componente de apresentação (`Feature.vue` + `feature.ts`)

Componentes em `presentation/components/` **sempre** em par com um arquivo TypeScript irmão na **mesma pasta**:

```
presentation/components/
├── CreateTenantMarketing.vue
└── create_tenant_marketing.ts    # exporta useCreateTenantMarketing()
```

| Arquivo | Responsabilidade |
|---------|------------------|
| `FeatureName.vue` | Template Quasar, estilos scoped, imports mínimos — chama `useFeatureName()` do `.ts` |
| `feature_name.ts` | Estado reativo (`ref`/`computed`), i18n, mapeamento de dados para o template, handlers de UI **sem** HTTP |

### Exemplo

`create_tenant_marketing.ts`

```ts
import { computed } from 'vue';
import logoHorizontal from '@horizon/assets/images/logo_horizontal.png';
import { translate, translation } from '@horizon/i18n/presentation/translation';

export function useCreateTenantMarketing() {
  const headline = computed(() => {
    void translation.currentLocale.value;
    return translate('createAdvisory.marketing.headline');
  });

  return { logoHorizontal, headline };
}
```

`CreateTenantMarketing.vue`

```vue
<template>
  <section>
    <img :src="logoHorizontal" alt="Horizon" />
    <h1>{{ headline }}</h1>
  </section>
</template>

<script setup lang="ts">
import { useCreateTenantMarketing } from '@horizon/tenant/presentation/components/create_tenant_marketing';

const { logoHorizontal, headline } = useCreateTenantMarketing();
</script>
```

### Regras componente

| Regra | Detalhe |
|-------|---------|
| Nome da função | `use` + PascalCase do componente (`useCreateTenantMarketing`) |
| Nome do arquivo TS | `snake_case` espelhando o componente (`create_tenant_marketing.ts`) |
| `.vue` | **Sem** `computed`/`ref` de negócio — só delega ao `.ts` |
| Use cases | Se o componente precisar de domínio, o `.ts` resolve via `container.resolve(UseCase)` (mesmas regras do composable de página) |
| HTTP | **Proibido** no `.vue` e no `.ts` do componente — usar data source |
| Tipos exportados | `export type XxxProps` no `.ts` quando reutilizável |

> **Páginas** (`*Page.vue`) continuam usando composables em `presentation/composables/use_[fluxo].ts`. **Componentes** usam o par `.vue` + `.ts` na pasta `components/`.

---

## Rotas

`src/[feature]/presentation/routes.ts`

```ts
import type { RouteRecordRaw } from 'vue-router';

export const ticketRoutes: RouteRecordRaw[] = [
  {
    path: 'tickets/:id',
    name: 'ticket-detail',
    component: () => import('@horizon/ticket/presentation/pages/TicketDetailPage.vue'),
    meta: { requiresAuth: true },
  },
];
```

### Ao criar rota — perguntar

Seguir **Segurança** em `AGENTS.md`. Se o pedido não definir auth/App Check e não der para inferir, **perguntar antes de codar**:

1. **Path e name** da rota
2. **Layout** — filha de `MainLayout` ou layout próprio?
3. **`meta.requiresAuth`** — sim/não?
4. **`meta.roles`** — lista de papéis, se aplicável
5. **App Check** — mutação vs leitura na API consumida pela tela

---

## Registro DI da feature

Ver `feature_scaffold_agent.md` — atualizar `register_[feature]_dependencies.ts` com novos use cases (`container.register`).

---

## Fluxo ao adicionar tela / método

Ordem obrigatória:

1. `FeatureDataSource` (abstract) — **Entity**
2. `FeatureDataSourceImpl` — **Entity** + HTTP (campos da Entity no body)
3. `FeatureRepository` (abstract) — **Entity**
4. `FeatureRepositoryImpl` — **Entity**, cada método com `try/catch` + `rethrowAsServiceError`
5. `FeatureUseCase` — `@injectable()`, `call` com **Entity** + registro DI
6. **Composable** + **página** + **rota** (presentation com **Entity**, sem models)
7. Menu/link no layout, se solicitado

**Nenhum método** sem solicitação explícita no scaffold inicial.

---

## Pinia (quando usar)

| Usar Pinia | Não usar Pinia |
|------------|----------------|
| Estado global de sessão, tema, sidebar | Substituir use case |
| Cache compartilhado entre várias features | Lógica de negócio de uma feature |
| Preferências do usuário no admin | Orquestração de um fluxo de tela (use composable) |

Stores de feature ficam em `src/stores/` ou `src/[feature]/presentation/stores/` apenas se o estado for **UI compartilhada** — nunca para bypass de domain.

---

## Rejeição obrigatória

| Pedido | Ação |
|--------|------|
| `fetch`/`axios` em `.vue` | Recusar; usar data source |
| Composable injetando `RepositoryImpl` | Recusar; usar `container.resolve(UseCase)` |
| Lógica de negócio no repository impl | Mover para entidade |
| Repository impl sem `rethrowAsServiceError` | Recusar |
| Data source / repository com 2+ parâmetros posicionais | Recusar; usar `XxxProps` |
| Erro conhecido sem entrada em `AppExceptions` | Recusar; adicionar na seção da feature |
| `presentation/models/` ou qualquer model na presentation | Recusar; presentation usa Entity |
| Use case com `execute` em vez de `call` | Renomear para `call` |

---

## Checklist

- [ ] Data source abstract + impl com `ApiClient`
- [ ] Erros conhecidos: `ServiceError` + `AppExceptions`
- [ ] Repository impl com `rethrowAsServiceError`
- [ ] Constante `[feature]_error` no repository impl
- [ ] Métodos com 2+ parâmetros usam `*Props`
- [ ] Sem `presentation/models/` — composable e página com Entity
- [ ] Composable só com use cases via `container.resolve`
- [ ] Componentes com par `Feature.vue` + `feature.ts` (`useFeatureName()` no `.ts`)
- [ ] Página fina com `<script setup lang="ts">`
- [ ] Rota com `meta` de auth definida
- [ ] `register_[feature]_dependencies.ts` atualizado com novos use cases

---

## MUST / MUST NOT

### MUST
- Isolar HTTP em data_sources via `ApiClient` de `core`
- Mapear JSON da API → Entity
- Erros conhecidos: `AppExceptions` + `ServiceError`
- Todo método de `*RepositoryImpl` usar `rethrowAsServiceError`
- Presentation sem models; usa Entity do domain
- Entity em use case, repository e data source
- Página fina; composable orquestra
- Componente fino; par `.vue` + `.ts` irmão em `components/`
- Documentar labels de UI em inglês quando forem chaves/i18n base

### MUST NOT
- Lógica reativa (`ref`/`computed`/handlers) dentro de `.vue` de componente — usar `feature_name.ts`
- HTTP em `.vue`, composable (exceto se for boot/core — não em feature)
- Expor tipos JSON crus da API na UI
- Injetar implementações de data no composable
- Criar páginas automaticamente no scaffold base
- `presentation/models/` ou qualquer model na presentation
