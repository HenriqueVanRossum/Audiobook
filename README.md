# 📖 Player de Audiobook – Dom Casmurro (JavaScript)

Projeto **frontend** desenvolvido com **HTML, CSS e JavaScript puro** que simula um **player de audiobook**, permitindo reproduzir capítulos, pausar, avançar e voltar faixas de forma sequencial.

O projeto utiliza capítulos em áudio do livro *Dom Casmurro*, organizados por numeração.

---

## 🚀 Funcionalidades

* ▶️ Play / Pause do áudio
* ⏭️ Avançar para o próximo capítulo
* ⏮️ Voltar para o capítulo anterior
* 🔁 Loop automático entre capítulos
* 📝 Exibição dinâmica do capítulo atual
* 🎧 Reprodução de arquivos `.mp3` locais

---

## 📂 Estrutura do projeto

```
Projeto_Audiobook/
├── index.html
├── style.css
├── script.js
└── books/
    └── dom-casmurro/
        ├── 1.mp3
        ├── 2.mp3
        ├── ...
        └── 10.mp3
```

---

## 📥 Como clonar o projeto

No terminal:

```bash
git clone https://github.com/SEU_USUARIO/NOME_DO_REPOSITORIO.git
```

Entre na pasta do projeto:

```bash
cd Projeto_Audiobook
```

---

## ▶️ Como rodar localmente

Este projeto **não utiliza backend**.

### Forma recomendada

Abra o projeto com um servidor local (Live Server):

1. Abra o projeto no VS Code
2. Clique com o botão direito em `index.html`
3. Selecione **“Open with Live Server”**

> O uso de servidor local evita problemas de carregamento dos arquivos de áudio.

---

## 🛠️ Tecnologias utilizadas

* HTML5
* CSS3
* JavaScript (Vanilla JS)
* API nativa de áudio (`HTMLAudioElement`)
* Bootstrap Icons (para ícones de controle)

---

## 🧠 Como o projeto funciona

* Os capítulos são numerados sequencialmente (`1.mp3`, `2.mp3`, etc.)
* O JavaScript controla o estado do player (`play` / `pause`)
* Ao avançar ou voltar, o `src` do áudio é atualizado dinamicamente
* O nome do capítulo exibido acompanha o capítulo atual
* Ao chegar ao último capítulo, o player retorna ao primeiro

---

## 📌 Próximas melhorias (ideias)

* Barra de progresso do áudio
* Controle de volume
* Marcar capítulo favorito
* Salvar último capítulo ouvido (localStorage)
* Interface responsiva para mobile

---

## 📄 Observação

Este projeto foi desenvolvido com foco em **aprendizado de manipulação de áudio no JavaScript**, controle de estado, eventos do DOM e organização de arquivos estáticos.

