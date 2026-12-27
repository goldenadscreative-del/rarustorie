// Ilustração do banner da página Sobre. Não é a foto de um lugar real.
function desenharShowroom(produtos) {
  const pares = produtos.slice(0, 12);
  const nichos = pares.map((p, i) => {
    const x = 500 + (i % 4) * 152;
    const y = 118 + Math.floor(i / 4) * 124;
    return `<rect x="${x}" y="${y}" width="140" height="112" fill="#f3e7d3"></rect>
<rect x="${x}" y="${y}" width="140" height="46" fill="url(#luz)"></rect>
<svg x="${x + 14}" y="${y + 40}" width="112" height="66" viewBox="0 0 620 330">${desenharTenis(p)}</svg>`;
  }).join('');
  const janela = (x) => `<path d="M${x} 470 V210 a80 80 0 0 1 160 0 V470 Z" fill="#dbe6ea"></path>
<path d="M${x} 470 V400 q40 -34 80 -10 t80 -14 V470 Z" fill="#a9b89f"></path>
<path d="M${x + 80} 130 V470 M${x} 250 H${x + 160} M${x} 360 H${x + 160}" stroke="#2b2622" stroke-width="4"></path>
<path d="M${x} 470 V210 a80 80 0 0 1 160 0 V470 Z" fill="none" stroke="#2b2622" stroke-width="7"></path>
<path d="M${x + 10} 560 h150 l110 140 h-190 Z" fill="#ffffff" opacity="0.16"></path>`;
  const pendente = (x) => `<path d="M${x} 0 V74" stroke="#2b2622" stroke-width="3"></path><circle cx="${x}" cy="90" r="19" fill="#fff6e0"></circle><circle cx="${x}" cy="90" r="44" fill="#fff6e0" opacity="0.22"></circle>`;
  return `<svg class="showroom" viewBox="0 0 1600 700" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Ilustração de um escritório elegante com uma parede de tênis raros">
<defs><linearGradient id="luz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"></stop><stop offset="1" stop-color="#ffffff" stop-opacity="0"></stop></linearGradient>
<linearGradient id="parede" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e9dece"></stop><stop offset="1" stop-color="#cfbda5"></stop></linearGradient></defs>
<rect width="1600" height="560" fill="url(#parede)"></rect>
<rect y="552" width="1600" height="148" fill="#8d6d52"></rect>
<path d="M0 590 H1600 M0 640 H1600 M200 552 L120 700 M520 552 L480 700 M800 552 V700 M1080 552 L1120 700 M1400 552 L1480 700" stroke="#7a5c44" stroke-width="2"></path>
<rect y="540" width="1600" height="13" fill="#f4ecdf"></rect>
${janela(60)}${janela(270)}
<rect x="484" y="102" width="628" height="450" fill="#3b2a20"></rect>
${nichos}
<rect x="500" y="490" width="596" height="50" fill="#4c382b"></rect><path d="M649 490 V540 M798 490 V540 M947 490 V540" stroke="#3b2a20" stroke-width="3"></path>
<text x="1335" y="236" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="92" fill="#2b2622">${escapar(CONFIG.marca.toUpperCase())}</text>
<ellipse cx="800" cy="654" rx="420" ry="34" fill="#e8dccb"></ellipse>
<path d="M1190 440 q0 -26 26 -26 h250 q26 0 26 26 v72 h-302 Z" fill="#5b2023"></path><rect x="1166" y="484" width="350" height="62" rx="16" fill="#6f282b"></rect><path d="M1341 486 V544" stroke="#5b2023" stroke-width="3"></path><path d="M1190 546 v24 M1492 546 v24" stroke="#2b2622" stroke-width="7"></path>
<rect x="560" y="566" width="480" height="17" rx="3" fill="#f7f1e7"></rect><path d="M600 583 V656 M1000 583 V656" stroke="#2b2622" stroke-width="8"></path>
<rect x="600" y="528" width="96" height="38" fill="#c9722f"></rect><rect x="594" y="520" width="108" height="13" fill="#b16227"></rect>
<rect x="722" y="554" width="104" height="12" fill="#2b2622"></rect><rect x="730" y="543" width="90" height="11" fill="#d7c4a8"></rect>
${pares[0] ? `<svg x="856" y="490" width="146" height="80" viewBox="0 0 620 330">${desenharTenis(pares[0])}</svg>` : ''}
<path d="M1540 470 q-46 -70 -26 -150 q34 60 30 150 q4 -110 50 -160 q10 90 -42 160 Z" fill="#5c6b46"></path><path d="M1512 470 h64 l-9 90 h-46 Z" fill="#f4ecdf"></path>
${pendente(700)}${pendente(800)}${pendente(900)}
</svg>`;
}
