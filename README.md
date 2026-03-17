# Text Analyzer

Ferramenta de análise de texto que roda 100% no navegador — sem servidor, sem instalação, sem dependências.

![html](https://img.shields.io/badge/HTML-5-orange) ![css](https://img.shields.io/badge/CSS-3-blue) ![js](https://img.shields.io/badge/JavaScript-ES6-yellow)

## Funcionalidades

- **Contagem** de palavras, caracteres, frases e tempo de leitura estimado
- **Análise de sentimento** com barra visual (positivo / negativo / neutro)
- **Top 5 palavras** mais usadas no texto (com gráfico de barras)
- **Análise em tempo real** conforme o usuário digita (debounce de 400ms)
- **Textos de exemplo** para testar rapidamente
- **Atalho** `Ctrl + Enter` para analisar manualmente
- Totalmente **responsivo** para mobile

## Estrutura do projeto

```
text-analyzer/
├── index.html   — marcação HTML
├── style.css    — todos os estilos
├── script.js    — toda a lógica de análise
└── README.md
```

## 🚀 Como usar

Não precisa instalar nada. Basta abrir o `index.html` no navegador:

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/text-analyzer.git

# Entre na pasta
cd text-analyzer

# Abra no navegador
open index.html          # macOS
start index.html         # Windows
xdg-open index.html      # Linux
```

Ou simplesmente **baixe o repositório como ZIP** e abra o `index.html`.

## 🧠 Como funciona

Toda a análise é feita em JavaScript puro no próprio navegador:

- **Contagem de palavras** — divide o texto por espaços e filtra tokens vazios
- **Contagem de frases** — divide por `.`, `!` e `?`
- **Tempo de leitura** — divide a contagem de palavras por 200 (média de leitura humana)
- **Sentimento** — compara as palavras do texto contra duas listas: positivas e negativas (suporte a português e inglês)
- **Top palavras** — frequência de cada palavra ignorando _stop words_ (artigos, preposições, etc.)

## 🛠 Tecnologias

| Tecnologia | Uso |
|---|---|
| HTML5 | Estrutura da página |
| CSS3 | Estilo, layout grid, animações |
| JavaScript ES6+ | Lógica de análise, DOM, eventos |
| Google Fonts | Tipografia (DM Sans + DM Mono) |

Nenhuma biblioteca externa. Nenhum framework. Nenhum `npm install`.

## 📱 Compatibilidade

Funciona em qualquer navegador moderno: Chrome, Firefox, Safari, Edge.

## 📄 Licença

MIT — use, modifique e distribua à vontade.

