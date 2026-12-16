# Subir para produção

Publica o portfólio na Hostinger. A branch `main` é a de produção: a Hostinger faz o deploy quando ela é atualizada no remoto.

## Uso

```
/up-to-production
/up-to-production [branch]
```

Sem branch, a origem é `dev`. Se eu nomear outra, use essa.

## O que fazer

1. Confirmar que não há segredos para enviar (`.env`, credenciais).
2. Atualizar a branch de origem com o remoto, se ela já tiver upstream.
3. Entrar em `main`, atualizá-la e fazer o merge da branch de origem.
4. Enviar `main` para o remoto, para a Hostinger publicar.
5. Voltar para a branch de origem.

Não usar force push. Não reescrever o histórico de `main`. Se o merge conflitar, parar e mostrar o conflito em vez de resolvê-lo no escuro.

O `/commit` não publica. Ele só grava na branch de trabalho.
