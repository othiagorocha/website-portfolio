# Comando de Commit

Este comando cria commits no padrão semântico (Conventional Commits), em português.
Caso eu envie somente "/commit", analise as mudanças e crie um commit com o tipo que melhor descreve o que mudou.

## Uso

```
/commit
/commit [tipo] [descrição]
/commit [tipo]([escopo]) [descrição]
```

## Parâmetros

- `tipo`: feat, fix, docs, style, refactor, perf, test, chore
- `escopo`: área opcional, em minúsculas (hero, about, i18n, contato)
- `descrição`: o que mudou, no imperativo, sem ponto final

| Tipo | Quando usar |
| --- | --- |
| feat | funcionalidade nova |
| fix | correção de bug |
| docs | documentação |
| style | formatação ou estilo, sem mudança de comportamento |
| refactor | reorganização sem mudar o comportamento |
| perf | melhora de desempenho |
| test | testes |
| chore | manutenção, dependência ou configuração |

## Interpretação

- **Só `/commit`:** ler o diff, escolher um tipo e escrever a descrição. Se as mudanças forem de naturezas diferentes, separar em mais de um commit.
- **`/commit feat adiciona o hint das tecnologias`:** `feat: adiciona o hint das tecnologias`
- **`/commit fix(hero) impede o card de cobrir o rosto`:** `fix(hero): impede o card de cobrir o rosto`

A descrição começa em minúscula, explica o porquê da mudança e não repete o tipo.

## Exemplos

```
/commit
/commit feat adiciona o hint e a cor das tecnologias no hover
/commit fix(about) remove o pipe do título
/commit refactor(hero) centraliza o card do editor na foto
/commit chore adiciona o comando de commit semântico
```

## Padrão de Saída

```
tipo: descrição
tipo(escopo): descrição
```

Exemplos:

```
feat: adiciona o hint e a cor das tecnologias no hover
fix(about): remove o pipe do título
refactor(hero): centraliza o card do editor na foto
```

## Branch

O `/commit` grava na branch de trabalho, `dev`. Não commitar direto em `main`.

Não fazer merge nem push. Publicar na Hostinger é outro comando: `/up-to-production`, que leva a branch de trabalho até `main`.

## Implementação

Não incluir `.env`, credenciais ou outros segredos.

1. Ver `git status`, `git diff` e `git log`.
2. Montar a mensagem no padrão acima.
3. Adicionar só os arquivos da mudança.
4. Criar o commit e conferir com `git status`.
