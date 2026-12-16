# Subir para produção

Publica o portfólio na Hostinger. A branch `main` é a de produção: a Hostinger faz o deploy quando ela é atualizada no remoto.

## Uso

```
/up-to-production
/up-to-production [branch]
```

Sem branch, a origem é `dev`. Se eu nomear outra, use essa.

## O que fazer

1. Confirmar que não há segredos para enviar (`.env`, credenciais, chaves). Não incluir esses arquivos no commit.
2. Se a branch de origem tiver mudanças ainda não commitadas, gravá-las antes do merge. Seguir o padrão do comando `/commit`: mensagem semântica em português, um commit por natureza de mudança. Isso vale para o que está modificado ou sem rastreamento na branch de origem e ainda não entrou em nenhum commit.
3. Atualizar a branch de origem com o remoto, se ela já tiver upstream.
4. Entrar em `main`, atualizá-la e fazer o merge da branch de origem.
5. Enviar `main` para o remoto, para a Hostinger publicar.
6. Voltar para a branch de origem.

Não usar force push. Não reescrever o histórico de `main`. Se o merge conflitar, parar e mostrar o conflito em vez de resolvê-lo no escuro.

O `/commit` sozinho não publica. O `/up-to-production` publica, e antes disso grava na branch de origem o que ainda estiver pendente.
