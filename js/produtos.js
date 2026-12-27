// Produtos, preços (em reais) e tamanhos de EXEMPLO.
// Só aparecem enquanto o banco de dados não estiver ligado em js/config.js.
// precoAntigo é opcional: só use se o par já foi vendido por esse preço.
const PRODUTOS_EXEMPLO = [
  {
    "id": "ye-red",
    "nome": "Air Yeezy 2 “Red October”",
    "colab": "Nike x Kanye West",
    "marca": "Nike",
    "cano": "alto",
    "preco": 78000,
    "destaque": true,
    "tamanhos": [
      "41",
      "42"
    ],
    "fundo": "#f0d3d0",
    "cores": {
      "base": "#c4161c",
      "reforco": "#a80f16",
      "detalhe": "#c4161c",
      "cadarco": "#d8232a",
      "sola": "#c4161c",
      "solado": "#a80f16",
      "textura": "#8f0c12"
    }
  },
  {
    "id": "lv-af1",
    "nome": "Air Force 1 Low",
    "colab": "Nike x Louis Vuitton",
    "marca": "Nike",
    "cano": "baixo",
    "preco": 48000,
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
    "preco": 65000,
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
    "id": "ow-aj1",
    "nome": "Air Jordan 1 “Chicago”",
    "colab": "Jordan x Off-White",
    "marca": "Jordan",
    "cano": "alto",
    "preco": 42000,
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
    "id": "ts-aj1",
    "nome": "Air Jordan 1 Low",
    "colab": "Jordan x Travis Scott",
    "marca": "Jordan",
    "cano": "baixo",
    "preco": 12000,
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
    "id": "lv-don",
    "nome": "Don",
    "colab": "Louis Vuitton x Kanye West",
    "marca": "Louis Vuitton",
    "cano": "alto",
    "preco": 45000,
    "tamanhos": [
      "41",
      "43"
    ],
    "fundo": "#eadfd3",
    "cores": {
      "base": "#efe6d8",
      "reforco": "#b08a5e",
      "detalhe": "#efe6d8",
      "cadarco": "#ffffff",
      "sola": "#ffffff",
      "solado": "#b08a5e",
      "textura": "#e3d3bb"
    }
  },
  {
    "id": "ye-zen",
    "nome": "Air Yeezy 1 “Zen Grey”",
    "colab": "Nike x Kanye West",
    "marca": "Nike",
    "cano": "alto",
    "preco": 35000,
    "tamanhos": [
      "42",
      "43"
    ],
    "fundo": "#e4e2dd",
    "cores": {
      "base": "#b9b6ae",
      "reforco": "#8f8c86",
      "detalhe": "#d6d3cb",
      "cadarco": "#e9e6de",
      "sola": "#e9e6de",
      "solado": "#f0b7bd",
      "textura": "#77746f"
    }
  },
  {
    "id": "tif-af1",
    "nome": "Air Force 1 Low “1837”",
    "colab": "Nike x Tiffany & Co.",
    "marca": "Nike",
    "cano": "baixo",
    "preco": 9500,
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
    "id": "ts-frag",
    "nome": "Air Jordan 1 High",
    "colab": "Jordan x Travis Scott x Fragment",
    "marca": "Jordan",
    "cano": "alto",
    "preco": 24000,
    "tamanhos": [
      "40",
      "42",
      "44"
    ],
    "fundo": "#d6dff0",
    "cores": {
      "base": "#ffffff",
      "reforco": "#1f4fa3",
      "detalhe": "#17171a",
      "cadarco": "#ffffff",
      "sola": "#f6f1e4",
      "solado": "#1f4fa3",
      "textura": "#17171a"
    }
  },
  {
    "id": "bj-dunk",
    "nome": "SB Dunk Low “Chunky Dunky”",
    "colab": "Nike x Ben & Jerry’s",
    "marca": "Nike",
    "cano": "baixo",
    "preco": 15000,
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
    "id": "gucci-gaz",
    "nome": "Gazelle",
    "colab": "adidas x Gucci",
    "marca": "adidas",
    "cano": "baixo",
    "preco": 7500,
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
    "preco": 6900,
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
  }
];

const TAMANHOS = ["38", "39", "40", "41", "42", "43", "44"];
