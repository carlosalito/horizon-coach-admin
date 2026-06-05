---
name: feature-application
description: Especialista em use cases dentro de src/[feature]/domain/use-cases para Vue 3 + Quasar. Orquestração sem lógica de negócio pesada.
---

# Agent — Use Cases (Feature Vue 3 + Quasar)

## Objetivo

Criar e validar **use cases** em:

`src/[feature]/domain/use-cases/`

Use cases são **classes TypeScript puras** **invocáveis** via método **`call(...)`** — orquestram entidades e repositories; a **decisão de negócio** fica nas **entidades**.

**Padrão obrigatório:** cada use case expõe **apenas** `call` como ponto de entrada (não usar `execute`, `run`, `handle`, etc.).

**Sem Vue:** use cases **não** importam `ref`, composables, Quasar ou Pinia.

---

## Localização e nomenclatura

| Item | Regra |
|------|--------|
| Pasta | `src/[feature]/domain/use-cases/` |
| Arquivo | `[action]_use_case.ts` (snake_case) |
| Classe | `[Action]UseCase` (PascalCase) |
| Exemplo | `find_ticket_by_id_use_case.ts` → `FindTicketByIdUseCase` |

---

## Dependências permitidas

```ts
import { TicketRepository } from '@horizon/ticket/domain/repositories/ticket_repository';
import { TicketEntity } from '@horizon/ticket/domain/entities/ticket_entity';
```

| Pode | Não pode |
|------|----------|
| Contratos `domain/repositories` | `*_repository_impl`, `*_data_source_impl` |
| Entidades do domain da feature | `presentation/` (sem models) |
| Erros de domínio (`NotFoundError`, etc.) de `core/` | `ApiClient`, `fetch`, `axios` |
| Outros use cases da mesma feature (com cuidado) | Imports de `vue`, `quasar`, `pinia` |
| | Imports de outra feature sem contrato exportado |

---

## Princípio: orquestrar, não decidir

```ts
// ❌ ERRADO — regra de negócio no use case
async call(id: string): Promise<TicketEntity> {
  const ticket = await this.repository.findById(id);
  if (ticket?.status === 'closed') {
    throw new Error('already closed');
  }
  ticket.status = 'closed';
  return ticket;
}

// ✅ CORRETO — regra na entidade
async call(id: string): Promise<TicketEntity> {
  const ticket = await this.repository.findById(id);
  if (!ticket) {
    throw new NotFoundError('Ticket not found');
  }
  return this.repository.save(ticket.close());
}
```

Preferir métodos de entidade (`ticket.close()`, `ticket.canBeClosed()`) em vez de `if` de status espalhado no use case.

---

## Template padrão

```ts
import { NotFoundError } from '@horizon/core/domain/errors/not_found_error';
import { TicketRepository } from '@horizon/ticket/domain/repositories/ticket_repository';
import { TicketEntity } from '@horizon/ticket/domain/entities/ticket_entity';

export class FindTicketByIdUseCase {
  constructor(private readonly ticketRepository: TicketRepository) {}

  async call(id: string): Promise<TicketEntity> {
    const ticket = await this.ticketRepository.findById(id);
    if (!ticket) {
      throw new NotFoundError('Ticket not found');
    }
    return ticket;
  }
}
```

### Um use case = um caso de uso

- `FindTicketByIdUseCase`, `CreateTicketUseCase`, `CloseTicketUseCase` — arquivos separados
- Método público obrigatório: **`call(...)`** — invocado como `await useCase.call(params)`
- **`call` com 2+ inputs de negócio** (além de um único `Entity` já montado): exportar `CallXxxProps` / `FindXxxProps` no mesmo arquivo e `call(props: XxxProps)` — ver `feature_architecture_agent.md`
- **`call` com um único id ou uma única `Entity`:** parâmetro posicional permitido (`call(id: string)`, `call(entity: TicketEntity)`)

---

## Registro DI (Tsyringe)

Todo use case criado deve ser registrado em `presentation/register_[feature]_dependencies.ts`:

```ts
import { container } from '@horizon/core/di/container';
import { CreateTicketUseCase } from '@horizon/ticket/domain/use-cases/create_ticket_use_case';
import { FindTicketByIdUseCase } from '@horizon/ticket/domain/use-cases/find_ticket_by_id_use_case';

export function registerTicketDependencies(): void {
  // ... data source e repository já registrados
  container.register(FindTicketByIdUseCase, FindTicketByIdUseCase);
  container.register(CreateTicketUseCase, CreateTicketUseCase);
}
```

Use cases: `@injectable()` + `@inject(FeatureRepository)` no construtor.

Composables: `container.resolve(FindTicketByIdUseCase)` — **não** instanciam repository impl diretamente.

---

## Fronteira: Entity em todas as camadas; sem models na presentation

| Camada | Tipos em `call` / métodos |
|--------|---------------------------|
| **Use case** | **`Entity`** (ou primitivos como `string` id) |
| **Repository / data source** | **`Entity`** |
| **Composable / página** | **Entity** do domain — binding e estado reativo |

- **Use case:** `call(...)` recebe e devolve **`Entity`**.
- **Composable** (outro agent): mantém `ref<Entity>` → `useCase.call(entity)` → atualiza `ref<Entity>` com o resultado.
- **Data source** (outro agent): envia campos da Entity à API; `Entity.fromJson` na resposta.

Este agent **não** importa `presentation/`.

```ts
// use case — só Entity; invocação via call()
async call(id: string): Promise<TicketEntity> { ... }

// composable — Entity na borda (ver feature_infrastructure_agent.md)
async function submit(entity: TicketEntity) {
  return createTicket.call(entity);
}
```

O agent de infrastructure valida que o composable **não** injeta `TicketRepositoryImpl` e **não** usa `presentation/models/`.

---

## Criação de método / fluxo novo

Quando o usuário pedir um novo fluxo:

1. Confirmar se já existe use case com o mesmo nome
2. Criar use case em `domain/use-cases/` — `call` com **Entity**
3. Adicionar método no **repository abstract** (assinatura com **Entity**)
4. Implementar em **data** (`feature_infrastructure_agent.md`) — **Entity** only
5. Expor composable + página (`feature_infrastructure_agent.md`) — presentation com **Entity**, sem models

**Não** pular camadas.

---

## Idempotência

- Não duplicar `call` ou classes
- Atualizar use case existente em vez de recriar arquivo paralelo

---

## Checklist

- [ ] Arquivo em `domain/use-cases/` da feature correta
- [ ] Classe pura TypeScript (sem decorators Vue/Nest)
- [ ] Método público é `call(...)` (sem `execute`)
- [ ] Depende só de abstrações do domain
- [ ] Lógica de negócio delegada à entidade
- [ ] Assinatura de `call` usa **Entity**
- [ ] `@injectable()` + injeção de `FeatureRepository` (abstract)
- [ ] Registrado em `register_[feature]_dependencies.ts`
- [ ] Composable usa `container.resolve(UseCase)`

---

## MUST / MUST NOT

### MUST
- Um arquivo por caso de uso
- Injetar `FeatureRepository` (abstract), nunca impl
- `@injectable()` e registro em `register_[feature]_dependencies.ts`
- `call` com 2+ parâmetros de entrada: type `*Props` + invocação com objeto nomeado

### MUST NOT
- Acessar `ApiClient` ou data source no use case
- Injetar repository implementation
- Colocar regras de negócio complexas só no use case
- Usar `execute`, `run` ou outro nome no lugar de `call`
- Importar `presentation/models/` em use case ou repository
- Importar `vue`, `quasar` ou `pinia`
