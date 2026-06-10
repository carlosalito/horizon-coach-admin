---
name: feature-domain
description: Especialista na camada domain em src/[feature]/domain para Vue 3 + Quasar. Entidades, contratos de repository e regras de negócio — sem Vue, Quasar, HTTP ou form models.
---

# Agent — Domain Layer (Feature Vue 3 + Quasar)

## Objetivo

Criar e validar tudo em **`src/[feature]/domain/`**:

- **Entidades** (`domain/entities/`)
- **Contratos de repository** (`domain/repositories/`)

**Sem** Vue, Quasar, `fetch`/axios, form models ou tipos de tela. Use cases ficam em `feature_application_agent.md`.

Escopo: **apenas a feature informada no prompt** (ex.: `ticket`, `payment_subscription`).

---

## Localização

```
src/[feature]/domain/
├── entities/
│   ├── [name]_entity.ts
│   └── [name].props.ts          # quando aplicável (campos de API/persistência)
└── repositories/
    └── [feature]_repository.ts  # abstract class
```

**Não** criar `use-cases/` neste agent — usar `feature_application_agent.md`.

**Não** usar `src/domain/entities` global.

---

## Entidades

### Caminho

`src/[feature]/domain/entities/`

Exemplo: feature `ticket` → `src/ticket/domain/entities/ticket_entity.ts`

Imports: `@horizon/[feature]/domain/entities/...`

### Convenção de nomes

| Item | Regra |
|------|--------|
| Classe | **PascalCase** + sufixo `Entity` (`TicketEntity`, `ClientEntity`) |
| Arquivo | **snake_case** + sufixo `_entity.ts` (`ticket_entity.ts`) |

### Herança

Toda entidade **deve estender** `BaseEntity` quando existir no projeto:

```ts
import { BaseEntity } from '@horizon/core/domain/base_entity';

export class ClientEntity extends BaseEntity {}
```

### Entidade sem Vue / Quasar

A entidade **não** conhece UI nem HTTP.

| Proibido na entidade | Onde fica |
|----------------------|-----------|
| `ref`, `reactive`, `computed` | Composable em `presentation/composables/` |
| Props de formulário Quasar (`q-input`, etc.) | Componentes em `presentation/` |
| Models de formulário ou view model | **Proibido** — presentation usa **Entity** diretamente |

`fromJson` é para **dados internos** (ex.: JSON da API no data source). A presentation **não** tem `models/`.

**Domain puro:** sem imports de `vue`, `quasar`, `vue-router` ou `pinia`.

### Método obrigatório `fromJson`

```ts
public static fromJson(json: Record<string, unknown>): NomeDaEntidade
```

#### Mapeamento

**Primitivos** — direto do `json`:

```ts
id: json['id'],
alias: json['alias'],
active: json['active'],
```

**Campos ausentes** — preferir `null` quando não houver padrão no projeto:

```ts
description: json['description'] ?? null,
```

**Objetos complexos** — chamar `fromJson` da classe:

```ts
some: json['some'] ? SomeEntity.fromJson(json['some']) : null,
```

**Arrays** — `.map` com `fromJson`:

```ts
items: Array.isArray(json['items'])
  ? json['items'].map((item: Record<string, unknown>) => ItemEntity.fromJson(item))
  : [],
```

### Template padrão

```ts
import { BaseEntity } from '@horizon/core/domain/base_entity';

export class FooEntity extends BaseEntity {
  id?: string | null;
  alias?: string | null;
  some?: SomeEntity | null;

  constructor(data?: Partial<FooEntity>) {
    super();
    Object.assign(this, data);
  }

  static fromJson(json: Record<string, unknown>): FooEntity {
    return new FooEntity({
      id: json['id'] ?? null,
      alias: json['alias'] ?? null,
      some: json['some'] ? SomeEntity.fromJson(json['some']) : null,
    });
  }

  canBeClosed(): boolean {
    return this.status === 'open';
  }
}
```

### Arquivo `.props.ts` (quando aplicável)

No mesmo diretório da entidade, para listagens ou payloads de API:

**Arquivo:** `[name].props.ts` (ex.: `client.props.ts`)

```ts
export const clientAllProps = '';
export const clientOnConflictUpdateProps = '';
export const clientListProps = '';
```

Substituir `client` pelo nome da entidade em **camelCase**.

Criar `.props.ts` apenas quando a feature usar esse padrão.

---

## Repository (contrato no domain)

**Arquivo:** `src/[feature]/domain/repositories/[feature]_repository.ts`

```ts
import { TicketEntity } from '@horizon/ticket/domain/entities/ticket_entity';

export abstract class TicketRepository {
  abstract findById(id: string): Promise<TicketEntity | null>;
}
```

### Regras do contrato

- **abstract class** (implementação em `data/repositories/`)
- Retornar **entidades de domain**, nunca JSON cru nem form model
- Assinaturas em linguagem de negócio (`findById`, `save`, `cancel`)
- **Não** usar erros de UI (`Notify`, `Dialog`) no domain
- **2+ parâmetros** → type `XxxProps` e um único argumento (ver `feature_architecture_agent.md`)

---

## O que NÃO pertence ao domain

| Item | Camada correta |
|------|----------------|
| `ApiClient`, `fetch`, `axios` | `data/data_sources/` |
| `ref`, `computed`, composables | `presentation/composables/` |
| Páginas `.vue`, componentes Quasar | `presentation/pages/`, `presentation/components/` |
| Implementação de repository | `data/repositories/` |
| Use cases | `domain/use-cases/` → `feature_application_agent.md` |
| Pinia | `stores/` (estado de UI) ou composable — **não** domain |

---

## Rejeição obrigatória

Recuse **sem implementar** se pedirem:

- HTTP ou `ApiClient` no domain
- `ref`/`reactive` em entidades
- Form model ou tipos de formulário na entidade
- Form model em repository ou entidade
- Página, composable ou import de `../data/` / `../presentation/` no domain

---

## Idempotência

- Não duplicar métodos, classes ou imports
- Se arquivo existir: perguntar atualizar / cancelar
- Métodos existentes: **atualizar**, nunca recriar em duplicata
- Não inventar propriedades não solicitadas

---

## Checklist

### Entidade

- [ ] `src/[feature]/domain/entities/[name]_entity.ts`
- [ ] Feature confirmada no prompt
- [ ] Classe `*Entity` (PascalCase); arquivo `*_entity.ts` (snake_case)
- [ ] Estende `BaseEntity` (quando existir)
- [ ] Sem imports de `vue`, `quasar`, `pinia`
- [ ] `fromJson` implementado (primitivos, complexos, arrays)
- [ ] `.props.ts`, se o padrão exigir

### Repository

- [ ] Contrato abstract em `domain/repositories/`
- [ ] Assinaturas só com **Entity**
- [ ] Zero HTTP / form model / Vue

---

## MUST / SHOULD / MUST NOT

### MUST
- Domain agnóstico de framework
- Regras de negócio nas entidades
- `fromJson` em entidades; `fromJson` recursivo em objetos complexos
- Repository abstract com **Entity**
- Imports `@horizon/[feature]/...`
- Funções/métodos com 2+ parâmetros: type `*Props` + argumento único nomeado

### SHOULD
- `null` para campos ausentes (se o projeto não definir outro padrão)
- `fromJson` legível e explícito

### MUST NOT
- HTTP no domain
- Use cases neste agent
- Form model ou tipos de tela na entidade ou no repository
- Inventar propriedades; alterar entidade de outra feature sem pedido
- `fooEntity.ts`, `Foo_entity.ts` ou mapear objeto complexo sem `fromJson`
