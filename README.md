# MEA English 🌱

Site das aulas de inglês do **MEA English**. Um espaço calmo e acolhedor onde cada aluno(a)
acessa suas aulas com uma senha e avança na sua jornada — uma semana de cada vez.

🔗 **Site:** https://gabriel-glll.github.io/mea-english/

## ✨ O que tem aqui

- **Hub (`index.html`)** — página inicial acolhedora com a jornada do aluno até a fluência.
- **Aulas (`aulas.html`)** — área protegida por senha com:
  - cards por semana (foto do tema + descrição + selo **verde de "Concluída"**);
  - leitura fluida da aula, ideia por ideia (sem slides);
  - elementos **interativos** (cartões que viram, flashcards, reflexões que salvam o que você escreve, quizzes);
  - barra de progresso e marcação de aula concluída.

## 🔑 Senhas (controle de acesso)

O acesso é por senha. Hoje existe **uma senha** que libera tudo:

| Senha   | Acesso        |
|---------|---------------|
| `gil26` | Todas as aulas |

As senhas ficam em `js/app.js`, no objeto `ACCESS`, **guardadas como hash SHA-256** (nunca em texto puro).
Para adicionar um aluno com acesso a semanas específicas:

```js
const ACCESS = {
  "<sha256 da senha em minúsculas>": { name: "Maria", weeks: [1, 2, 3] },
  "15f54d41...786b": { name: "Aluno(a) MEA", weeks: "all" } // gil26
};
```

> Gere o hash com: `printf "minhasenha" | sha256sum` (use a senha em minúsculas).

## 📚 Como adicionar uma nova aula (semana)

Edite **`js/lessons.js`** e acrescente um objeto ao array `LESSONS`. Cada aula é feita de
**blocos** — você combina os tipos abaixo na ordem que quiser:

`text`, `bi` (bilíngue), `callout`, `write` (reflexão que salva), `flip` (cartões que viram),
`reframe` (antes → depois), `steps` (passos numerados), `acc` (sanfona), `bigquote`,
`vocab` (flashcards) e `quiz`.

A progressão e as anotações de cada aluno ficam salvas no próprio navegador (localStorage).

## 🛠️ Tecnologia

HTML, CSS e JavaScript puro — sem dependências de build. Publicado via **GitHub Pages**.

---
Feito com calma para aprender no seu ritmo · MEA English © 2026
