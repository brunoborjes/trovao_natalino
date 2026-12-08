# 🎄 Natal Solidário — Trovão Natalino

Landing page desenvolvida para a campanha solidária de Natal do **Trovão Natalino** ([@fus.catrovaoazul](https://www.instagram.com/fus.catrovaoazul)), projeto dedicado a arrecadar fundos via vaquinha on-line para a compra e distribuição de doces às crianças com um Fusca azul caracterizado para o Natal.

---

## ✨ Funcionalidades e Experiência

- **Voo do Fusca Trenó (100% Vetorial + Canvas):** Animação em curva de Bézier com ilustração SVG exclusiva do Fusca azul iluminado, bagageiro repleto de doces, rastro de poeira dourada e chuva de estrelas finas caindo suavemente sobre o título principal.
- **Atmosfera Natalina Imersiva:** Céu noturno em camadas, iluminação ambiente interativa que acompanha o cursor, cartões translúcidos (*glassmorphism*) com brilho especular, neve em dois planos de profundidade e decorações laterais vetoriais em silhueta.
- **Trilha Sonora Livre de Direitos (Web Audio API):** Caixinha de música sintetizada nativamente no navegador (*Jingle Bells* em timbre de celesta), sem dependência de arquivos externos de áudio, com loop contínuo e persistência de estado (`localStorage`/`sessionStorage`).
- **Doação Livre:** Estrutura focada na conversão para a vaquinha on-line oficial sem valores mínimos estipulados.
- **Integração com Instagram:** Seção dedicada ao diário de bordo da campanha (`@fus.catrovaoazul`) para acompanhar a preparação do carro, a compra dos doces e os registros das entregas.
- **Totalmente Responsivo:** Adaptação fluida para desktop, tablets e smartphones, ocultando elementos laterais decorativos em telas menores para preservar a legibilidade.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5** (estrutura semântica e ilustrações SVG inline)
- **CSS3** (variáveis customizadas, animações `@keyframes`, `backdrop-filter` e layout responsivo)
- **JavaScript Vanilla (ES6+)** (`HTML5 Canvas`, `IntersectionObserver` e `Web Audio API`)

---

## 📁 Estrutura de Arquivos

```text
├── index.html      # Estrutura principal, textos da campanha e SVGs vetoriais
├── style.css       # Identidade visual, responsividade e animações CSS
├── script.js       # Neve, trajetória do Fusca, partículas e sintetizador de áudio
└── README.md       # Documentação do projeto
