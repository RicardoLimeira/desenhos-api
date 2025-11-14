🎨 README.md — Projeto Front-End | API de Desenhos (Anos 90/2000)
# 🌟 Projeto Front-End | Consumo de API de Desenhos (Anos 90/2000)

Este projeto foi desenvolvido como parte de um desafio acadêmico, cujo objetivo é criar uma aplicação **Front-End completa**, utilizando exclusivamente:

- **HTML**
- **CSS**
- **JavaScript (Fetch API)**

A aplicação consome dados em tempo real de uma **API pública de desenhos animados**, gerando **cards dinâmicos** com informações dos personagens.

---

## 🚀 Objetivo do Projeto

O objetivo é demonstrar:
- Consumo de dados reais via **Fetch API**
- Manipulação do DOM (**createElement**, **appendChild**, etc.)
- Estruturação de uma interface visual organizada
- Criação de cards totalmente dinâmicos (Nada estático no HTML)
- Uso de APIs públicas gratuitas relacionadas a desenhos/animês

---

## 🎯 Funcionalidades

✔ Consumo de uma API pública relacionada a desenhos  
✔ Exibição automática dos personagens  
✔ Cards gerados dinamicamente com JavaScript  
✔ Cada card exibe:
- 🖼 **Imagem**
- 🧍 **Nome**
- 📌 **Status/descrição extra** (dependendo da API)

✔ Layout estilizado com HTML + CSS puro  
✔ Página completamente responsiva  

---

## 🧩 API Utilizada

Exemplo (caso você tenha usado Rick and Morty):

**Rick and Morty API**  
Endpoint utilizado:  


https://rickandmortyapi.com/api/character


- Gratuita ✔  
- Não precisa de token ✔  
- Resposta em JSON ✔  
- Fácil de consumir ✔  

Você pode alterar aqui conforme a API que escolheu.

---

## 🛠 Tecnologias Utilizadas

| Tecnologia | Uso |
|-----------|------|
| **HTML5** | Estrutura da página |
| **CSS3** | Estilização e layout |
| **JavaScript (ES6+)** | Lógica, Fetch API e criação dos cards |
| **Fetch API** | Requisição assíncrona |
| **DOM Manipulation** | Criação dinâmica dos elementos |

---

## 📂 Estrutura do Projeto



📁 projeto-api-desenhos
│── app.js
│── index.html
│── README.md
└── styles.css



---

## 📸 Demonstração

<img width="1875" height="866" alt="Captura de tela 2025-11-14 174741" src="https://github.com/user-attachments/assets/6d952228-df8a-4e27-a7eb-9c7873e1b8a3" />

---

## 🔧 Como Rodar o Projeto

1. Clone o repositório:
```bash
git clone https://github.com/SEU-USUARIO/NOME-DO-PROJETO.git


Entre no diretório:

cd NOME-DO-PROJETO


Abra o arquivo index.html no navegador
➡ ou
Use o Live Server (recomendado)

*📡 Explicação Técnica (Resumo)
🔹 Consumo da API
fetch("https://rickandmortyapi.com/api/character")
  .then(response => response.json())
  .then(data => {
      // criação dos cards
  })
  .catch(error => console.error("Erro:", error));

*🔹 Criação dos Cards (DOM)
const card = document.createElement("div");
const img = document.createElement("img");
const name = document.createElement("h2");

img.src = personagem.image;
name.textContent = personagem.name;

card.appendChild(img);
card.appendChild(name);
container.appendChild(card);

*📜 Licença

Este projeto é apenas para fins educacionais e acadêmicos.
Sinta-se à vontade para estudar, modificar e reutilizar.

👨‍💻 Desenvolvido por

Ricardo Limeira
💼 Projeto Front-End / Consumo de API
📍 Brasil
