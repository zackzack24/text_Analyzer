// ── Samples ───────────────────────────────────────────────────────────────────

const SAMPLES = {
  review:
    "O produto chegou antes do prazo e a qualidade é incrível! Estou muito feliz com a compra. O atendimento foi excelente e o pacote veio bem protegido. Com certeza vou comprar novamente. Recomendo muito para todos os amigos!",
  article:
    "Node.js é um ambiente de execução JavaScript construído sobre o motor V8 do Chrome. Ele permite executar código JavaScript no servidor, fora do navegador. Com sua arquitetura orientada a eventos e não-bloqueante, o Node.js é eficiente e adequado para aplicações de dados em tempo real que rodam em dispositivos distribuídos. Desde seu lançamento em 2009, o ecossistema cresceu enormemente.",
  negative:
    "Péssima experiência! O produto chegou quebrado e o atendimento foi horrível. Fiquei esperando uma semana por uma resposta que nunca veio. Estou muito insatisfeito e com raiva dessa situação terrível. Não recomendo de forma alguma para ninguém.",
};

// ── Word Lists ────────────────────────────────────────────────────────────────

const STOP_WORDS = new Set([
  "a","o","e","de","do","da","em","que","um","uma","os","as","no","na","com",
  "por","para","ao","dos","das","se","foi","são","está","não","mais","mas",
  "seu","sua","ele","ela","eu","the","is","in","it","of","and","to","an","for",
  "on","with","as","at","by","from","or","but","are","was","this","that","they",
]);

const POS_WORDS = [
  "bom","boa","ótimo","ótima","excelente","incrível","feliz","amor","amei",
  "adoro","adorei","maravilhoso","maravilhosa","perfeito","perfeita",
  "recomendo","satisfeito","satisfeita","alegre","lindo","linda","rápido",
  "rápida","ágil","top","good","great","excellent","amazing","happy","love",
  "wonderful","fantastic","awesome",
];

const NEG_WORDS = [
  "ruim","péssimo","péssima","horrível","triste","ódio","odeio","terrível",
  "insatisfeito","insatisfeita","raiva","irritado","irritada","quebrado",
  "quebrada","bad","terrible","awful","hate","horrible","sad","worst",
  "broken","disappointed",
];

// ── Helpers ───────────────────────────────────────────────────────────────────

function cleanWord(word) {
  return word.toLowerCase().replace(/[^a-záéíóúãõâêîôûç]/g, "");
}

function getTopWords(words) {
  const freq = {};
  words.forEach((w) => {
    const c = cleanWord(w);
    if (c.length > 2 && !STOP_WORDS.has(c)) {
      freq[c] = (freq[c] || 0) + 1;
    }
  });
  return Object.entries(freq).sort((a, b) => b[1] - a[1]).slice(0, 5);
}

function getSentiment(words) {
  let ps = 0, ns = 0;
  words.forEach((w) => {
    const c = cleanWord(w);
    if (POS_WORDS.includes(c)) ps++;
    if (NEG_WORDS.includes(c)) ns++;
  });
  const total = ps + ns || 1;
  const sentiment = ps > ns ? "positive" : ns > ps ? "negative" : "neutral";
  const pct =
    sentiment === "positive"
      ? Math.round((ps / total) * 100)
      : sentiment === "negative"
      ? Math.round((ns / total) * 100)
      : 50;
  return { sentiment, pct };
}

// ── UI Updates ────────────────────────────────────────────────────────────────

function updateCount() {
  const v = document.getElementById("input").value;
  document.getElementById("char-count").textContent = v.length + " caracteres";
}

function loadSample(key) {
  document.getElementById("input").value = SAMPLES[key];
  updateCount();
  analyze();
}

function clearAll() {
  document.getElementById("input").value = "";
  updateCount();
  document.getElementById("empty-state").style.display = "flex";
  document.getElementById("results-content").style.display = "none";
}

// ── Core Analysis ─────────────────────────────────────────────────────────────

function analyze() {
  const text = document.getElementById("input").value.trim();
  if (!text) return;

  const words     = text.split(/\s+/).filter(Boolean);
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  const chars     = text.length;
  const readMin   = Math.max(1, Math.ceil(words.length / 200));

  const topWords = getTopWords(words);
  const maxFreq  = topWords[0]?.[1] || 1;

  const { sentiment, pct } = getSentiment(words);

  const SENT_LABELS = { positive: "positivo", negative: "negativo", neutral: "neutro" };
  const SENT_COLORS = {
    positive: "var(--accent)",
    negative: "var(--danger)",
    neutral:  "var(--muted)",
  };

  // Show results
  document.getElementById("empty-state").style.display = "none";
  const el = document.getElementById("results-content");
  el.style.display = "flex";

  el.innerHTML = `
    <div class="stats-grid">
      <div class="stat-card c1">
        <div class="lbl">Palavras</div>
        <div class="val">${words.length}</div>
      </div>
      <div class="stat-card c2">
        <div class="lbl">Caracteres</div>
        <div class="val">${chars}</div>
      </div>
      <div class="stat-card c3">
        <div class="lbl">Frases</div>
        <div class="val">${sentences.length}</div>
      </div>
      <div class="stat-card c4">
        <div class="lbl">Leitura</div>
        <div class="val">${readMin}<span style="font-size:13px;color:var(--muted)"> min</span></div>
      </div>
    </div>

    <div class="sentiment-block">
      <div class="lbl">Sentimento</div>
      <div class="bar-wrap">
        <div class="bar-fill" style="width:${pct}%; background:${SENT_COLORS[sentiment]}"></div>
      </div>
      <div class="sent-row">
        <span style="color:${SENT_COLORS[sentiment]}">${SENT_LABELS[sentiment]}</span>
        <span class="sent-pct">${pct}%</span>
      </div>
    </div>

    <div class="top-words-block">
      <div class="lbl">Palavras mais usadas</div>
      ${
        topWords.length === 0
          ? '<p style="font-size:13px;color:var(--muted)">Texto muito curto.</p>'
          : topWords
              .map(
                ([word, count]) => `
                <div class="word-row">
                  <span class="word-name">${word}</span>
                  <div class="word-bar-wrap">
                    <div class="word-bar" style="width:${Math.round((count / maxFreq) * 100)}%"></div>
                  </div>
                  <span class="word-count">${count}x</span>
                </div>`
              )
              .join("")
      }
    </div>
  `;
}

// ── Event Listeners ───────────────────────────────────────────────────────────

document.getElementById("input").addEventListener("input", updateCount);

// Auto-analyze while typing (debounced 400ms)
let debounceTimer;
document.getElementById("input").addEventListener("input", () => {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    if (document.getElementById("input").value.trim().length > 10) analyze();
  }, 400);
});

// Ctrl + Enter to analyze manually
document.getElementById("input").addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === "Enter") analyze();
});
