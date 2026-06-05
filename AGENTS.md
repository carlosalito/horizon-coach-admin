# Horizon Coach Admin — Regras para agents de IA (Vue 3 + Quasar)

**Todo prompt neste projeto deve começar lendo este arquivo.**

Este arquivo é o **orquestrador**: você **não** precisa escolher um único agente para o pedido inteiro. **Quebre** o trabalho em partes e **delegue cada parte** ao agente especializado correspondente (tabela abaixo), lendo `agents/<arquivo>.md` antes de implementar aquela parte.

Não improvise arquitetura fora dos agents.

---

## Protocolo obrigatório

1. **Ler** este `AGENTS.md`.
2. **Decompor** o pedido em atividades (ex.: scaffold, entidade, repository, use case, data source, página, composable, rota, revisão).
3. **Para cada atividade**, abrir o agente em `agents/<arquivo>.md` e aplicar **somente** o escopo daquele agente naquela etapa.
4. **Ordem entre agentes** — quando várias partes forem necessárias, seguir [Fluxo por tipo de pedido](#fluxo-por-tipo-de-pedido) (ex.: scaffold → domain → application → infrastructure).
5. **Feature nova** — a parte “estrutura inicial” vai sempre para `feature_scaffold_agent.md` primeiro (salvo pedido explícito para pular).
6. **Revisão final** (opcional) — `feature_architecture_agent.md` se o pedido envolver várias camadas ou validação de dependências.

---

## Arquitetura (resumo — detalhes no agent de arquitetura)

| Tópico | Regra |
|--------|--------|
| Pasta da feature | `src/[feature]/` (irmã de `layouts`, `router`, `boot`, `core`, `stores`) |
| Camadas | `domain/`, `data/`, `presentation/` |
| DI (Tsyringe) | `presentation/register_[feature]_dependencies.ts` — registra data source → repository → use cases; boot `src/boot/di.ts` chama `registerAppDependencies()` |
| Página | `presentation/pages/` — componente fino; lógica de tela no composable |
| Componente de feature | `presentation/components/` — par **`FeatureName.vue`** + **`feature_name.ts`** (mesma pasta); o `.vue` só template/estilo e importa `useFeatureName()` do `.ts` |
| Composable (página) | `presentation/composables/` — orquestra use cases e estado reativo da tela |
| Presentation | **Sem `models/`** — composable e template usam **`domain/entities`** diretamente |
| Use case | `domain/use-cases/`, método **`call()`**, tipos **Entity** |
| Repository / data | Contrato no domain; impl + HTTP em `data/` — **Entity** only; `*RepositoryImpl` usa `rethrowAsServiceError({ origin, error })`; data source lança `ServiceError` + `AppExceptions` (criar código na seção `// # [feature]` se faltar) |
| Entidade | `domain/entities/`, `fromJson`, **sem** Quasar nem props de formulário |
| Imports | `@horizon/...` (alias Vite em `quasar.config.ts`) |
| Assinaturas | Função/método com **2+ parâmetros** → um único argumento **props** tipado (`XxxProps`); 1 parâmetro pode ser posicional |
| Componentes Vue | `<script setup lang="ts">`; props tipadas com `type XxxProps` exportado quando reutilizável |

---

## Delegação por atividade

Um mesmo prompt pode acionar **vários** agentes em sequência. Use esta tabela para **cada parte** do trabalho:

| Atividade / parte do trabalho | Agente | Arquivo |
|------------------------------|--------|---------|
| Pasta `src/[feature]/`, registro DI, rotas vazias | Feature Scaffold | `agents/feature_scaffold_agent.md` |
| Entidade, `fromJson`, `*Repository` **abstract** | Feature Domain | `agents/feature_domain_agent.md` |
| `*UseCase`, método **`call()`** | Feature Application | `agents/feature_application_agent.md` |
| Data source, repository **impl**, página, composable, rota | Feature Infrastructure | `agents/feature_infrastructure_agent.md` |
| Validar camadas, dependências, recusar violação | Feature Architecture | `agents/feature_architecture_agent.md` |
| Pedido vago — antes de codar | Feature Architecture (classificar partes) → depois agentes acima |

**Regra de ouro:** se a atividade é “criar feature” e `src/[feature]/` **não existe** → delegar a parte estrutural ao **scaffold** antes das demais.

### Exemplo de decomposição

Pedido: *“Crie a feature payment_subscription com tela para buscar por id”*

| # | Parte | Agente |
|---|--------|--------|
| 1 | Estrutura + registro DI + rotas | Scaffold |
| 2 | `PaymentSubscriptionEntity` + `PaymentSubscriptionRepository` | Domain |
| 3 | `FindPaymentSubscriptionByIdUseCase` | Application |
| 4 | Data source, impl, composable, página GET | Infrastructure |
| 5 | (opcional) Checar dependências | Architecture |

---

## Fluxo por tipo de pedido

### Feature nova (do zero)

```
1. feature_scaffold_agent     → pastas + register_[feature]_dependencies + rotas vazias
2. feature_domain_agent       → entidades + repository abstract
3. feature_application_agent  → use cases (call + Entity)
4. feature_infrastructure_agent → data source, repository impl, composable, página, rota
5. feature_architecture_agent → revisão (opcional)
```

### Só entidade ou contrato de repository

→ `feature_domain_agent.md`

### Só use case

→ `feature_application_agent.md` (exige repository/entidade já definidos ou pedir ao usuário)

### Só API / persistência remota / página

→ `feature_infrastructure_agent.md` (composable + página com Entity; demais camadas em Entity)

### “Criar feature X com CRUD / telas”

Delegar em sequência (vários agentes no mesmo pedido):

1. **Scaffold** — se `src/x/` não existir
2. **Domain** — entidades + repositories abstract
3. **Application** — um use case por operação (`call`)
4. **Infrastructure** — HTTP + um fluxo composable/página por tela
5. **Architecture** — revisão opcional no fim

### Revisão de PR / “está certo a arquitetura?”

→ `feature_architecture_agent.md`

---

## Agentes (referência rápida)

### Feature Scaffold Agent
- **Quando:** nova pasta `src/[feature]/` ou “crie a feature …”
- **Arquivo:** `agents/feature_scaffold_agent.md`
- **Não cria:** métodos de negócio, entidades, use cases

### Feature Domain Agent
- **Quando:** entidade, `fromJson`, `*Repository` abstract
- **Arquivo:** `agents/feature_domain_agent.md`
- **Escopo:** `src/[feature]/domain/entities/`, `domain/repositories/`

### Feature Application Agent
- **Quando:** `*UseCase`, método `call`
- **Arquivo:** `agents/feature_application_agent.md`
- **Escopo:** `src/[feature]/domain/use-cases/`

### Feature Infrastructure Agent
- **Quando:** HTTP data source, repository impl, página, composable, rota
- **Arquivo:** `agents/feature_infrastructure_agent.md`
- **Escopo:** `data/`, `presentation/` (sem `models/`; composable + página com **Entity**)

### Feature Architecture Agent
- **Quando:** dúvida de camada, violação, desenho geral
- **Arquivo:** `agents/feature_architecture_agent.md`

---

## API HTTP (backend Horizon)

O admin consome a API NestJS do backend. Toda chamada remota passa por `src/core/api/`.

| Fazer | Não fazer |
|--------|-----------|
| Usar o client HTTP central (`src/core/api/`) com base URL de env (`VITE_API_BASE_URL`) | `fetch`/`axios` solto dentro de página ou componente |
| Mapear JSON da API → `Entity.fromJson` no data source | Tipar tela diretamente com o JSON cru da API |
| Tratar erros conhecidos com `ServiceError` + `AppExceptions` no data source | Ignorar códigos de erro da API ou exibir `error.message` cru ao usuário |
| Registrar boot file em `quasar.config.ts` quando criar client global (ex.: `boot/axios.ts`) | Instanciar client HTTP em cada feature sem passar pelo `core` |

### Fluxo ao integrar endpoint novo

1. Confirmar contrato da API (path, método, auth, App Check).
2. Adicionar método no data source abstract + impl.
3. Propagar no repository abstract + impl (`rethrowAsServiceError`).
4. Expor via use case `call`.
5. Composable chama use case; página só consome o composable.
6. Presentation usa Entity diretamente; data source envia/recebe Entity (campos como na entidade).

---

## Segurança (rotas e API)

**Não manter matriz rota-a-rota neste arquivo.** A fonte da verdade são `meta` nas rotas e interceptors no client HTTP.

### Ao criar ou alterar rota / chamada de API

Definir autenticação e App Check **antes** de implementar. Se o pedido **não** especificar e não der para inferir com segurança (feature existente com o mesmo padrão, meta explícita no prompt), **perguntar** antes de codar:

1. **Tipo de rota** — protegida (`meta.requiresAuth` + roles), aberta (API key), ou pública?
2. **App Check** — header obrigatório na mutação, só leitura, ou nenhum?
3. **Guards** — `beforeEnter` no router, composable de auth, ou interceptor no client?

### Peças disponíveis (conforme forem criadas em `src/core/` e `src/boot/`)

| Peça | Uso |
|------|-----|
| `meta.requiresAuth` + navigation guard | Rota exige sessão (Bearer no client) |
| `meta.roles` | Restringir tela por papel do usuário autenticado |
| Interceptor Bearer | Anexar token em chamadas autenticadas |
| Header `X-Firebase-AppCheck` | Chamadas que exigem App Check no backend |
| Header `X-API-Key` | Rotas abertas do backend (`OpenAuthGuard`) |

### Regras gerais

- Data sources: requisições de tenant filtradas conforme sessão (quando aplicável).
- Escolher App Check pelo **efeito na API** (mutação vs leitura), não só pelo verbo HTTP.
- Páginas **não** montam headers de auth manualmente — delegar ao client/interceptor.

---

## Testes

- Código de teste **somente** em `test/` — **nunca** `*.spec.ts` dentro de `src/`.
- Unitários: `test/**/*.spec.ts` (espelhar pasta de `src/` quando fizer sentido, ex.: `test/ticket/domain/use-cases/find_ticket_by_id_use_case.spec.ts`).
- E2E (quando adotado): `test/**/*.e2e-spec.ts` com Cypress ou Playwright.

---

## MUST (todo prompt Vue/Quasar)

- Ler `AGENTS.md` e **cada** agente da parte que for implementar
- Decompor o pedido e delegar por atividade (pode ser mais de um agente)
- Respeitar feature layer em `src/[feature]/`
- Parte “feature nova” → scaffold antes de domain/application/infrastructure
- Componentes de feature: par `FeatureName.vue` + `feature_name.ts` na mesma pasta — lógica no `.ts`, template no `.vue`
- Sem `presentation/models/`; composables e páginas usam `Entity` do domain
- Use cases com `call()`, não `execute`
- Rota nova ou alterada → definir `meta` de auth; se incerto, **perguntar** (ver **Segurança**)
- Página fina: sem `fetch` direto; usar composable → `container.resolve(UseCase)` → `call()`
- DI via Tsyringe: `@injectable()` nas impls/use cases; registro em `register_[feature]_dependencies.ts`; composable **não** instancia repository/data source
- Testes unitários em `test/`, nunca `*.spec.ts` em `src/`
- Componentes com `<script setup lang="ts">`

## MUST NOT

- `fetch`/`axios` em `.vue` de página ou componente de feature
- Tratar o pedido inteiro com um agente só quando várias camadas estiverem envolvidas
- Implementar uma parte sem ler o agente daquela camada
- Criar `src/domain`, `src/data` ou `src/presentation` globais para features de negócio
- Pular scaffold em feature nova sem confirmação do usuário
- `presentation/models/` ou qualquer model na presentation
- Lógica de negócio pesada em composable ou Pinia — delegar à **Entity** / use case
- Pinia como substituto de use case para fluxo de domínio
- `presentation/[feature].providers.ts` manual ou `new RepositoryImpl()` no composable — usar Tsyringe
