/* Fotos ilustrativas dos itens (Wikimedia Commons) — escolhidas pelo nome do item */
(function () {
  const REGRAS = [["", ["armario de banheiro", "cabide", "mesa para computador", "estante de livro", "cesto", "banheira", "mantinha"]], ["toalha-mesa", ["toalha de mesa"]], ["toalha-rosto", ["toalha de rosto", "toalha de mao"]], ["toalha-banho", ["toalha"]], ["pano-prato", ["pano de prato", "panos de prato"]], ["tapete-banheiro", ["tapete"]], ["guarda-roupa", ["guarda-roupa", "guarda roupa"]], ["colchao", ["colchao de solteiro"]], ["lencol", ["lencol", "lencois", "jogo de cama"]], ["travesseiro", ["travesseiro"]], ["cobertor", ["cobertor", "coberta", "edredom", "manta"]], ["cama-solteiro", ["cama de solteiro"]], ["cama-casal", ["cama"]], ["colchao", ["colchao"]], ["armario-cozinha", ["armario de cozinha", "armario"]], ["criado-mudo", ["criado", "cabeceira"]], ["rack", ["rack", "estante para tv"]], ["mesa", ["mesa e cadeiras", "mesa com cadeiras"]], ["sofa", ["sofa"]], ["geladeira", ["geladeira", "refrigerador"]], ["micro-ondas", ["micro-ondas", "microondas"]], ["fogao", ["fogao", "cooktop"]], ["maquina-lavar", ["maquina de lavar", "lavadora", "tanquinho"]], ["liquidificador", ["liquidificador"]], ["ferro", ["ferro de passar"]], ["panelas", ["panela"]], ["talheres", ["talher"]], ["facas", ["faca"]], ["pratos", ["prato"]], ["copos", ["copo"]], ["potes", ["pote", "vasilha"]], ["varal", ["varal"]], ["cortina", ["cortina"]]];
  const CREDITOS = [
 {
  "arquivo": "cama-casal",
  "titulo": "Grand Hyatt Taipei bedroom in Grand Premier Room.JPG",
  "link": "https://commons.wikimedia.org/wiki/File:Grand_Hyatt_Taipei_bedroom_in_Grand_Premier_Room.JPG",
  "licenca": "CC BY-SA 4.0",
  "autor": "Jakehutai"
 },
 {
  "arquivo": "cama-solteiro",
  "titulo": "Twin room in a German youth hostel with single beds and wardrobe A.jpg",
  "link": "https://commons.wikimedia.org/wiki/File:Twin_room_in_a_German_youth_hostel_with_single_beds_and_wardrobe_A.jpg",
  "licenca": "CC0",
  "autor": "Profpcde"
 },
 {
  "arquivo": "guarda-roupa",
  "titulo": "Infinity mirror, hand-washing sink and wardrobes in the spa of Amantaka luxury Resort & Hotel in Luang Prabang Laos.jpg",
  "link": "https://commons.wikimedia.org/wiki/File:Infinity_mirror,_hand-washing_sink_and_wardrobes_in_the_spa_of_Amantaka_luxury_Resort_%26_Hotel_in_Luang_Prabang_Laos.jpg",
  "licenca": "CC BY-SA 4.0",
  "autor": "Basile Morin"
 },
 {
  "arquivo": "sofa",
  "titulo": "Cozy living room setup with a warm sofa, coffee cup, and an open book in a softly lit environment.jpg",
  "link": "https://commons.wikimedia.org/wiki/File:Cozy_living_room_setup_with_a_warm_sofa,_coffee_cup,_and_an_open_book_in_a_softly_lit_environment.jpg",
  "licenca": "CC BY 2.0",
  "autor": "Shixart1985"
 },
 {
  "arquivo": "mesa",
  "titulo": "Wright dining table - HNT.jpg",
  "link": "https://commons.wikimedia.org/wiki/File:Wright_dining_table_-_HNT.jpg",
  "licenca": "CC BY-SA 4.0",
  "autor": "Eric Polk"
 },
 {
  "arquivo": "rack",
  "titulo": "EFTA00002134 - Cozy living room with wicker furniture a TV on a wooden stand and a tiled floor under soft lighting.jpg",
  "link": "https://commons.wikimedia.org/wiki/File:EFTA00002134_-_Cozy_living_room_with_wicker_furniture_a_TV_on_a_wooden_stand_and_a_tiled_floor_under_soft_lighting.jpg",
  "licenca": "Public domain",
  "autor": "Federal Bureau of Investigation"
 },
 {
  "arquivo": "criado-mudo",
  "titulo": "Antique bedside table - Casa Loma.jpg",
  "link": "https://commons.wikimedia.org/wiki/File:Antique_bedside_table_-_Casa_Loma.jpg",
  "licenca": "CC BY 2.0",
  "autor": "Thomas Quine"
 },
 {
  "arquivo": "armario-cozinha",
  "titulo": "Cupboard in the Kitchen - geograph.org.uk - 4379676.jpg",
  "link": "https://commons.wikimedia.org/wiki/File:Cupboard_in_the_Kitchen_-_geograph.org.uk_-_4379676.jpg",
  "licenca": "CC BY-SA 2.0",
  "autor": "Bill Nicholls"
 },
 {
  "arquivo": "geladeira",
  "titulo": "Panasonic HOME REFRIGERATOR NR-C320WP-N.jpg",
  "link": "https://commons.wikimedia.org/wiki/File:Panasonic_HOME_REFRIGERATOR_NR-C320WP-N.jpg",
  "licenca": "CC BY-SA 4.0",
  "autor": "Dinkun Chen"
 },
 {
  "arquivo": "fogao",
  "titulo": "Heat diffuser for a gas cooker (332131168).jpg",
  "link": "https://commons.wikimedia.org/wiki/File:Heat_diffuser_for_a_gas_cooker_(332131168).jpg",
  "licenca": "CC BY 2.0",
  "autor": "Andy / Andrew Fogg from near Cambridge, UK"
 },
 {
  "arquivo": "maquina-lavar",
  "titulo": "Washing Machine Beko.jpg",
  "link": "https://commons.wikimedia.org/wiki/File:Washing_Machine_Beko.jpg",
  "licenca": "CC BY 2.0",
  "autor": "zzpza"
 },
 {
  "arquivo": "micro-ondas",
  "titulo": "Microwave oven flashon.jpg",
  "link": "https://commons.wikimedia.org/wiki/File:Microwave_oven_flashon.jpg",
  "licenca": "Public domain",
  "autor": "Wrightmt"
 },
 {
  "arquivo": "liquidificador",
  "titulo": "Blender (AM 2023.43.1-3).jpg",
  "link": "https://commons.wikimedia.org/wiki/File:Blender_(AM_2023.43.1-3).jpg",
  "licenca": "CC BY 4.0",
  "autor": "Auckland War Memorial Museum"
 },
 {
  "arquivo": "ferro",
  "titulo": "Electric steam iron.jpg",
  "link": "https://commons.wikimedia.org/wiki/File:Electric_steam_iron.jpg",
  "licenca": "CC BY-SA 3.0",
  "autor": "Colin"
 },
 {
  "arquivo": "panelas",
  "titulo": "CORDOflam VEB Porzellanfabrik Freiberg.jpg",
  "link": "https://commons.wikimedia.org/wiki/File:CORDOflam_VEB_Porzellanfabrik_Freiberg.jpg",
  "licenca": "CC BY-SA 4.0",
  "autor": "Przemek.Zborowski"
 },
 {
  "arquivo": "pratos",
  "titulo": "Tallrik - Ystad-2018.jpg",
  "link": "https://commons.wikimedia.org/wiki/File:Tallrik_-_Ystad-2018.jpg",
  "licenca": "CC BY 3.0",
  "autor": "Foto: Jonn Leffmann"
 },
 {
  "arquivo": "copos",
  "titulo": "Purple glow-in-the-dark Starbucks tumblers at Safeway.jpg",
  "link": "https://commons.wikimedia.org/wiki/File:Purple_glow-in-the-dark_Starbucks_tumblers_at_Safeway.jpg",
  "licenca": "CC BY-SA 4.0",
  "autor": "Ser Amantio di Nicolao"
 },
 {
  "arquivo": "talheres",
  "titulo": "Fork, knife and spoon made of bamboo on a plate.jpg",
  "link": "https://commons.wikimedia.org/wiki/File:Fork,_knife_and_spoon_made_of_bamboo_on_a_plate.jpg",
  "licenca": "CC0",
  "autor": "Cupofjoy"
 },
 {
  "arquivo": "facas",
  "titulo": "2020 Noże kuchenne Gerlach.jpg",
  "link": "https://commons.wikimedia.org/wiki/File:2020_No%C5%BCe_kuchenne_Gerlach.jpg",
  "licenca": "CC BY-SA 4.0",
  "autor": "Jacek Halicki"
 },
 {
  "arquivo": "potes",
  "titulo": "Plastic food containers in South Korea.jpg",
  "link": "https://commons.wikimedia.org/wiki/File:Plastic_food_containers_in_South_Korea.jpg",
  "licenca": "CC0",
  "autor": "Choi Kwang-mo"
 },
 {
  "arquivo": "pano-prato",
  "titulo": "Tea towels (set of) (AM 2002.64.1-3).jpg",
  "link": "https://commons.wikimedia.org/wiki/File:Tea_towels_(set_of)_(AM_2002.64.1-3).jpg",
  "licenca": "CC BY 4.0",
  "autor": "Ina Sodersten"
 },
 {
  "arquivo": "lencol",
  "titulo": "Dormeo bedding FLEUR image 4.jpg",
  "link": "https://commons.wikimedia.org/wiki/File:Dormeo_bedding_FLEUR_image_4.jpg",
  "licenca": "CC BY-SA 4.0",
  "autor": "Studio Moderna"
 },
 {
  "arquivo": "travesseiro",
  "titulo": "Pillows on a hotel bed.jpg",
  "link": "https://commons.wikimedia.org/wiki/File:Pillows_on_a_hotel_bed.jpg",
  "licenca": "CC BY-SA 4.0",
  "autor": "Amin"
 },
 {
  "arquivo": "cobertor",
  "titulo": "Grey knitted blanket.jpg",
  "link": "https://commons.wikimedia.org/wiki/File:Grey_knitted_blanket.jpg",
  "licenca": "CC BY-SA 4.0",
  "autor": "Hannah Clover"
 },
 {
  "arquivo": "toalha-banho",
  "titulo": "Towels-2822910 960 720.jpg",
  "link": "https://commons.wikimedia.org/wiki/File:Towels-2822910_960_720.jpg",
  "licenca": "CC BY-SA 4.0",
  "autor": "Johan Jim"
 },
 {
  "arquivo": "toalha-rosto",
  "titulo": "Towel and small towel.jpg",
  "link": "https://commons.wikimedia.org/wiki/File:Towel_and_small_towel.jpg",
  "licenca": "CC BY 2.5",
  "autor": "Jessica F."
 },
 {
  "arquivo": "tapete-banheiro",
  "titulo": "Dormeo tepih za kopalnico 02 bez.jpg",
  "link": "https://commons.wikimedia.org/wiki/File:Dormeo_tepih_za_kopalnico_02_bez.jpg",
  "licenca": "CC BY-SA 4.0",
  "autor": "Studio Moderna"
 },
 {
  "arquivo": "varal",
  "titulo": "Laundry day.jpg",
  "link": "https://commons.wikimedia.org/wiki/File:Laundry_day.jpg",
  "licenca": "CC BY-SA 2.0",
  "autor": "Joybot"
 },
 {
  "arquivo": "cortina",
  "titulo": "Interior of Willistead Manor (two chairs by window), Windsor, Ontario, 2025-06-07.jpg",
  "link": "https://commons.wikimedia.org/wiki/File:Interior_of_Willistead_Manor_(two_chairs_by_window),_Windsor,_Ontario,_2025-06-07.jpg",
  "licenca": "CC BY-SA 4.0",
  "autor": "Crisco 1492"
 },
 {
  "arquivo": "toalha-mesa",
  "titulo": "Table covered with tablecloth clip art.png",
  "link": "https://commons.wikimedia.org/wiki/File:Table_covered_with_tablecloth_clip_art.png",
  "licenca": "CC BY-SA 3.0",
  "autor": "Smart Servier"
 },
 {
  "arquivo": "colchao",
  "titulo": "Pillowtop-mattress.jpg",
  "link": "https://commons.wikimedia.org/wiki/File:Pillowtop-mattress.jpg",
  "licenca": "CC BY 2.5",
  "autor": "Jeffrey M. Vinocur"
 }
];
  const EMOJI = {"Móveis": "🛋️", "Eletrodomésticos": "🔌", "Itens da casa": "🏠", "Cozinha": "🍳", "Cama e banho": "🛏️", "Limpeza e casa": "🧹", "Crianças": "🧸", "Brinquedos": "🧸", "Trabalho da Joice": "📚", "Ferramentas do Kerlon": "🔨", "Veículos": "⛑️", "Roupas da Joice": "👚", "Roupas do Kerlon": "👕", "Material de construção": "🧱"};
  const EMOJI_ITEM = [["mochila", "🎒"], ["cesto de lixo", "🗑️"], ["cesto de roupa", "🧺"], ["brinquedo", "🧸"], ["bicicleta", "🚲"], ["capacete", "⛑️"], ["tenis", "👟"], ["chinelo", "🩴"], ["sandalia", "👡"], ["bota", "👢"], ["calcado", "👟"], ["sapato", "👟"], ["meia", "🧦"], ["body", "👶"], ["bodies", "👶"], ["casaco", "🧥"], ["vestido", "👗"], ["camiseta", "👕"], ["short", "🩳"], ["calcinha", "🩲"], ["calca", "👖"], ["blusa", "👚"], ["roupa", "👗"], ["fralda", "🍼"], ["botijao", "🔥"], ["air fryer", "🍟"], ["ventilador", "🌀"], ["chuveiro", "🚿"], ["tv", "📺"], ["aspirador", "🧹"], ["impressora", "🖨️"], ["calculadora", "🧮"], ["papel", "📄"], ["mouse", "🖱️"], ["teclado", "🎹"], ["livro", "📚"], ["maquita", "🪚"], ["serra", "🪚"], ["furadeira", "🔩"], ["trena", "📏"], ["martelo", "🔨"], ["banheira", "🛁"], ["mantinha", "🧸"], ["primeiros socorros", "🩹"], ["comoda", "🗄️"], ["estante", "📚"], ["computador", "💻"], ["banqueta", "🪑"], ["banheiro", "🚿"], ["cabide", "👔"]];
  function norm(s) { return String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); }
  function fotoDoItem(nome) {
    const n = norm(nome);
    for (const [arquivo, palavras] of REGRAS) if (palavras.some(p => n.includes(p))) return arquivo ? "assets/img/itens/" + arquivo + ".jpg" : "";
    return "";
  }
  function emojiDaCategoria(cat, nome) {
    const n = norm(nome);
    for (const [p, e] of EMOJI_ITEM) if (n.includes(p)) return e;
    return EMOJI[cat] || "🎁";
  }
  window.Fotos = { slug: s => norm(s).replace(/[^a-z0-9]+/g, "-"), fotoDoItem, emojiDaCategoria, CREDITOS };
})();
