# Teste Técnico Frontend (Júnior / Pleno)

## Objetivo

O componente abaixo possui um problema que faz a aplicação entrar em um loop de renderização.

Seu objetivo é:

1. Identificar o problema.
2. Explicar o motivo do comportamento.
3. Corrigir o código.
4. Explicar quais melhorias poderiam ser aplicadas.

---

## Código

O componente com o problema está em `src/components/Users.tsx`.

```tsx
import { useEffect, useState } from "react";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [count, setCount] = useState(0);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setCount(count + 1);
      });
  }, [users]);

  return (
    <div>
      <h1>Usuários</h1>
      <p>Carregamentos: {count}</p>

      {users.map((user: any) => (
        <div key={user.id}>
          {user.name}
        </div>
      ))}
    </div>
  );
}
```

---

## O que esperamos

* Entender por que ocorre o loop.
* Corrigir o problema.
* Explicar a solução aplicada.
* Responder às perguntas abaixo.

---

## Perguntas

Responda as perguntas diretamente neste arquivo.

### 1. Por que esse componente entra em loop?

> _Sua resposta aqui_

---

### 2. O que acontece se removermos completamente o array de dependências do `useEffect`?

> _Sua resposta aqui_

---

### 3. Qual a diferença entre:

```tsx
setCount(count + 1)
```

e

```tsx
setCount((prev) => prev + 1)
```

> _Sua resposta aqui_

---

### 4. Como você implementaria um estado de carregamento (loading)?

> _Sua resposta aqui_

---

### 5. Como trataria erros da chamada da API?

> _Sua resposta aqui_

---

## Bônus (Pleno)

Refatore o componente `src/components/Users.tsx` para:

* Utilizar `async/await`;
* Adicionar `loading`;
* Adicionar tratamento de erro;
* Manter o código mais legível possível.

---

## Critérios de avaliação

### Júnior

* Identifica o loop.
* Consegue corrigi-lo.
* Demonstra conhecimento básico de React Hooks.

### Pleno

* Explica corretamente o funcionamento do `useEffect`.
* Entende dependências e re-renderização.
* Conhece atualização funcional do estado.
* Propõe melhorias e tratamento de erro.
* Escreve código limpo e legível.
