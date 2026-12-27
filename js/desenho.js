// Desenha o tênis de exemplo em SVG. Troque por fotos reais quando tiver os pares (veja o README).
const PADROES_SVG = `<svg width="0" height="0" aria-hidden="true" style="position: absolute"><defs>
<pattern id="pchk" width="26" height="26" patternUnits="userSpaceOnUse"><rect width="26" height="26" fill="#c79a63"></rect><rect width="13" height="13" fill="#8a5d36"></rect><rect x="13" y="13" width="13" height="13" fill="#8a5d36"></rect></pattern>
<pattern id="pdot" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#8f9ca9"></rect><circle cx="4" cy="4" r="2.4" fill="#ffffffaa"></circle><circle cx="12" cy="12" r="2.4" fill="#ffffffaa"></circle></pattern>
<pattern id="pcow" width="90" height="70" patternUnits="userSpaceOnUse"><rect width="90" height="70" fill="#ffffff"></rect><path d="M8 12 C24 0 44 10 38 26 C30 42 6 34 8 12 Z M56 38 C72 28 90 44 78 58 C64 70 46 56 56 38 Z" fill="#17171a"></path></pattern>
</defs></svg>`;

const FORMAS = {
  baixo: {
    "lingua": "M232 116 L252 60 C260 46 296 46 306 62 L332 112 Z",
    "cano": "M0 0",
    "forro": "M108 104 C134 118 160 132 194 130 C222 128 238 112 252 92 L244 84 C226 104 208 114 188 112 C158 112 130 104 112 94 Z"
},
  alto: {
    "lingua": "M222 114 L240 24 C247 8 290 8 298 24 L334 112 Z",
    "cano": "M80 130 C70 92 70 58 78 30 C118 18 184 20 230 32 C238 62 246 84 262 104 C240 146 190 150 150 140 C124 134 98 128 80 130 Z",
    "forro": "M78 30 C118 18 184 20 230 32 L228 25 C184 11 118 9 80 22 Z"
}
};

function desenharTenis(produto) {
  const p = { ...produto.cores, ...FORMAS[produto.cano] };
  const alt = escapar(`Ilustração do tênis ${produto.colab} ${produto.nome}`);
  return `<svg viewBox="0 0 620 330" role="img" aria-label="${alt}">
<ellipse cx="312" cy="308" rx="262" ry="11" fill="#000000" opacity="0.16"></ellipse>
<path d="${p.lingua}" fill="${p.detalhe}" stroke="#00000030" stroke-width="2"></path>
<path d="${p.cano}" fill="${p.reforco}" stroke="#00000030" stroke-width="2"></path>
<path d="M70 254 C60 210 64 160 78 116 C82 102 94 98 108 104 C134 118 160 132 194 130 C222 128 238 112 252 92 L318 92 C356 138 408 166 462 182 C522 198 554 220 554 254 Z" fill="${p.base}"></path>
<path d="${p.forro}" fill="#3a3532"></path>
<path d="M196 254 C206 214 238 186 284 172 C330 190 380 204 424 206 C404 218 394 236 392 254 Z" fill="${p.textura}"></path>
<path d="M196 254 C206 214 238 186 284 172" fill="none" stroke="#00000038" stroke-width="2.5" stroke-dasharray="6 4"></path>
<path d="M70 254 C60 210 64 160 78 116 C82 102 94 98 108 104 C126 114 142 122 158 127 C172 168 174 214 162 254 Z" fill="${p.reforco}"></path>
<path d="M150 128 C163 168 165 214 153 254" fill="none" stroke="#ffffff66" stroke-width="2" stroke-dasharray="6 4"></path>
<path d="M392 254 C396 222 420 202 462 186 C522 200 554 222 554 254 Z" fill="${p.reforco}"></path>
<path d="M402 254 C407 229 428 211 464 197 C478 200 490 204 500 208" fill="none" stroke="#ffffff66" stroke-width="2" stroke-dasharray="6 4"></path>
<path d="M240 108 C246 102 249 97 252 92 L318 92 C356 138 408 166 462 182 L438 204 C372 196 300 168 262 134 Z" fill="${p.detalhe}" stroke="#00000030" stroke-width="2"></path>
<g stroke="#00000066" stroke-width="13" stroke-linecap="round"><path d="M274 124 L322 103"></path><path d="M298 143 L345 123"></path><path d="M325 159 L370 141"></path><path d="M354 173 L397 157"></path><path d="M385 185 L425 171"></path></g>
<g stroke="${p.cadarco}" stroke-width="10" stroke-linecap="round"><path d="M274 122 L322 101"></path><path d="M298 141 L345 121"></path><path d="M325 157 L370 139"></path><path d="M354 171 L397 155"></path><path d="M385 183 L425 169"></path></g>
<path d="M70 254 C66 236 65 222 65 208 C200 236 430 236 548 228 C552 236 554 244 554 254 Z" fill="#000000" opacity="0.10"></path>
<path d="M60 250 C54 284 60 300 84 302 L508 302 C552 302 572 288 568 262 C566 250 558 246 546 246 C400 254 200 254 74 246 C66 245 61 246 60 250 Z" fill="${p.sola}"></path>
<path d="M64 262 C200 268 420 268 566 260" fill="none" stroke="#00000030" stroke-width="2" stroke-dasharray="7 5"></path>
<path d="M58 286 C60 299 68 304 84 304 L508 304 C544 304 562 296 567 280 C540 290 520 290 500 290 L96 290 C76 290 66 290 58 286 Z" fill="${p.solado}"></path>
</svg>`;
}
