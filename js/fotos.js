// Fotos dos tênis, na pasta "fotos". A origem de cada uma está em CREDITOS, no fim.
// Antes de vender: troque as fotos de PARECIDAS pelas fotos dos pares de verdade.

// Fotos do modelo da colab. Com 0, vale fotos/<id>.jpg.
const REAIS = {
  'air-yeezy': ['yeezy3', 'yeezy2', 'yeezy', 'yeezy4'], 'mca-af1': ['mca'], 'nike-mag': ['mag'],
  'skepta-97': ['skepta', 'skepta4', 'skepta2', 'skepta3'], 'cojp-aj1': ['cojp'], 'supreme-blazer': ['supreme'],
  'afew-koi': ['koi'], 'nigo-preto': ['nigo-preto'], 'don-af1': ['don'], 'staple-dunk': ['staple'], 'nigo-branco': ['nigo-branco'],
  'ye-red': 0, 'ow-aj1': 0, 'ow-aj4': 0, 'ts-aj1': 0, 'ts-high': ['ts-high', 'ts-high-2'], 'amm-aj4': 0, 'ts-phantom': ['ts-phantom-2', 'ts-phantom'], 'ts-olive': ['ts-olive', 'ts-olive-2'], 'ts-reverse-mocha': ['ts-reverse-mocha', 'ts-reverse-mocha-2'], 'bj-dunk': 0, 'prada-downtown': 0
};
// Fotos de tênis parecidos: o produto fica com "fotoIlustrativa: true" nos dados.
const PARECIDAS = ['lv-af1', 'dior-aj1', 'lv-don', 'ye-zen', 'tif-af1', 'ts-frag', 'gucci-gaz', 'prada-ss', 'miu-530', 'loewe-cloudtilt', 'mm6-cross', 'wb-samba', 'cb-quantum', 'jfg-9060', 'ow-dunk50', 'ts-aj6', 'ts-aj4', 'ts-frag-low', 'ts-velvet', 'sandy-whisper', 'amm-aj3', 'amm-aj5', 'ts-pink', 'versace-taichi', 'celine-freestyle', 'jil-kstreet', 'ovo-aj4', 'tr-aj5', 'und-aj4', 'ns-aj4', 'gta-af1', 'gta-af1-preto', 'ts-shy-pink', 'ts-shy-pink-inf', 'ts-reverse-mocha-inf', 'ts-velvet-inf', 'sb-freddy'];
// Versões grandes para o banner principal.
const CAPAS = { 'dior-aj1': 'dior-aj1-capa', 'lv-af1': 'lv-af1-capa', 'ts-aj1': 'ts-aj1-capa' };
// Produto sem foto pega uma destas, conforme o cano, até ganhar a sua.
const RESERVA = { alto: 6, baixo: 9 };

function comFotos(produtos) {
  const f = (n) => `fotos/${n}.jpg`;
  const usadas = { alto: 0, baixo: 0 };
  return produtos.map((p) => {
    if (p.foto) return p;
    const cano = p.cano === 'alto' ? 'alto' : 'baixo';
    const real = p.id in REAIS;
    let fotos = [p.id];
    if (real) fotos = REAIS[p.id] || fotos;
    else if (!PARECIDAS.includes(p.id)) fotos = [`reserva-${cano}-${(usadas[cano]++ % RESERVA[cano]) + 1}`];
    return { ...p, foto: f(fotos[0]), fotos: fotos.map(f), fotoIlustrativa: !real, ...(CAPAS[p.id] && { fotoCapa: f(CAPAS[p.id]) }) };
  });
}

// arquivo, título, autor, página de origem, licença, link da licença
// As da Farfetch não têm licença aberta: entraram porque a dona da loja informou que tem autorização.
const CREDITOS = [
  ["prada-downtown", "Prada Downtown", "Farfetch", "https://www.farfetch.com/au/shopping/men/prada-downtown-leather-sneakers-item-36950100.aspx", "", ""],
  ["yeezy", "Quadruple Yeezy's", "achimh", "https://www.flickr.com/photos/8599338@N04/3636214939", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0/"],
  ["yeezy2", "Quadruple Yeezy's", "achimh", "https://www.flickr.com/photos/8599338@N04/3636214943", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0/"],
  ["yeezy3", "Quadruple Yeezy's", "achimh", "https://www.flickr.com/photos/8599338@N04/3636214951", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0/"],
  ["yeezy4", "Road to the Yeezys - got em", "achimh", "https://www.flickr.com/photos/8599338@N04/3601214624", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0/"],
  ["mag", "Flight Club Miami Design District Nike Air MAG $45,000", "Phillip Pessar", "https://www.flickr.com/photos/25955895@N03/46341230381", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0/"],
  ["skepta", "Nike Air Max 97 Ultra '17 x Skepta", "football-family.de", "https://www.flickr.com/photos/163712169@N03/41415272772", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0/"],
  ["skepta2", "Nike Air Max 97 Ultra '17 x Skepta", "football-family.de", "https://www.flickr.com/photos/163712169@N03/41415286952", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0/"],
  ["skepta3", "Nike Air Max 97 Ultra '17 x Skepta", "football-family.de", "https://www.flickr.com/photos/163712169@N03/41458276821", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0/"],
  ["skepta4", "Nike Air Max 97 Ultra '17 x Skepta", "football-family.de", "https://www.flickr.com/photos/163712169@N03/26586841147", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0/"],
  ["supreme", "Preme Team", "Instant Vantage", "https://www.flickr.com/photos/44312356@N04/11919983465", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0/"],
  ["mca", "Off-White x Nike Air Force 1 \"MCA\"", "Puppyc", "https://commons.wikimedia.org/wiki/File:Off-White_x_Nike_Air_Force_1_%22MCA%22.png", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/"],
  ["cojp", "Air Jordan 1 Retro High OG CO. Japan silver", "HI 622", "https://commons.wikimedia.org/wiki/File:Air_Jordan_1_Retro_High_OG_CO._Japan_silver.jpg", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/"],
  ["koi", "ASICS x Afew Gel Lyte III 'Koi'", "Nhus8908", "https://commons.wikimedia.org/wiki/File:ASICS_x_Afew_Gel_Lyte_III_%27Koi%27.jpg", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/"],
  ["nigo-preto", "Superstar Nigo Bearfoot (S83386)", "HI 622", "https://commons.wikimedia.org/wiki/File:Superstar_Nigo_Bearfoot_(S83386).jpg", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/"],
  ["nigo-branco", "Des Superstar Nigo Bearfoot en 2015", "HI 622", "https://commons.wikimedia.org/wiki/File:Des_Superstar_Nigo_Bearfoot_en_2015..jpg", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/"],
  ["don", "Nike Air Force 1 Hi Just Don", "HI 622", "https://commons.wikimedia.org/wiki/File:Nike_Air_Force_1_Hi_Just_Don.jpg", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/"],
  ["staple", "Nike dunk SB low Staple NYC pigeon", "Gabgab-26", "https://commons.wikimedia.org/wiki/File:Nike_dunk_SB_low_Staple_NYC_pigeon.jpg", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/"],
  ["ye-red", "Yeezy Red Octobers (cropped)", "Kalvin Chan", "https://commons.wikimedia.org/wiki/File:Yeezy_Red_Octobers_(cropped).jpg", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0/"],
  ["prada-ss", "Adidas Superstar shoes pair", "Yahoo! Blog from Sunnyvale, California, USA", "https://commons.wikimedia.org/wiki/File:Adidas_Superstar_shoes_pair.jpg", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0/"],
  ["tr-aj5", "Nike Air Jordan V", "Osyffar", "https://commons.wikimedia.org/wiki/File:Nike_Air_Jordan_V.jpg", "CC0", "https://creativecommons.org/publicdomain/zero/1.0/"],
  ["reserva-baixo-9", "Nike Air Force 1 Low Flax 2019", "Mfagoaguna1", "https://commons.wikimedia.org/wiki/File:Nike_Air_Force_1_Low_Flax_2019.jpg", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/"],
  ["ow-dunk50", "2023 Nike SB Dunk Low Pro (1)", "Jacek Halicki", "https://commons.wikimedia.org/wiki/File:2023_Nike_SB_Dunk_Low_Pro_(1).jpg", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/"],
  ["jil-kstreet", "Puma Speedcat", "LeDroider", "https://commons.wikimedia.org/wiki/File:Puma_Speedcat.jpg", "CC0", "https://creativecommons.org/publicdomain/zero/1.0/"],
  ["ow-aj1", "Red and white high-top sneaker", "_karsten", "https://unsplash.com/photos/40_-8EDMHGQ", "Unsplash License", "https://unsplash.com/license"],
  ["ow-aj4", "Cream sneaker with AIR midsole detail", "willbreen", "https://unsplash.com/photos/k_6KqocHy6o", "Unsplash License", "https://unsplash.com/license"],
  ["ts-aj1", "Brown and black sneakers on person", "flacko040", "https://unsplash.com/photos/BrDBqpsbITE", "Unsplash License", "https://unsplash.com/license"],
  ["ts-high", "Brown and white high-top sneakers", "jrsamson", "https://unsplash.com/photos/kWpBUh2bdwE", "Unsplash License", "https://unsplash.com/license"],
  ["ts-high-2", "High-top sneakers with pink laces", "glodimiessi", "https://unsplash.com/photos/IO-bywdNIJA", "Unsplash License", "https://unsplash.com/license"],
  ["amm-aj4", "Purple suede sneaker on brown background", "piyushh29", "https://unsplash.com/photos/RjiqD3kEGxo", "Unsplash License", "https://unsplash.com/license"],
  ["ts-phantom", "A pair of black shoes with red stitchs", "tareq_hasan", "https://unsplash.com/photos/GIkaNLXZk20", "Unsplash License", "https://unsplash.com/license"],
  ["dior-aj1", "High-top sneaker with swoosh logo", "klim11", "https://unsplash.com/photos/CMGKxMmZcRk", "Unsplash License", "https://unsplash.com/license"],
  ["lv-don", "A pair of brown and pink sneakers on top of a table", "_anubhavarora", "https://unsplash.com/photos/6aYJPWRa4ks", "Unsplash License", "https://unsplash.com/license"],
  ["ye-zen", "Grey and white high-top sneakers", "kristapsbx", "https://unsplash.com/photos/AP5HXXG525s", "Unsplash License", "https://unsplash.com/license"],
  ["tif-af1", "Two grey sneakers on black background", "whoisperi", "https://unsplash.com/photos/r3rbIwZ9DJc", "Unsplash License", "https://unsplash.com/license"],
  ["ts-frag", "Blue and black high-top sneakers", "wzyyg", "https://unsplash.com/photos/tSMUPFXke7I", "Unsplash License", "https://unsplash.com/license"],
  ["sb-freddy", "A red and black nike dunk sneaker", "Nick", "https://unsplash.com/photos/DF6UJRFTn1k", "Unsplash License", "https://unsplash.com/license"],
  ["bj-dunk", "Colorful patterned sneaker with yellow swoosh", "immarcey", "https://unsplash.com/photos/RxQbPMAaUT8", "Unsplash License", "https://unsplash.com/license"],
  ["gucci-gaz", "White sneakers with green stripes", "uxsj_ph", "https://unsplash.com/photos/1QGRc95nHMI", "Unsplash License", "https://unsplash.com/license"],
  ["miu-530", "A pair of new balance shoes hanging on a door", "omarbongo_", "https://unsplash.com/photos/ZYsi5Ay2Vj4", "Unsplash License", "https://unsplash.com/license"],
  ["loewe-cloudtilt", "Black Salomon trail running shoes", "robinoode", "https://unsplash.com/photos/8iZvOp39rzw", "Unsplash License", "https://unsplash.com/license"],
  ["mm6-cross", "A pair of new balance shoes on a wooden floor", "archerallstars", "https://unsplash.com/photos/QUuW-OPJr-0", "Unsplash License", "https://unsplash.com/license"],
  ["wb-samba", "Wales Bonner sneaker with blue laces", "_3bread", "https://unsplash.com/photos/2x4eTRTRG3Y", "Unsplash License", "https://unsplash.com/license"],
  ["cb-quantum", "Pink sneakers on green grass", "barborapoledn", "https://unsplash.com/photos/VRK4bIBHo1E", "Unsplash License", "https://unsplash.com/license"],
  ["jfg-9060", "Purple sneaker on glass spheres", "mvogulov", "https://unsplash.com/photos/A4fETzh_wlo", "Unsplash License", "https://unsplash.com/license"],
  ["ts-aj6", "Olive green high-top sneakers", "zacharykeimig", "https://unsplash.com/photos/wT_vIwtVnjk", "Unsplash License", "https://unsplash.com/license"],
  ["ts-aj4", "White and navy sneakers on box", "gibblesmash139", "https://unsplash.com/photos/Wd_NqLMJCmk", "Unsplash License", "https://unsplash.com/license"],
  ["ts-frag-low", "Sneaker held against tiled subway wall", "lucadahsavage", "https://unsplash.com/photos/gf2NfnnRRvw", "Unsplash License", "https://unsplash.com/license"],
  ["ts-velvet", "Brown suede high-top sneakers", "klim11", "https://unsplash.com/photos/XGJH7Xgd1x4", "Unsplash License", "https://unsplash.com/license"],
  ["ts-olive", "Low-top sneakers in dim light", "Bennett", "https://unsplash.com/photos/aKTBFUnCnRA", "Unsplash License", "https://unsplash.com/license"],
  ["ts-olive-2", "Olive green and black leather sneaker", "Bennett", "https://unsplash.com/photos/QRV8UsVr_bI", "Unsplash License", "https://unsplash.com/license"],
  ["ts-reverse-mocha", "Grey and olive sneaker with cream swoosh", "ijjshue", "https://unsplash.com/photos/aNzR2sdBRJA", "Unsplash License", "https://unsplash.com/license"],
  ["ts-reverse-mocha-2", "A single sneaker hangs by a string", "Karsten Winegeart", "https://unsplash.com/photos/bPqJTea4mcI", "Unsplash License", "https://unsplash.com/license"],
  ["ts-reverse-mocha-inf", "A sneaker is suspended in the air", "Karsten Winegeart", "https://unsplash.com/photos/WyrNp-MLVb0", "Unsplash License", "https://unsplash.com/license"],
  ["ts-phantom-2", "Black sneaker with white stitching", "Tareq Hasan", "https://unsplash.com/photos/C1Z3I9XgZxs", "Unsplash License", "https://unsplash.com/license"],
  ["ts-shy-pink", "Pink and white sneaker on box", "Joshua Díaz", "https://unsplash.com/photos/diiokp0Aj0U", "Unsplash License", "https://unsplash.com/license"],
  ["ts-shy-pink-inf", "White and dusty rose sneaker", "Joshua Díaz", "https://unsplash.com/photos/6OjKgHc3UUM", "Unsplash License", "https://unsplash.com/license"],
  ["ts-velvet-inf", "Black and brown nike shoes", "klim11", "https://unsplash.com/photos/rDeaekEuhfA", "Unsplash License", "https://unsplash.com/license"],
  ["sandy-whisper", "Person wearing salomon trail running shoes outdoors", "nikita_pishchugin", "https://unsplash.com/photos/rY662bhe14Q", "Unsplash License", "https://unsplash.com/license"],
  ["amm-aj3", "Worn black and grey high-top sneaker", "jmuniz", "https://unsplash.com/photos/D6MU_uu4bI8", "Unsplash License", "https://unsplash.com/license"],
  ["amm-aj5", "Cream high-top sneaker with red accents", "flacko040", "https://unsplash.com/photos/cFer8Rv0iK8", "Unsplash License", "https://unsplash.com/license"],
  ["ts-pink", "Dusty pink and white high-top sneakers", "jaynuet", "https://unsplash.com/photos/XId82N7H93Q", "Unsplash License", "https://unsplash.com/license"],
  ["versace-taichi", "White sneakers with pink accents", "hipkicks", "https://unsplash.com/photos/8UqR0nmmZ-k", "Unsplash License", "https://unsplash.com/license"],
  ["celine-freestyle", "Person in red sneakers on bridge", "bensow", "https://unsplash.com/photos/s5nV624t42U", "Unsplash License", "https://unsplash.com/license"],
  ["ovo-aj4", "Person holding black and orange sneaker", "whoistaylorsmith", "https://unsplash.com/photos/Mh8DaC36FQo", "Unsplash License", "https://unsplash.com/license"],
  ["und-aj4", "A pair of nike air jordans in a shoe box", "thujey", "https://unsplash.com/photos/z5aHyQVEdB0", "Unsplash License", "https://unsplash.com/license"],
  ["ns-aj4", "White red and black sneaker", "lewispugsley", "https://unsplash.com/photos/KeAJ36SRgdw", "Unsplash License", "https://unsplash.com/license"],
  ["gta-af1", "White nike air force 1 sneakers with red accents", "kcshum", "https://unsplash.com/photos/YJUsc9aZg9s", "Unsplash License", "https://unsplash.com/license"],
  ["gta-af1-preto", "Black leather lace up shoes", "DORJI TSERING", "https://unsplash.com/photos/84cgKwzPhKc", "Unsplash License", "https://unsplash.com/license"],
  ["reserva-alto-1", "White and grey athletic sneakers", "piyushh29", "https://unsplash.com/photos/asD3pM3lSkA", "Unsplash License", "https://unsplash.com/license"],
  ["reserva-alto-2", "High-top sneakers with yellow and black", "piyushh29", "https://unsplash.com/photos/oEPgAvTXiHw", "Unsplash License", "https://unsplash.com/license"],
  ["reserva-alto-3", "Sneaker with checkered trousers", "vladieboi", "https://unsplash.com/photos/U9WZzu0YZDQ", "Unsplash License", "https://unsplash.com/license"],
  ["reserva-alto-4", "A pair of black and gold nike sneakers", "y2j_x", "https://unsplash.com/photos/1EeS8ZVNbpY", "Unsplash License", "https://unsplash.com/license"],
  ["reserva-alto-5", "White sneakers with purple accents", "sysoda", "https://unsplash.com/photos/1FUoYLtZ1_c", "Unsplash License", "https://unsplash.com/license"],
  ["reserva-alto-6", "High-top sneaker with red white blue", "piyushh29", "https://unsplash.com/photos/gOSKI7KNOwc", "Unsplash License", "https://unsplash.com/license"],
  ["reserva-baixo-1", "A sneaker is suspended in the air", "_karsten", "https://unsplash.com/photos/WyrNp-MLVb0", "Unsplash License", "https://unsplash.com/license"],
  ["reserva-baixo-2", "Beige suede sneaker with gum sole", "vladieboi", "https://unsplash.com/photos/FerGPoi0Zwg", "Unsplash License", "https://unsplash.com/license"],
  ["reserva-baixo-3", "Mint green and white sneaker", "fujiphilm", "https://unsplash.com/photos/QZxz3Q5lMDI", "Unsplash License", "https://unsplash.com/license"],
  ["reserva-baixo-4", "Orange and blue low-top sneaker", "helloimnik", "https://unsplash.com/photos/bvNRHJn99AM", "Unsplash License", "https://unsplash.com/license"],
  ["reserva-baixo-5", "Grey suede and mesh sneakers", "ervan_me", "https://unsplash.com/photos/tgdgb6yb0Qo", "Unsplash License", "https://unsplash.com/license"],
  ["reserva-baixo-6", "Orange and yellow sneakers on marble", "abitofeverything", "https://unsplash.com/photos/dxH3pvXEX9Y", "Unsplash License", "https://unsplash.com/license"],
  ["reserva-baixo-7", "Red and white low-top sneaker", "hamza01nsr", "https://unsplash.com/photos/8drAKKl1-_8", "Unsplash License", "https://unsplash.com/license"],
  ["reserva-baixo-8", "A pair of white and green adidas sneakers", "uxsj_ph", "https://unsplash.com/photos/FMnyPrg1KYY", "Unsplash License", "https://unsplash.com/license"],
  ["lv-af1", "A pair of white nike air force sneakers", "peteralbanese", "https://unsplash.com/photos/7fEgCk-1Hkw", "Unsplash License", "https://unsplash.com/license"]
];
