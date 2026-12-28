// Produtos, preços (em reais) e tamanhos de EXEMPLO.
// Só aparecem enquanto o banco de dados não estiver ligado em js/config.js.
// precoAntigo é opcional: só use se o par já foi vendido por esse preço.
const PRODUTOS_EXEMPLO = [
  {
    "id": "air-yeezy",
    "nome": "Air Yeezy “Net Tan”",
    "colab": "Nike x Kanye West",
    "marca": "Nike",
    "cano": "alto",
    "preco": 24900,
    "tamanhos": [
      "41",
      "42",
      "43"
    ],
    "fundo": "#eee3d3",
    "cores": {
      "base": "#c9a27a",
      "reforco": "#b98d63",
      "detalhe": "#d8c7ad",
      "cadarco": "#c9b79a",
      "sola": "#eef0e2",
      "solado": "#8b8a88",
      "textura": "#d8c7ad"
    }
  },
  {
    "id": "mca-af1",
    "nome": "Air Force 1 Low “MCA”",
    "colab": "Nike x Off-White",
    "marca": "Nike",
    "cano": "baixo",
    "preco": 19800,
    "tamanhos": [
      "41",
      "42"
    ],
    "fundo": "#dbe6f4",
    "cores": {
      "base": "#7fa6d9",
      "reforco": "#7fa6d9",
      "detalhe": "#8db1e0",
      "cadarco": "#ffffff",
      "sola": "#7fa6d9",
      "solado": "#6b93c8",
      "textura": "#c3c7cb"
    }
  },
  {
    "id": "nike-mag",
    "nome": "Mag",
    "colab": "Nike x De Volta para o Futuro",
    "marca": "Nike",
    "cano": "alto",
    "preco": 189000,
    "tamanhos": [
      "42"
    ],
    "fundo": "#dde6e8",
    "cores": {
      "base": "#a7a59f",
      "reforco": "#8f8e8a",
      "detalhe": "#b9b7b0",
      "cadarco": "#d9d8d2",
      "sola": "#8d8f8c",
      "solado": "#5f7f86",
      "textura": "#9b9a94"
    }
  },
  {
    "id": "skepta-97",
    "nome": "Air Max 97 Ultra",
    "colab": "Nike x Skepta",
    "marca": "Nike",
    "cano": "baixo",
    "preco": 3900,
    "tamanhos": [
      "40",
      "41",
      "43"
    ],
    "fundo": "#efddd6",
    "cores": {
      "base": "#b9705f",
      "reforco": "#3b3f52",
      "detalhe": "#1d1d20",
      "cadarco": "#1d1d20",
      "sola": "#1d1d20",
      "solado": "#2a2a2c",
      "textura": "#8a9a4a"
    }
  },
  {
    "id": "cojp-aj1",
    "nome": "Air Jordan 1 High “CO.JP”",
    "colab": "Edição Japão",
    "marca": "Jordan",
    "cano": "alto",
    "preco": 4900,
    "tamanhos": [
      "40",
      "42",
      "43"
    ],
    "fundo": "#e6e9ec",
    "cores": {
      "base": "#d9dcdf",
      "reforco": "#b4b9be",
      "detalhe": "#c8ccd0",
      "cadarco": "#e6e8ea",
      "sola": "#ffffff",
      "solado": "#b4b9be",
      "textura": "#eceeef"
    }
  },
  {
    "id": "supreme-blazer",
    "nome": "SB Blazer",
    "colab": "Nike x Supreme",
    "marca": "Nike",
    "cano": "alto",
    "preco": 6900,
    "tamanhos": [
      "41",
      "42"
    ],
    "fundo": "#f0d6d6",
    "cores": {
      "base": "#a3202a",
      "reforco": "#a3202a",
      "detalhe": "#8c1a23",
      "cadarco": "#1b1b1d",
      "sola": "#f1ece0",
      "solado": "#d9d2c2",
      "textura": "#23242b"
    }
  },
  {
    "id": "afew-koi",
    "nome": "Gel-Lyte III “Koi”",
    "colab": "Asics x Afew",
    "marca": "Asics",
    "cano": "baixo",
    "preco": 5900,
    "tamanhos": [
      "41",
      "43"
    ],
    "fundo": "#eee6d8",
    "cores": {
      "base": "#e6e6e4",
      "reforco": "#a3202c",
      "detalhe": "#f2f2f0",
      "cadarco": "#ffffff",
      "sola": "#ffffff",
      "solado": "#2a2a2c",
      "textura": "#1b1b1d"
    }
  },
  {
    "id": "nigo-preto",
    "nome": "Superstar “Bearfoot” preto",
    "colab": "adidas x Nigo",
    "marca": "adidas",
    "cano": "baixo",
    "preco": 2900,
    "tamanhos": [
      "39",
      "40",
      "41",
      "42"
    ],
    "fundo": "#e4e3e0",
    "cores": {
      "base": "#1b1b1d",
      "reforco": "#1b1b1d",
      "detalhe": "#1b1b1d",
      "cadarco": "#ffffff",
      "sola": "#ffffff",
      "solado": "#e9e9e7",
      "textura": "#ffffff"
    }
  },
  {
    "id": "don-af1",
    "nome": "Air Force 1 High",
    "colab": "Nike x Just Don",
    "marca": "Nike",
    "cano": "alto",
    "preco": 3400,
    "tamanhos": [
      "41",
      "42",
      "44"
    ],
    "fundo": "#dfe5ea",
    "cores": {
      "base": "#ffffff",
      "reforco": "#f4f4f2",
      "detalhe": "#ffffff",
      "cadarco": "#ffffff",
      "sola": "#ffffff",
      "solado": "#ececea",
      "textura": "#efefec"
    }
  },
  {
    "id": "staple-dunk",
    "nome": "SB Dunk Low “Pigeon”",
    "colab": "Nike x Staple",
    "marca": "Nike",
    "cano": "baixo",
    "preco": 12900,
    "tamanhos": [
      "42",
      "43"
    ],
    "fundo": "#e6e4e8",
    "cores": {
      "base": "#a9a8ad",
      "reforco": "#77767d",
      "detalhe": "#d9d8da",
      "cadarco": "#e9e8ea",
      "sola": "#ffffff",
      "solado": "#e27a5f",
      "textura": "#c9c8cc"
    }
  },
  {
    "id": "nigo-branco",
    "nome": "Superstar “Bearfoot” branco",
    "colab": "adidas x Nigo",
    "marca": "adidas",
    "cano": "baixo",
    "preco": 2900,
    "tamanhos": [
      "38",
      "39",
      "40"
    ],
    "fundo": "#e8e4dc",
    "cores": {
      "base": "#ffffff",
      "reforco": "#f4f4f2",
      "detalhe": "#ffffff",
      "cadarco": "#ffffff",
      "sola": "#ffffff",
      "solado": "#ececea",
      "textura": "#1b1b1d"
    }
  },
  {
    "id": "ye-red",
    "nome": "Air Yeezy 2 “Red October”",
    "colab": "Nike x Kanye West",
    "marca": "Nike",
    "cano": "alto",
    "preco": 78000,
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
    "id": "sb-freddy",
    "nome": "SB Dunk Low “Freddy Krueger”",
    "colab": "Nike SB",
    "marca": "Nike",
    "cano": "baixo",
    "preco": 150000,
    "descricao": "Homenagem ao Freddy Krueger, de A Hora do Pesadelo: listras do suéter, respingos no couro bege e Swoosh prateado. Feito em 2007 como amostra, nunca teve lançamento oficial.",
    "tamanhos": [
      "41"
    ],
    "fundo": "#e6dccb",
    "cores": {
      "base": "#b23a2e",
      "reforco": "#c9b08d",
      "detalhe": "#c3c6ca",
      "cadarco": "#b59a78",
      "sola": "#ece3cf",
      "solado": "#2f3a34",
      "textura": "#3f4b3c"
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
  },
  {
    "id": "prada-downtown",
    "nome": "Downtown",
    "colab": "",
    "marca": "Prada",
    "cano": "baixo",
    "preco": 8900,
    "tamanhos": [
      "39",
      "40",
      "41",
      "42",
      "43"
    ],
    "fundo": "#e9e9e9",
    "cores": {
      "base": "#1b1b1d",
      "reforco": "#121214",
      "detalhe": "#c9c9cc",
      "cadarco": "#111113",
      "sola": "#1b1b1d",
      "solado": "#121214",
      "textura": "#232326"
    }
  },
  {
    "id": "miu-530",
    "nome": "530 SL",
    "colab": "New Balance x Miu Miu",
    "marca": "New Balance",
    "cano": "baixo",
    "preco": 14900,
    "tamanhos": [
      "35",
      "36",
      "37",
      "38"
    ],
    "fundo": "#efe3d6",
    "cores": {
      "base": "#d5bba1",
      "reforco": "#b98d68",
      "detalhe": "#e6d5c3",
      "cadarco": "#f4ece2",
      "sola": "#f7f1e8",
      "solado": "#a87a55",
      "textura": "#c9a888"
    }
  },
  {
    "id": "loewe-cloudtilt",
    "nome": "Cloudtilt Hi",
    "colab": "On x Loewe",
    "marca": "On",
    "cano": "alto",
    "preco": 7900,
    "tamanhos": [
      "40",
      "41",
      "42",
      "43"
    ],
    "fundo": "#e4e2d6",
    "cores": {
      "base": "#24241f",
      "reforco": "#17171a",
      "detalhe": "#6c6a45",
      "cadarco": "#e6decb",
      "sola": "#e6decb",
      "solado": "#6c6a45",
      "textura": "#3a3a33"
    }
  },
  {
    "id": "mm6-cross",
    "nome": "Cross Dust",
    "colab": "Salomon x MM6 Maison Margiela",
    "marca": "Salomon",
    "cano": "baixo",
    "preco": 5900,
    "tamanhos": [
      "39",
      "40",
      "42",
      "43"
    ],
    "fundo": "#e2e2e0",
    "cores": {
      "base": "#1d1d1f",
      "reforco": "#2b2b2e",
      "detalhe": "#1d1d1f",
      "cadarco": "#f2f2ef",
      "sola": "#1d1d1f",
      "solado": "#0d0d0e",
      "textura": "#3a3a3e"
    }
  },
  {
    "id": "wb-samba",
    "nome": "Samba “Silver”",
    "colab": "adidas x Wales Bonner",
    "marca": "adidas",
    "cano": "baixo",
    "preco": 6900,
    "tamanhos": [
      "38",
      "39",
      "41",
      "42"
    ],
    "fundo": "#e6e8ea",
    "cores": {
      "base": "#c9ced3",
      "reforco": "#a8afb6",
      "detalhe": "#eef0f1",
      "cadarco": "#f4efe2",
      "sola": "#f1e9d6",
      "solado": "#b8793f",
      "textura": "#dfe3e6"
    }
  },
  {
    "id": "cb-quantum",
    "nome": "Gel-Quantum 360 I “Sakuragai”",
    "colab": "Asics x Cecilie Bahnsen",
    "marca": "Asics",
    "cano": "baixo",
    "preco": 3200,
    "tamanhos": [
      "34",
      "35",
      "36",
      "37"
    ],
    "fundo": "#f6e4e4",
    "cores": {
      "base": "#f3d5d5",
      "reforco": "#eac0c1",
      "detalhe": "#f8e6e5",
      "cadarco": "#ffffff",
      "sola": "#fbf0ef",
      "solado": "#e5b1b3",
      "textura": "#f7dedd"
    }
  },
  {
    "id": "jfg-9060",
    "nome": "9060 “Penny Cookie Pink”",
    "colab": "New Balance x Joe Freshgoods",
    "marca": "New Balance",
    "cano": "baixo",
    "preco": 2900,
    "tamanhos": [
      "39",
      "40",
      "41",
      "42",
      "43"
    ],
    "fundo": "#f7dfe1",
    "cores": {
      "base": "#f0b4bb",
      "reforco": "#b98a6a",
      "detalhe": "#f4c6cb",
      "cadarco": "#fff4ec",
      "sola": "#fbf3e4",
      "solado": "#7fa081",
      "textura": "#f7d3d6"
    }
  },
  {
    "id": "amm-aj4",
    "nome": "Air Jordan 4 “Violet Ore”",
    "colab": "Jordan x A Ma Maniére",
    "marca": "Jordan",
    "cano": "alto",
    "preco": 2900,
    "tamanhos": [
      "39",
      "41",
      "42",
      "43"
    ],
    "fundo": "#e3dde2",
    "cores": {
      "base": "#8d7f8a",
      "reforco": "#75666f",
      "detalhe": "#a4969f",
      "cadarco": "#e9e2da",
      "sola": "#efe7da",
      "solado": "#5d2f3a",
      "textura": "#9c8e98"
    }
  },
  {
    "id": "ow-aj4",
    "nome": "Air Jordan 4 “Sail”",
    "colab": "Jordan x Off-White",
    "marca": "Jordan",
    "cano": "alto",
    "preco": 5900,
    "tamanhos": [
      "38",
      "39",
      "40"
    ],
    "fundo": "#efe9dc",
    "cores": {
      "base": "#f1e9d8",
      "reforco": "#e6dcc6",
      "detalhe": "#f5efe2",
      "cadarco": "#ffffff",
      "sola": "#f5efe2",
      "solado": "#e0d4ba",
      "textura": "#ece2cd"
    }
  },
  {
    "id": "ow-dunk50",
    "nome": "Dunk Low “Lot 50”",
    "colab": "Nike x Off-White",
    "marca": "Nike",
    "cano": "baixo",
    "preco": 6900,
    "tamanhos": [
      "41",
      "42",
      "43"
    ],
    "fundo": "#dddde2",
    "cores": {
      "base": "#1d1d20",
      "reforco": "#121214",
      "detalhe": "#2a2a2e",
      "cadarco": "#6f4aa8",
      "sola": "#1d1d20",
      "solado": "#121214",
      "textura": "#b9bcc2"
    }
  },
  {
    "id": "ts-aj6",
    "nome": "Air Jordan 6 “British Khaki”",
    "colab": "Jordan x Travis Scott",
    "marca": "Jordan",
    "cano": "alto",
    "preco": 3900,
    "tamanhos": [
      "40",
      "41",
      "42",
      "43",
      "44"
    ],
    "fundo": "#ebe1cf",
    "cores": {
      "base": "#c8b08a",
      "reforco": "#ab9068",
      "detalhe": "#d8c5a4",
      "cadarco": "#e9dcc4",
      "sola": "#f1e8d6",
      "solado": "#8c2f2b",
      "textura": "#bda377"
    }
  },
  {
    "id": "ts-aj4",
    "nome": "Air Jordan 4 “Cactus Jack”",
    "colab": "Jordan x Travis Scott",
    "marca": "Jordan",
    "cano": "alto",
    "preco": 9900,
    "tamanhos": [
      "41",
      "42",
      "43"
    ],
    "fundo": "#d5e4f1",
    "cores": {
      "base": "#8bb8dc",
      "reforco": "#6fa3cd",
      "detalhe": "#1b1b1e",
      "cadarco": "#17171a",
      "sola": "#ffffff",
      "solado": "#17171a",
      "textura": "#a5c9e6"
    }
  },
  {
    "id": "ts-frag-low",
    "nome": "Air Jordan 1 Low “Sail Military Blue”",
    "colab": "Jordan x Travis Scott x Fragment",
    "marca": "Jordan",
    "cano": "baixo",
    "preco": 5900,
    "tamanhos": [
      "40",
      "41",
      "42",
      "43"
    ],
    "fundo": "#dbe2f0",
    "cores": {
      "base": "#f5f0e3",
      "reforco": "#27519f",
      "detalhe": "#f5f0e3",
      "cadarco": "#f5f0e3",
      "sola": "#f5f0e3",
      "solado": "#27519f",
      "textura": "#f5f0e3"
    }
  },
  {
    "id": "ts-velvet",
    "nome": "Air Jordan 1 Low “Velvet Brown”",
    "colab": "Jordan x Travis Scott",
    "marca": "Jordan",
    "cano": "baixo",
    "preco": 8900,
    "tamanhos": [
      "39",
      "41",
      "42",
      "43"
    ],
    "fundo": "#e6d9ce",
    "cores": {
      "base": "#4a3027",
      "reforco": "#38231c",
      "detalhe": "#4a3027",
      "cadarco": "#17171a",
      "sola": "#f0e6d4",
      "solado": "#38231c",
      "textura": "#17171a"
    }
  },
  {
    "id": "ts-olive",
    "nome": "Air Jordan 1 Low “Medium Olive”",
    "colab": "Jordan x Travis Scott",
    "marca": "Jordan",
    "cano": "baixo",
    "preco": 5900,
    "tamanhos": [
      "39",
      "40",
      "41",
      "42",
      "44"
    ],
    "fundo": "#e1e3d3",
    "cores": {
      "base": "#f3ecdb",
      "reforco": "#6c7146",
      "detalhe": "#1c1a19",
      "cadarco": "#f3ecdb",
      "sola": "#f3ecdb",
      "solado": "#6c7146",
      "textura": "#f3ecdb"
    }
  },
  {
    "id": "ts-shy-pink",
    "nome": "Air Jordan 1 Low “Shy Pink”",
    "colab": "Jordan x Travis Scott",
    "marca": "Jordan",
    "cano": "baixo",
    "preco": 4900,
    "tamanhos": [
      "39",
      "40",
      "41",
      "42",
      "43"
    ],
    "fundo": "#f8e6ea",
    "cores": {
      "base": "#f3e8d2",
      "reforco": "#f1dfc0",
      "detalhe": "#eeb4c8",
      "cadarco": "#f3e8d2",
      "sola": "#f1e3c4",
      "solado": "#eeb4c8",
      "textura": "#f7f1e6"
    }
  },
  {
    "id": "ts-reverse-mocha",
    "nome": "Air Jordan 1 Low “Reverse Mocha”",
    "colab": "Jordan x Travis Scott",
    "marca": "Jordan",
    "cano": "baixo",
    "preco": 11900,
    "tamanhos": [
      "39",
      "41",
      "43"
    ],
    "fundo": "#e9dfd3",
    "cores": {
      "base": "#f3ead9",
      "reforco": "#f3ead9",
      "detalhe": "#efe3cc",
      "cadarco": "#efe3cc",
      "sola": "#efe3cc",
      "solado": "#6b5548",
      "textura": "#6b5548"
    }
  },
  {
    "id": "ts-shy-pink-inf",
    "nome": "Air Jordan 1 Low “Shy Pink” Infantil",
    "colab": "Jordan x Travis Scott",
    "marca": "Jordan",
    "cano": "baixo",
    "preco": 2900,
    "tamanhos": [
      "27",
      "28",
      "30",
      "31",
      "33"
    ],
    "fundo": "#f8e6ea",
    "cores": {
      "base": "#f3e8d2",
      "reforco": "#f1dfc0",
      "detalhe": "#eeb4c8",
      "cadarco": "#f3e8d2",
      "sola": "#f1e3c4",
      "solado": "#eeb4c8",
      "textura": "#f7f1e6"
    }
  },
  {
    "id": "ts-reverse-mocha-inf",
    "nome": "Air Jordan 1 Low “Reverse Mocha” Infantil",
    "colab": "Jordan x Travis Scott",
    "marca": "Jordan",
    "cano": "baixo",
    "preco": 4900,
    "tamanhos": [
      "27",
      "29",
      "30",
      "32"
    ],
    "fundo": "#e9dfd3",
    "cores": {
      "base": "#f3ead9",
      "reforco": "#f3ead9",
      "detalhe": "#efe3cc",
      "cadarco": "#efe3cc",
      "sola": "#efe3cc",
      "solado": "#6b5548",
      "textura": "#6b5548"
    }
  },
  {
    "id": "ts-velvet-inf",
    "nome": "Air Jordan 1 Low “Velvet Brown” Infantil",
    "colab": "Jordan x Travis Scott",
    "marca": "Jordan",
    "cano": "baixo",
    "preco": 3900,
    "tamanhos": [
      "20",
      "22",
      "23",
      "25",
      "26"
    ],
    "fundo": "#e6d9ce",
    "cores": {
      "base": "#4a382e",
      "reforco": "#4a382e",
      "detalhe": "#1c1a19",
      "cadarco": "#6d5a4c",
      "sola": "#3b2c24",
      "solado": "#3b2c24",
      "textura": "#4a382e"
    }
  },
  {
    "id": "sandy-whisper",
    "nome": "XT-Whisper “Fairy Tale”",
    "colab": "Salomon x Sandy Liang",
    "marca": "Salomon",
    "cano": "baixo",
    "preco": 3900,
    "tamanhos": [
      "34",
      "35",
      "36",
      "37"
    ],
    "fundo": "#f3e6ee",
    "cores": {
      "base": "#e9dfe6",
      "reforco": "#c9ccd4",
      "detalhe": "#f4cfdc",
      "cadarco": "#ffffff",
      "sola": "#f7f4f5",
      "solado": "#bfc4cd",
      "textura": "#dfe3ea"
    }
  },
  {
    "id": "amm-aj3",
    "nome": "Air Jordan 3 “While You Were Sleeping”",
    "colab": "Jordan x A Ma Maniére",
    "marca": "Jordan",
    "cano": "alto",
    "preco": 2500,
    "tamanhos": [
      "34",
      "35",
      "36",
      "37",
      "38"
    ],
    "fundo": "#e4dfe6",
    "cores": {
      "base": "#1d1c1f",
      "reforco": "#39363d",
      "detalhe": "#1d1c1f",
      "cadarco": "#2a282d",
      "sola": "#8a8790",
      "solado": "#4a3a52",
      "textura": "#5b5561"
    }
  },
  {
    "id": "amm-aj5",
    "nome": "Air Jordan 5 “Dawn”",
    "colab": "Jordan x A Ma Maniére",
    "marca": "Jordan",
    "cano": "alto",
    "preco": 2900,
    "tamanhos": [
      "35",
      "36",
      "37",
      "39"
    ],
    "fundo": "#e2e6ea",
    "cores": {
      "base": "#d9d8d2",
      "reforco": "#b9c4cc",
      "detalhe": "#1d1d20",
      "cadarco": "#f1ece0",
      "sola": "#f1ece0",
      "solado": "#a9bccb",
      "textura": "#c8d3da"
    }
  },
  {
    "id": "ts-pink",
    "nome": "Air Jordan 1 Low “Tropical Pink”",
    "colab": "Jordan x Travis Scott",
    "marca": "Jordan",
    "cano": "baixo",
    "preco": 4900,
    "tamanhos": [
      "35",
      "36",
      "38",
      "40",
      "42"
    ],
    "fundo": "#f8e2e6",
    "cores": {
      "base": "#f5f0e3",
      "reforco": "#f2b3bf",
      "detalhe": "#f5f0e3",
      "cadarco": "#f5f0e3",
      "sola": "#f5f0e3",
      "solado": "#f2b3bf",
      "textura": "#f8d5db"
    }
  },
  {
    "id": "versace-taichi",
    "nome": "TAI-CHI Sakura",
    "colab": "Onitsuka Tiger x Versace",
    "marca": "Onitsuka Tiger",
    "cano": "baixo",
    "preco": 9900,
    "tamanhos": [
      "35",
      "36",
      "37",
      "38",
      "40",
      "42"
    ],
    "fundo": "#e3e8dd",
    "cores": {
      "base": "#6f8a5f",
      "reforco": "#5c774d",
      "detalhe": "#6f8a5f",
      "cadarco": "#e7dfc9",
      "sola": "#f3ecdb",
      "solado": "#c79a4a",
      "textura": "#89a279"
    }
  },
  {
    "id": "celine-freestyle",
    "nome": "Freestyle Lo",
    "colab": "Reebok x Celine",
    "marca": "Reebok",
    "cano": "baixo",
    "preco": 9900,
    "tamanhos": [
      "35",
      "36",
      "37",
      "39",
      "41",
      "43"
    ],
    "fundo": "#ecdcdc",
    "cores": {
      "base": "#5a1a22",
      "reforco": "#4c141b",
      "detalhe": "#5a1a22",
      "cadarco": "#6b232c",
      "sola": "#f6f1e6",
      "solado": "#e8ddc9",
      "textura": "#65202a"
    }
  },
  {
    "id": "jil-kstreet",
    "nome": "K-Street",
    "colab": "Puma x Jil Sander",
    "marca": "Puma",
    "cano": "baixo",
    "preco": 6900,
    "tamanhos": [
      "37",
      "39",
      "41",
      "43"
    ],
    "fundo": "#dfe2ea",
    "cores": {
      "base": "#1f2a44",
      "reforco": "#18213a",
      "detalhe": "#1f2a44",
      "cadarco": "#27345a",
      "sola": "#efe6d2",
      "solado": "#b58a57",
      "textura": "#2a3757"
    }
  },
  {
    "id": "ovo-aj4",
    "nome": "Air Jordan 4 “Raptors”",
    "colab": "Jordan x Drake OVO",
    "marca": "Jordan",
    "cano": "alto",
    "preco": 6900,
    "tamanhos": [
      "41",
      "42",
      "43",
      "44"
    ],
    "fundo": "#e6dfec",
    "cores": {
      "base": "#1a1a1d",
      "reforco": "#232327",
      "detalhe": "#1a1a1d",
      "cadarco": "#2a2a2e",
      "sola": "#c3202c",
      "solado": "#4c2f7a",
      "textura": "#37373c"
    }
  },
  {
    "id": "tr-aj5",
    "nome": "Air Jordan 5 “Ice Blue”",
    "colab": "Jordan x Trophy Room",
    "marca": "Jordan",
    "cano": "alto",
    "preco": 6900,
    "tamanhos": [
      "40",
      "42",
      "43"
    ],
    "fundo": "#dcebf2",
    "cores": {
      "base": "#a9d2e4",
      "reforco": "#94c3d8",
      "detalhe": "#a9d2e4",
      "cadarco": "#f4efe2",
      "sola": "#f7f3e8",
      "solado": "#cde4ec",
      "textura": "#bfe0ee"
    }
  },
  {
    "id": "und-aj4",
    "nome": "Air Jordan 4 “Undefeated”",
    "colab": "Jordan x Undefeated",
    "marca": "Jordan",
    "cano": "alto",
    "preco": 3900,
    "tamanhos": [
      "40",
      "41",
      "42",
      "43"
    ],
    "fundo": "#e3e6da",
    "cores": {
      "base": "#4a5a3f",
      "reforco": "#3d4b34",
      "detalhe": "#17171a",
      "cadarco": "#e8762c",
      "sola": "#f1ead9",
      "solado": "#17171a",
      "textura": "#5b6c4e"
    }
  },
  {
    "id": "ns-aj4",
    "nome": "Air Jordan 4 “Brick by Brick”",
    "colab": "Jordan x Nigel Sylvester",
    "marca": "Jordan",
    "cano": "alto",
    "preco": 6900,
    "tamanhos": [
      "40",
      "41",
      "42",
      "43",
      "44"
    ],
    "fundo": "#f5ddd0",
    "cores": {
      "base": "#c4482a",
      "reforco": "#b03c21",
      "detalhe": "#c4482a",
      "cadarco": "#f1e6d3",
      "sola": "#f3e8d5",
      "solado": "#b03c21",
      "textura": "#d25a3a"
    }
  },
  {
    "id": "ts-phantom",
    "nome": "Air Jordan 1 Low “Black Phantom”",
    "colab": "Jordan x Travis Scott",
    "marca": "Jordan",
    "cano": "baixo",
    "preco": 12900,
    "tamanhos": [
      "41",
      "42",
      "43"
    ],
    "fundo": "#dededf",
    "cores": {
      "base": "#1b1b1d",
      "reforco": "#151517",
      "detalhe": "#1b1b1d",
      "cadarco": "#f1f1ee",
      "sola": "#1b1b1d",
      "solado": "#151517",
      "textura": "#222225"
    }
  },
  {
    "id": "ts-high",
    "nome": "Air Jordan 1 High “Mocha”",
    "colab": "Jordan x Travis Scott",
    "marca": "Jordan",
    "cano": "alto",
    "preco": 14900,
    "tamanhos": [
      "41",
      "42",
      "44"
    ],
    "fundo": "#e8dccf",
    "cores": {
      "base": "#f4eee1",
      "reforco": "#5a3d2b",
      "detalhe": "#17171a",
      "cadarco": "#f4eee1",
      "sola": "#f4eee1",
      "solado": "#5a3d2b",
      "textura": "#f4eee1"
    }
  },
  {
    "id": "gta-af1-preto",
    "nome": "Air Force 1 Low “GTA VI Black”",
    "colab": "Nike x Travis Scott x Rockstar Games",
    "marca": "Nike",
    "cano": "baixo",
    "preco": 5900,
    "tamanhos": [
      "40",
      "41",
      "42",
      "43"
    ],
    "fundo": "#f3c9dc",
    "cores": {
      "base": "#1b1a1c",
      "reforco": "#141315",
      "detalhe": "#1b1a1c",
      "cadarco": "#141315",
      "sola": "#141315",
      "solado": "#141315",
      "textura": "#f2599c"
    }
  },
  {
    "id": "gta-af1",
    "nome": "Air Force 1 Low “GTA VI White”",
    "colab": "Nike x Travis Scott x Rockstar Games",
    "marca": "Nike",
    "cano": "baixo",
    "preco": 5900,
    "tamanhos": [
      "40",
      "41",
      "42",
      "43"
    ],
    "fundo": "#fae0ec",
    "cores": {
      "base": "#ffffff",
      "reforco": "#f6f6f6",
      "detalhe": "#ffffff",
      "cadarco": "#ffffff",
      "sola": "#ffffff",
      "solado": "#f2599c",
      "textura": "#fbd3e4"
    }
  }
];

const TAMANHOS = ["34", "35", "36", "37", "38", "39", "40", "41", "42", "43", "44"];
const TAMANHOS_INFANTIL = ["20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "30", "31", "32", "33"];
