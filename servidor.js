// Servidor simples para ver a loja no próprio computador: npm run dev
const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const PASTA = __dirname;
const TIPOS = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon'
};
let porta = Number(process.env.PORT) || 3000;
const ultimaPorta = porta + 20;

const servidor = http.createServer((req, res) => {
  let caminho;
  try {
    caminho = decodeURIComponent(req.url.split('?')[0]);
  } catch {
    caminho = '/404';
  }
  if (caminho.endsWith('/')) caminho += 'index.html';
  const arquivo = path.join(PASTA, caminho);
  const oculto = caminho.split('/').some((parte) => parte.startsWith('.'));
  const negar = () => {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Arquivo não encontrado');
  };
  if (oculto || !arquivo.startsWith(PASTA + path.sep)) return negar();
  fs.readFile(arquivo, (erro, dados) => {
    if (erro) return negar();
    const tipo = TIPOS[path.extname(arquivo).toLowerCase()] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': tipo, 'Cache-Control': 'no-store' });
    res.end(dados);
  });
});

servidor.on('error', (erro) => {
  if (erro.code !== 'EADDRINUSE' || porta >= ultimaPorta) throw erro;
  porta += 1;
  servidor.listen(porta, '127.0.0.1');
});

servidor.on('listening', () => {
  const endereco = `http://localhost:${porta}`;
  console.log(`\nLoja aberta em ${endereco}\nPara parar, aperte Ctrl+C.\n`);
  if (process.platform === 'darwin' && !process.env.SEM_NAVEGADOR) spawn('open', [endereco]);
});

servidor.listen(porta, '127.0.0.1');
