// Produtos, preços (em reais) e tamanhos de EXEMPLO.
// Só aparecem enquanto o banco de dados não estiver ligado em js/config.js.
// precoAntigo é opcional: só use se o par já foi vendido por esse preço.
const PRODUTOS_EXEMPLO = [
  {
    "id": "lv-af1",
    "nome": "Air Force 1 Low",
    "colab": "Nike x Louis Vuitton",
    "marca": "Nike",
    "cano": "baixo",
    "preco": 9800,
    "precoAntigo": 11400,
    "destaque": true,
    "tamanhos": [
      "41",
      "42",
      "43"
    ],
    "fundo": "#f1e4cd",
    "cores": {
      "base": "#c79a63",
      "reforco": "#6b4426",
      "detalhe": "#e9d3ae",
      "cadarco": "#ffffff",
      "sola": "#f7f3ea",
      "solado": "#6b4426",
      "textura": "url(#pchk)"
    }
  },
  {
    "id": "dior-aj1",
    "nome": "Air Jordan 1 High",
    "colab": "Jordan x Dior",
    "marca": "Jordan",
    "cano": "alto",
    "preco": 11500,
    "destaque": true,
    "tamanhos": [
      "42",
      "44"
    ],
    "fundo": "#dfe5ea",
    "cores": {
      "base": "#ffffff",
      "reforco": "#a9b4c0",
      "detalhe": "#ffffff",
      "cadarco": "#a9b4c0",
      "sola": "#ffffff",
      "solado": "#b9c6d2",
      "textura": "url(#pdot)"
    }
  },
  {
    "id": "ts-aj1",
    "nome": "Air Jordan 1 Low",
    "colab": "Jordan x Travis Scott",
    "marca": "Jordan",
    "cano": "baixo",
    "preco": 2100,
    "precoAntigo": 2450,
    "destaque": true,
    "tamanhos": [
      "39",
      "40",
      "41",
      "42",
      "43"
    ],
    "fundo": "#e2d6c5",
    "cores": {
      "base": "#f3ead9",
      "reforco": "#6b4a35",
      "detalhe": "#1c1a19",
      "cadarco": "#f3ead9",
      "sola": "#f3ead9",
      "solado": "#6b4a35",
      "textura": "#f3ead9"
    }
  },
  {
    "id": "ow-aj1",
    "nome": "Air Jordan 1 “Chicago”",
    "colab": "Jordan x Off-White",
    "marca": "Jordan",
    "cano": "alto",
    "preco": 7900,
    "tamanhos": [
      "40",
      "42",
      "43"
    ],
    "fundo": "#f3d5d2",
    "cores": {
      "base": "#ffffff",
      "reforco": "#c8202c",
      "detalhe": "#ffffff",
      "cadarco": "#ffffff",
      "sola": "#ffffff",
      "solado": "#c8202c",
      "textura": "#15151a"
    }
  },
  {
    "id": "bj-dunk",
    "nome": "SB Dunk Low “Chunky Dunky”",
    "colab": "Nike x Ben & Jerry’s",
    "marca": "Nike",
    "cano": "baixo",
    "preco": 2400,
    "precoAntigo": 2800,
    "destaque": true,
    "tamanhos": [
      "41",
      "42",
      "44"
    ],
    "fundo": "#cfe8f5",
    "cores": {
      "base": "#ffffff",
      "reforco": "#3aa0d8",
      "detalhe": "#f7c92e",
      "cadarco": "#ffffff",
      "sola": "#ffffff",
      "solado": "#5ea83c",
      "textura": "url(#pcow)"
    }
  },
  {
    "id": "tif-af1",
    "nome": "Air Force 1 Low “1837”",
    "colab": "Nike x Tiffany & Co.",
    "marca": "Nike",
    "cano": "baixo",
    "preco": 1900,
    "precoAntigo": 2190,
    "destaque": true,
    "tamanhos": [
      "40",
      "41",
      "42",
      "43"
    ],
    "fundo": "#c9ece7",
    "cores": {
      "base": "#1b1b1d",
      "reforco": "#1b1b1d",
      "detalhe": "#1b1b1d",
      "cadarco": "#74d1c6",
      "sola": "#1b1b1d",
      "solado": "#1b1b1d",
      "textura": "#74d1c6"
    }
  },
  {
    "id": "gucci-gaz",
    "nome": "Gazelle",
    "colab": "adidas x Gucci",
    "marca": "adidas",
    "cano": "baixo",
    "preco": 1350,
    "precoAntigo": 1590,
    "tamanhos": [
      "38",
      "39",
      "40",
      "41"
    ],
    "fundo": "#d3e2d8",
    "cores": {
      "base": "#1f5a43",
      "reforco": "#1f5a43",
      "detalhe": "#b5232f",
      "cadarco": "#f4ead2",
      "sola": "#f4ead2",
      "solado": "#b98a52",
      "textura": "url(#pdot)"
    }
  },
  {
    "id": "prada-ss",
    "nome": "Superstar",
    "colab": "adidas x Prada",
    "marca": "adidas",
    "cano": "baixo",
    "preco": 890,
    "tamanhos": [
      "39",
      "41",
      "42",
      "43",
      "44"
    ],
    "fundo": "#e6e6e6",
    "cores": {
      "base": "#ffffff",
      "reforco": "#ececec",
      "detalhe": "#ffffff",
      "cadarco": "#ffffff",
      "sola": "#ffffff",
      "solado": "#dcdcdc",
      "textura": "#17171a"
    }
  },
  {
    "id": "ald-550",
    "nome": "550",
    "colab": "New Balance x Aimé Leon Dore",
    "marca": "New Balance",
    "cano": "baixo",
    "preco": 1490,
    "precoAntigo": 1690,
    "tamanhos": [
      "38",
      "39",
      "41",
      "42"
    ],
    "fundo": "#e4e9e2",
    "cores": {
      "base": "#fbfaf5",
      "reforco": "#e6e4da",
      "detalhe": "#1f6b4a",
      "cadarco": "#ffffff",
      "sola": "#f6f2e6",
      "solado": "#1f6b4a",
      "textura": "#d9e4dc"
    }
  },
  {
    "id": "jjj-kayano",
    "nome": "Gel-Kayano 14",
    "colab": "Asics x JJJJound",
    "marca": "Asics",
    "cano": "baixo",
    "preco": 1790,
    "tamanhos": [
      "40",
      "41",
      "43",
      "44"
    ],
    "fundo": "#e3e6ea",
    "cores": {
      "base": "#eef0f1",
      "reforco": "#b8bec4",
      "detalhe": "#d5d9dc",
      "cadarco": "#ffffff",
      "sola": "#ffffff",
      "solado": "#3c4248",
      "textura": "url(#pdot)"
    }
  }
];

const TAMANHOS = ["38", "39", "40", "41", "42", "43", "44"];
