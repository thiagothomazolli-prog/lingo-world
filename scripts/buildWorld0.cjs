const fs = require('fs');

// Preserve existing verified REAL_VOCAB_IMAGES from v1.18.0
let existingImagesMap = {};
try {
  const existingContent = fs.readFileSync('src/data/realVocabImages.ts', 'utf-8');
  const m = existingContent.match(/export const REAL_VOCAB_IMAGES:\s*Record<string,\s*string>\s*=\s*(\{[\s\S]*?\});/);
  if (m) {
    existingImagesMap = JSON.parse(m[1]);
  }
} catch {
  // ignore
}

// Helper for each generic vocabulary word (8 words per module, between 6 and 10 words):
// 1. Palavra em inglês (word - generic term)
// 2. Tradução em português (pt)
// 3. Pronúncia simplificada (simplePronunciation, ex: "dór") + IPA (phonetic)
// 4. Frase curta de exemplo em inglês com tradução (exampleEn, examplePt)
// 5. Imagem ilustrativa real (query) + ícone (emoji)
function w(word, pt, simplePronunciation, phonetic, exampleEn, examplePt, emoji, query, forceOverrideImage = false) {
  return {
    text: word,
    word,
    label: word,
    pt,
    simplePronunciation,
    phonetic,
    exampleEn,
    examplePt,
    sentence: exampleEn,
    emoji,
    studioQuery: query || `single ${word} isolated on white background real photo`,
    forceOverrideImage,
  };
}

// ============================================================================
// 6 TEMAS COMPLETOS (CASA, COMIDA, CORPO HUMANO, TRANSPORTE, ROUPAS E TRABALHO)
// Cada tema é dividido em 4 MÓDULOS separados por nível de frequência de uso:
//   - Módulo 1: palavras essenciais e mais comuns
//   - Módulo 2: palavras comuns
//   - Módulo 3: palavras intermediárias
//   - Módulo 4: palavras menos comuns ou específicas
// Cada módulo possui 8 palavras genéricas (entre 6 e 10 palavras, para não sobrecarregar o aluno)
// ============================================================================

const THEMATIC_MODULES = [
  // ==========================================================================
  // TEMA 1: A CASA (HOME) — 4 MÓDULOS POR FREQUÊNCIA (8 PALAVRAS CADA)
  // ==========================================================================
  {
    themeId: 'home',
    themeTitle: 'Tema 1: A Casa',
    frequencyLevel: 'Módulo 1 • Essenciais e Mais Comuns',
    title: 'A Casa • Módulo 1: Palavras Essenciais',
    subtitle: 'Tema: A Casa (1/4) • 8 palavras essenciais e mais comuns do dia a dia',
    pedagogicalObjective: 'Aprender as 8 palavras mais essenciais sobre a casa: Door, Window, Room, Floor, Kitchen, Bedroom, Table e Chair.',
    icon: 'house',
    theory: [
      'Tema: A Casa — Módulo 1 (Palavras essenciais e mais comuns): aprenda primeiro os termos mais frequentes do cotidiano residencial.',
      'Palavras deste módulo (8): Door ("dór" = Porta), Window ("uín-dou" = Janela), Room ("rúm" = Quarto/Cômodo), Floor ("flór" = Chão), Kitchen ("kít-chen" = Cozinha), Bedroom ("béd-rum" = Quarto de dormir), Table ("têi-bol" = Mesa) e Chair ("tchér" = Cadeira).'
    ],
    items: [
      w('Door', 'Porta', 'dór', '/dɔːr/', 'Please close the door.', 'Por favor, feche a porta.', '🚪', 'wooden front entrance door of a house real photo'),
      w('Window', 'Janela', 'uín-dou', '/ˈwɪn.doʊ/', 'Open the window, please.', 'Abra a janela, por favor.', '🪟', 'house glass window with curtains real photo'),
      w('Room', 'Quarto / Cômodo', 'rúm', '/ruːm/', 'This room is very bright.', 'Este cômodo é muito iluminado.', '🏠', 'cozy bright house room interior real photo', true),
      w('Floor', 'Chão / Piso', 'flór', '/flɔːr/', 'The floor is clean.', 'O chão está limpo.', '🟫', 'ceramic tile floor in house room real photo', true),
      w('Kitchen', 'Cozinha', 'kít-chen', '/ˈkɪtʃ.ən/', 'We cook in the kitchen.', 'Nós cozinhamos na cozinha.', '🍳', 'modern home kitchen interior real photo', true),
      w('Bedroom', 'Quarto de dormir', 'béd-rum', '/ˈbed.ruːm/', 'I sleep in my bedroom.', 'Eu durmo no meu quarto.', '🛏️', 'cozy bedroom interior with bed real photo', true),
      w('Table', 'Mesa', 'têi-bol', '/ˈteɪ.bəl/', 'The food is on the table.', 'A comida está na mesa.', '🪑', 'wooden kitchen dining table with chairs real photo'),
      w('Chair', 'Cadeira', 'tchér', '/tʃer/', 'Sit on this chair.', 'Sente-se nesta cadeira.', '🪑', 'single wooden dining chair furniture on white background'),
    ],
  },
  {
    themeId: 'home',
    themeTitle: 'Tema 1: A Casa',
    frequencyLevel: 'Módulo 2 • Palavras Comuns',
    title: 'A Casa • Módulo 2: Palavras Comuns',
    subtitle: 'Tema: A Casa (2/4) • 8 palavras comuns da estrutura e móveis',
    pedagogicalObjective: 'Dominar 8 palavras comuns da casa: Roof, Wall, Bathroom, Living room, Bed, Sofa, Fridge e Stove.',
    icon: 'house',
    theory: [
      'Tema: A Casa — Módulo 2 (Palavras comuns): amplie sua base com os cômodos e itens domésticos comuns.',
      'Palavras deste módulo (8): Roof ("rúf" = Telhado), Wall ("uól" = Parede), Bathroom ("béth-rum" = Banheiro), Living room ("lí-ving rúm" = Sala de estar), Bed ("béd" = Cama), Sofa ("sôu-fa" = Sofá), Fridge ("frídj" = Geladeira) e Stove ("stôuv" = Fogão).'
    ],
    items: [
      w('Roof', 'Telhado', 'rúf', '/ruːf/', 'The roof protects the house.', 'O telhado protege a casa.', '🏠', 'house roof with ceramic tiles on top of house exterior real photo'),
      w('Wall', 'Parede', 'uól', '/wɔːl/', 'The wall is painted white.', 'A parede está pintada de branco.', '🧱', 'interior house room wall painted real photo', true),
      w('Bathroom', 'Banheiro', 'béth-rum', '/ˈbæθ.ruːm/', 'Wash your hands in the bathroom.', 'Lave as mãos no banheiro.', '🚿', 'clean modern home bathroom interior real photo', true),
      w('Living room', 'Sala de estar', 'lí-ving rúm', '/ˈlɪv.ɪŋ ruːm/', 'We relax in the living room.', 'Nós descansamos na sala de estar.', '🛋️', 'cozy living room interior with sofa real photo', true),
      w('Bed', 'Cama', 'béd', '/bed/', 'My bed is very comfortable.', 'Minha cama é muito confortável.', '🛏️', 'comfortable bedroom bed with mattress and pillows on white background'),
      w('Sofa', 'Sofá', 'sôu-fa', '/ˈsoʊ.fə/', 'Sit on the living room sofa.', 'Sente-se no sofá da sala.', '🛋️', 'comfortable living room sofa couch on white background'),
      w('Fridge', 'Geladeira', 'frídj', '/frɪdʒ/', 'The milk is in the fridge.', 'O leite está na geladeira.', '🧊', 'modern stainless steel refrigerator fridge appliance on white background'),
      w('Stove', 'Fogão', 'stôuv', '/stoʊv/', 'She cooks dinner on the stove.', 'Ela faz o jantar no fogão.', '🔥', 'kitchen gas stove oven appliance on white background'),
    ],
  },
  {
    themeId: 'home',
    themeTitle: 'Tema 1: A Casa',
    frequencyLevel: 'Módulo 3 • Palavras Intermediárias',
    title: 'A Casa • Módulo 3: Palavras Intermediárias',
    subtitle: 'Tema: A Casa (3/4) • 8 palavras intermediárias da residência',
    pedagogicalObjective: 'Expandir o vocabulário residencial com 8 palavras intermediárias: Ceiling, Stairs, Garage, Balcony, Curtain, Rug, Pillow e Shelf.',
    icon: 'house',
    theory: [
      'Tema: A Casa — Módulo 3 (Palavras intermediárias): partes e objetos complementares da residência.',
      'Palavras deste módulo (8): Ceiling ("sí-ling" = Teto), Stairs ("stérz" = Escada), Garage ("ga-rádj" = Garagem), Balcony ("bél-co-ni" = Varanda), Curtain ("câr-ten" = Cortina), Rug ("râg" = Tapete), Pillow ("pí-lou" = Travesseiro) e Shelf ("xélf" = Prateleira).'
    ],
    items: [
      w('Ceiling', 'Teto', 'sí-ling', '/ˈsiː.lɪŋ/', 'The light is on the ceiling.', 'A luminária fica no teto.', '🏠', 'room ceiling overhead view with ceiling light real photo'),
      w('Stairs', 'Escada', 'stérz', '/sterz/', 'Walk up the stairs carefully.', 'Suba a escada com cuidado.', '🪜', 'house front porch entrance steps stairs real photo'),
      w('Garage', 'Garagem', 'ga-rádj', '/ɡəˈrɑːʒ/', 'The car is in the garage.', 'O carro está na garagem.', '🚗', 'residential house garage with car inside real photo', true),
      w('Balcony', 'Varanda / Sacada', 'bél-co-ni', '/ˈbæl.kə.ni/', 'The apartment has a balcony.', 'O apartamento tem uma varanda.', '🌤️', 'house apartment balcony with railing and chair real photo', true),
      w('Curtain', 'Cortina', 'câr-ten', '/ˈkɜːr.tən/', 'Close the window curtain.', 'Feche a cortina da janela.', '🪟', 'fabric window curtains hanging on rod real photo'),
      w('Rug', 'Tapete', 'râg', '/rʌɡ/', 'There is a soft rug on the floor.', 'Há um tapete macio no chão.', '🟥', 'living room floor rug carpet under coffee table real photo'),
      w('Pillow', 'Travesseiro', 'pí-lou', '/ˈpɪl.oʊ/', 'This pillow is very soft.', 'Este travesseiro é muito macio.', '⬜', 'soft white bed sleeping pillow on white background'),
      w('Shelf', 'Prateleira', 'xélf', '/ʃelf/', 'Put the book on the shelf.', 'Coloque o livro na prateleira.', '📚', 'wooden wall bookshelf with books real photo', true),
    ],
  },
  {
    themeId: 'home',
    themeTitle: 'Tema 1: A Casa',
    frequencyLevel: 'Módulo 4 • Menos Comuns ou Específicas',
    title: 'A Casa • Módulo 4: Menos Comuns',
    subtitle: 'Tema: A Casa (4/4) • 8 palavras menos comuns ou específicas da casa',
    pedagogicalObjective: 'Conhecer 8 termos mais específicos da casa: Attic, Basement, Chimney, Doorknob, Gutter, Fence, Faucet e Closet.',
    icon: 'house',
    theory: [
      'Tema: A Casa — Módulo 4 (Palavras menos comuns ou específicas): detalhes estruturais e específicos da residência.',
      'Palavras deste módulo (8): Attic ("é-tik" = Sótão), Basement ("bêis-ment" = Porão), Chimney ("tchím-ni" = Chaminé), Doorknob ("dór-nób" = Maçaneta), Gutter ("gâ-ter" = Calha), Fence ("féns" = Cerca), Faucet ("fó-set" = Torneira) e Closet ("cló-zet" = Armário/Closet).'
    ],
    items: [
      w('Attic', 'Sótão', 'é-tik', '/ˈæt.ɪk/', 'Old boxes are in the attic.', 'As caixas antigas estão no sótão.', '🏠', 'house wooden attic room under roof real photo', true),
      w('Basement', 'Porão', 'bêis-ment', '/ˈbeɪs.mənt/', 'The basement is downstairs.', 'O porão fica no andar de baixo.', '🪜', 'house basement room with stairs real photo', true),
      w('Chimney', 'Chaminé', 'tchím-ni', '/ˈtʃɪm.ni/', 'Smoke comes out of the chimney.', 'A fumaça sai pela chaminé.', '🧱', 'brick chimney on house roof exterior real photo', true),
      w('Doorknob', 'Maçaneta', 'dór-nób', '/ˈdɔːr.nɑːb/', 'Turn the doorknob to open it.', 'Gire a maçaneta para abrir.', '🚪', 'metal doorknob handle on wooden door closeup real photo'),
      w('Gutter', 'Calha', 'gâ-ter', '/ˈɡʌt.ər/', 'Rain flows through the gutter.', 'A chuva escorre pela calha.', '🌧️', 'house roof rain gutter with downspout real photo', true),
      w('Fence', 'Cerca', 'féns', '/fens/', 'A fence surrounds the yard.', 'Uma cerca contorna o quintal.', '🏡', 'white wooden picket fence in front of house garden real photo'),
      w('Faucet', 'Torneira', 'fó-set', '/ˈfɔː.sɪt/', 'Turn off the water faucet.', 'Feche a torneira de água.', '🚰', 'chrome kitchen sink faucet tap with running water closeup real photo'),
      w('Closet', 'Armário / Closet', 'cló-zet', '/ˈklɑː.zɪt/', 'Hang your coat in the closet.', 'Pendure seu casaco no armário.', '🚪', 'open bedroom wardrobe closet with clothes on hangers real photo', true),
    ],
  },

  // ==========================================================================
  // TEMA 2: COMIDA (FOOD) — 4 MÓDULOS POR FREQUÊNCIA (8 PALAVRAS CADA)
  // ==========================================================================
  {
    themeId: 'food',
    themeTitle: 'Tema 2: Comida',
    frequencyLevel: 'Módulo 1 • Essenciais e Mais Comuns',
    title: 'Comida • Módulo 1: Palavras Essenciais',
    subtitle: 'Tema: Comida (1/4) • 8 alimentos e bebidas essenciais do dia a dia',
    pedagogicalObjective: 'Dominar os 8 alimentos e bebidas mais essenciais: Water, Bread, Rice, Beans, Meat, Chicken, Egg e Milk.',
    icon: 'apple',
    theory: [
      'Tema: Comida — Módulo 1 (Palavras essenciais e mais comuns): os alimentos mais presentes nas refeições diárias.',
      'Palavras deste módulo (8): Water ("uó-ter" = Água), Bread ("bréd" = Pão), Rice ("ráis" = Arroz), Beans ("bínz" = Feijão), Meat ("mít" = Carne), Chicken ("tchí-ken" = Frango), Egg ("ég" = Ovo) e Milk ("mílk" = Leite).'
    ],
    items: [
      w('Water', 'Água', 'uó-ter', '/ˈwɔː.tər/', 'I drink cold water.', 'Eu bebo água gelada.', '💧', 'clear glass of drinking water on white background', true),
      w('Bread', 'Pão', 'bréd', '/bred/', 'I eat warm bread for breakfast.', 'Eu como pão quentinho no café da manhã.', '🍞', 'fresh loaf of sliced bread on white background'),
      w('Rice', 'Arroz', 'ráis', '/raɪs/', 'We eat white rice every day.', 'Nós comemos arroz branco todos os dias.', '🍚', 'white bowl of cooked white rice on white background'),
      w('Beans', 'Feijão', 'bínz', '/biːnz/', 'Rice and beans taste great.', 'Arroz e feijão são deliciosos.', '🫘', 'bowl of cooked brown beans food on white background'),
      w('Meat', 'Carne', 'mít', '/miːt/', 'He cooked the meat on the grill.', 'Ele assou a carne na grelha.', '🥩', 'cooked beef steak meat on plate on white background', true),
      w('Chicken', 'Frango', 'tchí-ken', '/ˈtʃɪk.ɪn/', 'We had roast chicken for lunch.', 'Comemos frango assado no almoço.', '🍗', 'roasted chicken food on plate on white background'),
      w('Egg', 'Ovo', 'ég', '/eɡ/', 'I like eggs in the morning.', 'Eu gosto de ovos de manhã.', '🥚', 'fresh chicken eggs on white background', true),
      w('Milk', 'Leite', 'mílk', '/mɪlk/', 'Drink a glass of milk.', 'Beba um copo de leite.', '🥛', 'glass and carton of white milk on white background'),
    ],
  },
  {
    themeId: 'food',
    themeTitle: 'Tema 2: Comida',
    frequencyLevel: 'Módulo 2 • Palavras Comuns',
    title: 'Comida • Módulo 2: Palavras Comuns',
    subtitle: 'Tema: Comida (2/4) • 8 alimentos e bebidas comuns',
    pedagogicalObjective: 'Aprender 8 alimentos muito comuns: Coffee, Juice, Apple, Banana, Cheese, Fish, Soup e Salad.',
    icon: 'apple',
    theory: [
      'Tema: Comida — Módulo 2 (Palavras comuns): bebidas, frutas e pratos frequentes.',
      'Palavras deste módulo (8): Coffee ("có-fi" = Café), Juice ("djús" = Suco), Apple ("é-pol" = Maçã), Banana ("ba-né-na" = Banana), Cheese ("tchíz" = Queijo), Fish ("fíx" = Peixe), Soup ("súp" = Sopa) e Salad ("sé-lad" = Salada).'
    ],
    items: [
      w('Coffee', 'Café', 'có-fi', '/ˈkɔː.fi/', 'She loves hot coffee.', 'Ela adora café quente.', '☕', 'cup of hot black coffee on white background', true),
      w('Juice', 'Suco', 'djús', '/dʒuːs/', 'Fresh orange juice is delicious.', 'Suco de laranja fresco é delicioso.', '🧃', 'glass pitcher of fresh orange juice on white background'),
      w('Apple', 'Maçã', 'é-pol', '/ˈæp.əl/', 'This red apple is sweet.', 'Esta maçã vermelha é doce.', '🍎', 'single fresh red apple fruit with green leaf on white background'),
      w('Banana', 'Banana', 'ba-né-na', '/bəˈnæn.ə/', 'Peel the yellow banana.', 'Descasque a banana amarela.', '🍌', 'ripe yellow bananas fruit on white background'),
      w('Cheese', 'Queijo', 'tchíz', '/tʃiːz/', 'Put cheese on the bread.', 'Coloque queijo no pão.', '🧀', 'wedge of yellow cheese on white background'),
      w('Fish', 'Peixe', 'fíx', '/fɪʃ/', 'Grilled fish is very healthy.', 'Peixe grelhado é muito saudável.', '🐟', 'cooked grilled fish fillet on plate on white background', true),
      w('Soup', 'Sopa', 'súp', '/suːp/', 'Hot soup is great at night.', 'Sopa quente é ótima à noite.', '🍲', 'bowl of hot vegetable soup with spoon on white background', true),
      w('Salad', 'Salada', 'sé-lad', '/ˈsæl.əd/', 'I made a fresh salad.', 'Eu fiz uma salada fresca.', '🥗', 'bowl of fresh green vegetable salad on white background', true),
    ],
  },
  {
    themeId: 'food',
    themeTitle: 'Tema 2: Comida',
    frequencyLevel: 'Módulo 3 • Palavras Intermediárias',
    title: 'Comida • Módulo 3: Palavras Intermediárias',
    subtitle: 'Tema: Comida (3/4) • 8 pratos, frutas e legumes intermediários',
    pedagogicalObjective: 'Ampliar o vocabulário alimentar com 8 palavras intermediárias: Pasta, Cake, Orange, Tomato, Potato, Onion, Carrot e Sandwich.',
    icon: 'apple',
    theory: [
      'Tema: Comida — Módulo 3 (Palavras intermediárias): massas, vegetais e lanches do cotidiano.',
      'Palavras deste módulo (8): Pasta ("pás-ta" = Macarrão), Cake ("kêik" = Bolo), Orange ("ó-rendj" = Laranja), Tomato ("to-mêi-tou" = Tomate), Potato ("po-têi-tou" = Batata), Onion ("â-nion" = Cebola), Carrot ("ké-rot" = Cenoura) e Sandwich ("sénd-uitch" = Sanduíche).'
    ],
    items: [
      w('Pasta', 'Macarrão', 'pás-ta', '/ˈpɑː.stə/', 'We love pasta for lunch.', 'Adoramos macarrão no almoço.', '🍝', 'plate of spaghetti pasta with tomato sauce on white background'),
      w('Cake', 'Bolo', 'kêik', '/keɪk/', 'She baked a chocolate cake.', 'Ela assou um bolo de chocolate.', '🍰', 'chocolate cake on plate on white background', true),
      w('Orange', 'Laranja', 'ó-rendj', '/ˈɔːr.ɪndʒ/', 'This orange is very juicy.', 'Esta laranja tem muito suco.', '🍊', 'fresh orange fruit whole and half on white background'),
      w('Tomato', 'Tomate', 'to-mêi-tou', '/təˈmeɪ.toʊ/', 'Slice the red tomato.', 'Corte o tomate em fatias.', '🍅', 'fresh red tomato vegetable on white background'),
      w('Potato', 'Batata', 'po-têi-tou', '/pəˈteɪ.toʊ/', 'Baked potatoes are delicious.', 'Batatas assadas são deliciosas.', '🥔', 'raw potatoes vegetables on white background'),
      w('Onion', 'Cebola', 'â-nion', '/ˈʌn.jən/', 'Chop the onion for the sauce.', 'Pique a cebola para o molho.', '🧅', 'whole onion vegetable on white background'),
      w('Carrot', 'Cenoura', 'ké-rot', '/ˈkær.ət/', 'Carrots are crunchy and sweet.', 'Cenouras são crocantes e doces.', '🥕', 'fresh orange carrot vegetable on white background'),
      w('Sandwich', 'Sanduíche', 'sénd-uitch', '/ˈsæn.wɪtʃ/', 'I packed a cheese sandwich.', 'Eu preparei um sanduíche de queijo.', '🥪', 'fresh sandwich with cheese and lettuce on white background', true),
    ],
  },
  {
    themeId: 'food',
    themeTitle: 'Tema 2: Comida',
    frequencyLevel: 'Módulo 4 • Menos Comuns ou Específicas',
    title: 'Comida • Módulo 4: Menos Comuns',
    subtitle: 'Tema: Comida (4/4) • 8 ingredientes e alimentos específicos',
    pedagogicalObjective: 'Conhecer 8 alimentos e ingredientes específicos: Garlic, Pineapple, Avocado, Broccoli, Mushroom, Pepper, Honey e Flour.',
    icon: 'apple',
    theory: [
      'Tema: Comida — Módulo 4 (Palavras menos comuns ou específicas): ingredientes culinários e vegetais específicos.',
      'Palavras deste módulo (8): Garlic ("gár-lik" = Alho), Pineapple ("pái-né-pol" = Abacaxi), Avocado ("a-vo-cá-dou" = Abacate), Broccoli ("bró-co-li" = Brócolis), Mushroom ("mâx-rum" = Cogumelo), Pepper ("pé-per" = Pimentão/Pimenta), Honey ("râ-ni" = Mel) e Flour ("fláu-er" = Farinha).'
    ],
    items: [
      w('Garlic', 'Alho', 'gár-lik', '/ˈɡɑːr.lɪk/', 'Garlic gives flavor to food.', 'O alho dá sabor à comida.', '🧄', 'white garlic bulb and cloves on white background'),
      w('Pineapple', 'Abacaxi', 'pái-né-pol', '/ˈpaɪnˌæp.əl/', 'Pineapple is a tropical fruit.', 'O abacaxi é uma fruta tropical.', '🍍', 'whole pineapple fruit on white background', true),
      w('Avocado', 'Abacate', 'a-vo-cá-dou', '/ˌæv.əˈkɑː.doʊ/', 'Avocado is rich and creamy.', 'O abacate é rico e cremoso.', '🥑', 'green avocado cut in half on white background', true),
      w('Broccoli', 'Brócolis', 'bró-co-li', '/ˈbrɑː.kəl.i/', 'Broccoli is very nutritious.', 'O brócolis é muito nutritivo.', '🥦', 'fresh green broccoli head on white background', true),
      w('Mushroom', 'Cogumelo', 'mâx-rum', '/ˈmʌʃ.ruːm/', 'Add mushrooms to the sauce.', 'Adicione cogumelos ao molho.', '🍄', 'fresh champignon mushrooms on white background', true),
      w('Pepper', 'Pimentão / Pimenta', 'pé-per', '/ˈpep.ər/', 'Red pepper adds color to the dish.', 'O pimentão dá cor ao prato.', '🫑', 'fresh red bell pepper vegetable on white background', true),
      w('Honey', 'Mel', 'râ-ni', '/ˈhʌn.i/', 'Bees make golden honey.', 'As abelhas produzem mel.', '🍯', 'jar of golden honey with dipper on white background', true),
      w('Flour', 'Farinha', 'fláu-er', '/ˈflaʊ.ər/', 'Mix flour and eggs for the cake.', 'Misture farinha e ovos para o bolo.', '🥣', 'white wheat flour in bowl on white background', true),
    ],
  },

  // ==========================================================================
  // TEMA 3: CORPO HUMANO (BODY) — 4 MÓDULOS POR FREQUÊNCIA (8 PALAVRAS CADA)
  // ==========================================================================
  {
    themeId: 'body',
    themeTitle: 'Tema 3: Corpo Humano',
    frequencyLevel: 'Módulo 1 • Essenciais e Mais Comuns',
    title: 'Corpo Humano • Módulo 1: Palavras Essenciais',
    subtitle: 'Tema: Corpo Humano (1/4) • 8 partes essenciais do corpo',
    pedagogicalObjective: 'Reconhecer as 8 partes mais essenciais do corpo humano: Head, Hand, Foot, Eye, Ear, Nose, Mouth e Arm.',
    icon: 'star',
    theory: [
      'Tema: Corpo Humano — Módulo 1 (Palavras essenciais e mais comuns): as partes fundamentais do corpo.',
      'Palavras deste módulo (8): Head ("réd" = Cabeça), Hand ("rénd" = Mão), Foot ("fút" = Pé), Eye ("ái" = Olho), Ear ("ír" = Orelha/Ouvido), Nose ("nôuz" = Nariz), Mouth ("máuth" = Boca) e Arm ("árm" = Braço).'
    ],
    items: [
      w('Head', 'Cabeça', 'réd', '/hed/', 'Nod your head to say yes.', 'Balance a cabeça para dizer sim.', '🧑', 'person head portrait closeup real photo', true),
      w('Hand', 'Mão', 'rénd', '/hænd/', 'Raise your hand to speak.', 'Levante a mão para falar.', '✋', 'open human hand palm on white background', true),
      w('Foot', 'Pé', 'fút', '/fʊt/', 'Put your shoe on your foot.', 'Coloque o sapato no pé.', '🦶', 'human bare foot on white background', true),
      w('Eye', 'Olho', 'ái', '/aɪ/', 'She has brown eyes.', 'Ela tem olhos castanhos.', '👁️', 'human eye closeup real photo', true),
      w('Ear', 'Orelha / Ouvido', 'ír', '/ɪr/', 'We listen with our ears.', 'Nós ouvimos com os ouvidos.', '👂', 'human ear closeup real photo', true),
      w('Nose', 'Nariz', 'nôuz', '/noʊz/', 'Breathe through your nose.', 'Respire pelo nariz.', '👃', 'human nose closeup real photo', true),
      w('Mouth', 'Boca', 'máuth', '/maʊθ/', 'Open your mouth to speak.', 'Abra a boca para falar.', '👄', 'smiling human mouth closeup real photo', true),
      w('Arm', 'Braço', 'árm', '/ɑːrm/', 'Stretch your arms high.', 'Estique seus braços para o alto.', '💪', 'human arm and hand on white background', true),
    ],
  },
  {
    themeId: 'body',
    themeTitle: 'Tema 3: Corpo Humano',
    frequencyLevel: 'Módulo 2 • Palavras Comuns',
    title: 'Corpo Humano • Módulo 2: Palavras Comuns',
    subtitle: 'Tema: Corpo Humano (2/4) • 8 partes comuns do corpo',
    pedagogicalObjective: 'Identificar 8 partes comuns do corpo: Leg, Hair, Face, Tooth, Finger, Back, Heart e Neck.',
    icon: 'star',
    theory: [
      'Tema: Corpo Humano — Módulo 2 (Palavras comuns): partes do corpo muito frequentes no cotidiano.',
      'Palavras deste módulo (8): Leg ("lég" = Perna), Hair ("rér" = Cabelo), Face ("fêis" = Rosto), Tooth ("túth" = Dente), Finger ("fín-guer" = Dedo da mão), Back ("bék" = Costas), Heart ("rárt" = Coração) e Neck ("nék" = Pescoço).'
    ],
    items: [
      w('Leg', 'Perna', 'lég', '/leɡ/', 'He has strong legs for running.', 'Ele tem pernas fortes para correr.', '🦵', 'runner human legs real photo', true),
      w('Hair', 'Cabelo', 'rér', '/her/', 'She brushes her long hair.', 'Ela escova o cabelo comprido.', '💇', 'healthy brown hair closeup real photo', true),
      w('Face', 'Rosto', 'fêis', '/feɪs/', 'Wash your face in the morning.', 'Lave o rosto de manhã.', '😊', 'smiling person face portrait real photo', true),
      w('Tooth', 'Dente', 'túth', '/tuːθ/', 'Brush every tooth after meals.', 'Escove os dentes após as refeições.', '🦷', 'clean white tooth dental model on white background', true),
      w('Finger', 'Dedo da mão', 'fín-guer', '/ˈfɪŋ.ɡər/', 'We have five fingers on each hand.', 'Temos cinco dedos em cada mão.', '☝️', 'hand pointing index finger on white background', true),
      w('Back', 'Costas', 'bék', '/bæk/', 'Keep your back straight.', 'Mantenha as costas retas.', '🧍', 'person back posture real photo', true),
      w('Heart', 'Coração', 'rárt', '/hɑːrt/', 'Your heart beats fast when you run.', 'Seu coração bate rápido ao correr.', '❤️', 'red heart anatomical model on white background', true),
      w('Neck', 'Pescoço', 'nék', '/nek/', 'Wrap a scarf around your neck.', 'Coloque um cachecol no pescoço.', '🧣', 'human neck and shoulders closeup real photo', true),
    ],
  },
  {
    themeId: 'body',
    themeTitle: 'Tema 3: Corpo Humano',
    frequencyLevel: 'Módulo 3 • Palavras Intermediárias',
    title: 'Corpo Humano • Módulo 3: Palavras Intermediárias',
    subtitle: 'Tema: Corpo Humano (3/4) • 8 articulações e órgãos intermediários',
    pedagogicalObjective: 'Aprender 8 partes intermediárias do corpo: Shoulder, Knee, Stomach, Skin, Tongue, Brain, Elbow e Wrist.',
    icon: 'star',
    theory: [
      'Tema: Corpo Humano — Módulo 3 (Palavras intermediárias): articulações e órgãos importantes.',
      'Palavras deste módulo (8): Shoulder ("xôul-der" = Ombro), Knee ("ní" = Joelho), Stomach ("stâ-mak" = Estômago/Barriga), Skin ("skín" = Pele), Tongue ("tâng" = Língua), Brain ("brêin" = Cérebro), Elbow ("él-bou" = Cotovelo) e Wrist ("ríst" = Pulso).'
    ],
    items: [
      w('Shoulder', 'Ombro', 'xôul-der', '/ˈʃoʊl.dər/', 'Carry the bag on your shoulder.', 'Carregue a bolsa no ombro.', '🤷', 'person shoulder closeup real photo', true),
      w('Knee', 'Joelho', 'ní', '/niː/', 'Bend your knees slowly.', 'Dobre os joelhos devagar.', '🦵', 'human knee leg joint closeup real photo', true),
      w('Stomach', 'Estômago / Barriga', 'stâ-mak', '/ˈstʌm.ək/', 'My stomach is full after dinner.', 'Meu estômago está cheio após o jantar.', '🤰', 'person holding stomach belly real photo', true),
      w('Skin', 'Pele', 'skín', '/skɪn/', 'Drink water for healthy skin.', 'Beba água para uma pele saudável.', '✋', 'healthy human skin hand closeup real photo', true),
      w('Tongue', 'Língua', 'tâng', '/tʌŋ/', 'We taste food with our tongue.', 'Sentimos o gosto com a língua.', '👅', 'mouth showing tongue closeup real photo', true),
      w('Brain', 'Cérebro', 'brêin', '/breɪn/', 'Reading exercises the brain.', 'A leitura exercita o cérebro.', '🧠', 'human brain anatomical model on white background', true),
      w('Elbow', 'Cotovelo', 'él-bou', '/ˈel.boʊ/', 'Rest your elbow on the armrest.', 'Apoie o cotovelo no braço da cadeira.', '💪', 'human arm elbow joint closeup real photo', true),
      w('Wrist', 'Pulso / Punho', 'ríst', '/rɪst/', 'She wears a watch on her wrist.', 'Ela usa um relógio no pulso.', '⌚', 'human wrist hand joint closeup real photo', true),
    ],
  },
  {
    themeId: 'body',
    themeTitle: 'Tema 3: Corpo Humano',
    frequencyLevel: 'Módulo 4 • Menos Comuns ou Específicas',
    title: 'Corpo Humano • Módulo 4: Menos Comuns',
    subtitle: 'Tema: Corpo Humano (4/4) • 8 partes específicas do rosto e corpo',
    pedagogicalObjective: 'Dominar 8 detalhes específicos do corpo: Ankle, Eyebrow, Eyelash, Chin, Cheek, Forehead, Throat e Lung.',
    icon: 'star',
    theory: [
      'Tema: Corpo Humano — Módulo 4 (Palavras menos comuns ou específicas): detalhes do rosto e sistema respiratório.',
      'Palavras deste módulo (8): Ankle ("én-kol" = Tornozelo), Eyebrow ("ái-brau" = Sobrancelha), Eyelash ("ái-léx" = Cílio), Chin ("tchín" = Queixo), Cheek ("tchík" = Bochecha), Forehead ("fór-réd" = Testa), Throat ("thrôut" = Garganta) e Lung ("lâng" = Pulmão).'
    ],
    items: [
      w('Ankle', 'Tornozelo', 'én-kol', '/ˈæŋ.kəl/', 'Warm up your ankles before running.', 'Aqueça os tornozelos antes de correr.', '🦶', 'human foot and ankle closeup real photo', true),
      w('Eyebrow', 'Sobrancelha', 'ái-brau', '/ˈaɪ.braʊ/', 'He raised one eyebrow.', 'Ele levantou uma sobrancelha.', '🤨', 'eye and eyebrow closeup real photo', true),
      w('Eyelash', 'Cílio', 'ái-léx', '/ˈaɪ.læʃ/', 'Eyelashes protect our eyes.', 'Os cílios protegem nossos olhos.', '👁️', 'long eyelashes eye closeup real photo', true),
      w('Chin', 'Queixo', 'tchín', '/tʃɪn/', 'He rested his chin on his hand.', 'Ele apoiou o queixo na mão.', '🧑', 'person chin and jawline closeup real photo', true),
      w('Cheek', 'Bochecha', 'tchík', '/tʃiːk/', 'She kissed her baby on the cheek.', 'Ela beijou o bebê na bochecha.', '😊', 'smiling face rosy cheek closeup real photo', true),
      w('Forehead', 'Testa', 'fór-réd', '/ˈfɔːr.hed/', 'She touched his forehead.', 'Ela tocou a testa dele.', '🧑', 'hand touching forehead closeup real photo', true),
      w('Throat', 'Garganta', 'thrôut', '/θroʊt/', 'Warm tea soothes the throat.', 'Chá morno alivia a garganta.', '🍵', 'person touching throat neck real photo', true),
      w('Lung', 'Pulmão', 'lâng', '/lʌŋ/', 'Fresh air fills our lungs.', 'O ar puro enche nossos pulmões.', '🫁', 'human lungs anatomical model on white background', true),
    ],
  },

  // ==========================================================================
  // TEMA 4: TRANSPORTE (TRANSPORT) — 4 MÓDULOS POR FREQUÊNCIA (8 PALAVRAS CADA)
  // ==========================================================================
  {
    themeId: 'transport',
    themeTitle: 'Tema 4: Transporte',
    frequencyLevel: 'Módulo 1 • Essenciais e Mais Comuns',
    title: 'Transporte • Módulo 1: Palavras Essenciais',
    subtitle: 'Tema: Transporte (1/4) • 8 veículos e vias essenciais',
    pedagogicalObjective: 'Conhecer os 8 termos mais essenciais de transporte: Car, Bus, Street, Bicycle, Train, Airplane, Taxi e Boat.',
    icon: 'car',
    theory: [
      'Tema: Transporte — Módulo 1 (Palavras essenciais e mais comuns): veículos e vias mais usados.',
      'Palavras deste módulo (8): Car ("cár" = Carro), Bus ("bâs" = Ônibus), Street ("strít" = Rua), Bicycle ("bái-si-kol" = Bicicleta), Train ("trêin" = Trem), Airplane ("ér-plêin" = Avião), Taxi ("ték-si" = Táxi) e Boat ("bôut" = Barco).'
    ],
    items: [
      w('Car', 'Carro', 'cár', '/kɑːr/', 'We travel by car on weekends.', 'Nós viajamos de carro nos fins de semana.', '🚗', 'modern passenger car automobile on white background'),
      w('Bus', 'Ônibus', 'bâs', '/bʌs/', 'Take the bus to work.', 'Pegue o ônibus para o trabalho.', '🚌', 'city passenger bus vehicle on white background'),
      w('Street', 'Rua', 'strít', '/striːt/', 'Look before crossing the street.', 'Olhe antes de atravessar a rua.', '🛣️', 'paved residential street road with houses real photo'),
      w('Bicycle', 'Bicicleta', 'bái-si-kol', '/ˈbaɪ.sɪ.kəl/', 'She rides her bicycle in the park.', 'Ela anda de bicicleta no parque.', '🚲', 'single bicycle bike on white background'),
      w('Train', 'Trem', 'trêin', '/treɪn/', 'The train arrives at eight.', 'O trem chega às oito.', '🚆', 'modern passenger train on tracks real photo', true),
      w('Airplane', 'Avião', 'ér-plêin', '/ˈer.pleɪn/', 'The airplane flies high.', 'O avião voa alto.', '✈️', 'commercial passenger airplane flying real photo', true),
      w('Taxi', 'Táxi', 'ték-si', '/ˈtæk.si/', 'Let us take a taxi.', 'Vamos pegar um táxi.', '🚕', 'yellow taxi cab car on white background'),
      w('Boat', 'Barco', 'bôut', '/boʊt/', 'A boat crosses the lake.', 'Um barco atravessa o lago.', '⛵', 'small boat on water real photo', true),
    ],
  },
  {
    themeId: 'transport',
    themeTitle: 'Tema 4: Transporte',
    frequencyLevel: 'Módulo 2 • Palavras Comuns',
    title: 'Transporte • Módulo 2: Palavras Comuns',
    subtitle: 'Tema: Transporte (2/4) • 8 palavras comuns de trânsito e viagens',
    pedagogicalObjective: 'Aprender 8 termos comuns de transporte: Truck, Motorcycle, Subway, Ship, Road, Bridge, Airport e Ticket.',
    icon: 'car',
    theory: [
      'Tema: Transporte — Módulo 2 (Palavras comuns): meios de transporte e infraestrutura de viagem.',
      'Palavras deste módulo (8): Truck ("trâk" = Caminhão), Motorcycle ("môu-tor-sái-kol" = Moto), Subway ("sâb-uêi" = Metrô), Ship ("xíp" = Navio), Road ("rôud" = Estrada), Bridge ("brídj" = Ponte), Airport ("ér-pórt" = Aeroporto) e Ticket ("tí-ket" = Passagem/Bilhete).'
    ],
    items: [
      w('Truck', 'Caminhão', 'trâk', '/trʌk/', 'The truck carries heavy boxes.', 'O caminhão transporta caixas pesadas.', '🚚', 'delivery cargo truck vehicle on white background'),
      w('Motorcycle', 'Moto', 'môu-tor-sái-kol', '/ˈmoʊ.tərˌsaɪ.kəl/', 'Wear a helmet on a motorcycle.', 'Use capacete na moto.', '🏍️', 'motorcycle motorbike on white background'),
      w('Subway', 'Metrô', 'sâb-uêi', '/ˈsʌb.weɪ/', 'The subway is fast.', 'O metrô é rápido.', '🚇', 'underground subway metro train at station real photo'),
      w('Ship', 'Navio', 'xíp', '/ʃɪp/', 'A large ship sails the ocean.', 'Um grande navio navega pelo oceano.', '🚢', 'large passenger cruise ship at sea real photo', true),
      w('Road', 'Estrada / Rodovia', 'rôud', '/roʊd/', 'Follow this road to the beach.', 'Siga esta estrada até a praia.', '🛣️', 'highway asphalt road in landscape real photo', true),
      w('Bridge', 'Ponte', 'brídj', '/brɪdʒ/', 'Drive across the bridge.', 'Dirija sobre a ponte.', '🌉', 'highway bridge over river real photo'),
      w('Airport', 'Aeroporto', 'ér-pórt', '/ˈer.pɔːrt/', 'We arrived early at the airport.', 'Chegamos cedo ao aeroporto.', '🛫', 'airport terminal with airplane real photo', true),
      w('Ticket', 'Passagem / Bilhete', 'tí-ket', '/ˈtɪk.ɪt/', 'Buy your ticket here.', 'Compre sua passagem aqui.', '🎫', 'travel boarding pass ticket on white background', true),
    ],
  },
  {
    themeId: 'transport',
    themeTitle: 'Tema 4: Transporte',
    frequencyLevel: 'Módulo 3 • Palavras Intermediárias',
    title: 'Transporte • Módulo 3: Palavras Intermediárias',
    subtitle: 'Tema: Transporte (3/4) • 8 palavras intermediárias da via urbana',
    pedagogicalObjective: 'Dominar 8 termos intermediários de transporte: Helicopter, Van, Ambulance, Seat, Helmet, Sidewalk, Crosswalk e Engine.',
    icon: 'car',
    theory: [
      'Tema: Transporte — Módulo 3 (Palavras intermediárias): segurança, veículos e elementos da via.',
      'Palavras deste módulo (8): Helicopter ("ré-li-cóp-ter" = Helicóptero), Van ("vén" = Van), Ambulance ("ém-biu-lans" = Ambulância), Seat ("sít" = Assento), Helmet ("rél-met" = Capacete), Sidewalk ("sáid-uók" = Calçada), Crosswalk ("crós-uók" = Faixa de pedestres) e Engine ("én-djin" = Motor).'
    ],
    items: [
      w('Helicopter', 'Helicóptero', 'ré-li-cóp-ter', '/ˈhel.ɪˌkɑːp.tər/', 'The helicopter flies over the city.', 'O helicóptero sobrevoa a cidade.', '🚁', 'helicopter flying in sky real photo', true),
      w('Van', 'Van', 'vén', '/væn/', 'The van carries eight people.', 'A van transporta oito pessoas.', '🚐', 'white passenger van vehicle on white background', true),
      w('Ambulance', 'Ambulância', 'ém-biu-lans', '/ˈæm.bjə.ləns/', 'Make way for the ambulance.', 'Dê passagem para a ambulância.', '🚑', 'emergency medical ambulance van on white background'),
      w('Seat', 'Assento / Banco', 'sít', '/siːt/', 'Take a seat on the train.', 'Sente-se no banco do trem.', '💺', 'passenger car or airplane seat real photo', true),
      w('Helmet', 'Capacete', 'rél-met', '/ˈhel.mət/', 'Always wear a safety helmet.', 'Use sempre um capacete de segurança.', '⛑️', 'motorcycle safety helmet on white background'),
      w('Sidewalk', 'Calçada', 'sáid-uók', '/ˈsaɪd.wɔːk/', 'Walk on the sidewalk.', 'Caminhe na calçada.', '🚶', 'residential street concrete sidewalk walkway beside house real photo'),
      w('Crosswalk', 'Faixa de pedestres', 'crós-uók', '/ˈkrɔːs.wɔːk/', 'Cross at the crosswalk.', 'Atravesse na faixa de pedestres.', '🚸', 'white painted pedestrian zebra crosswalk on city street road real photo'),
      w('Engine', 'Motor', 'én-djin', '/ˈen.dʒɪn/', 'Start the car engine.', 'Ligue o motor do carro.', '⚙️', 'car engine under open hood real photo', true),
    ],
  },
  {
    themeId: 'transport',
    themeTitle: 'Tema 4: Transporte',
    frequencyLevel: 'Módulo 4 • Menos Comuns ou Específicas',
    title: 'Transporte • Módulo 4: Menos Comuns',
    subtitle: 'Tema: Transporte (4/4) • 8 veículos e peças específicas',
    pedagogicalObjective: 'Conhecer 8 termos específicos de transporte: Scooter, Tractor, Ferry, Runway, Harbor, Anchor, Pedal e Brake.',
    icon: 'car',
    theory: [
      'Tema: Transporte — Módulo 4 (Palavras menos comuns ou específicas): embarcações, pistas e componentes mecânicos.',
      'Palavras deste módulo (8): Scooter ("scú-ter" = Patinete/Scooter), Tractor ("trék-tor" = Trator), Ferry ("fé-ri" = Balsa), Runway ("rân-uêi" = Pista de pouso), Harbor ("rár-bor" = Porto), Anchor ("én-cor" = Âncora), Pedal ("pé-dal" = Pedal) e Brake ("brêik" = Freio).'
    ],
    items: [
      w('Scooter', 'Patinete / Scooter', 'scú-ter', '/ˈskuː.tər/', 'He rides an electric scooter.', 'Ele anda de patinete elétrico.', '🛴', 'electric kick scooter on white background', true),
      w('Tractor', 'Trator', 'trék-tor', '/ˈtræk.tər/', 'The farmer drives a tractor.', 'O fazendeiro dirige um trator.', '🚜', 'farm tractor in field real photo', true),
      w('Ferry', 'Balsa', 'fé-ri', '/ˈfer.i/', 'We crossed the bay on a ferry.', 'Atravessamos a baía em uma balsa.', '⛴️', 'passenger ferry boat on water real photo', true),
      w('Runway', 'Pista de pouso', 'rân-uêi', '/ˈrʌn.weɪ/', 'The plane is on the runway.', 'O avião está na pista de pouso.', '🛫', 'airport runway with airplane taking off real photo', true),
      w('Harbor', 'Porto', 'rár-bor', '/ˈhɑːr.bər/', 'Boats are in the harbor.', 'Os barcos estão no porto.', '⚓', 'harbor port with boats and ships real photo', true),
      w('Anchor', 'Âncora', 'én-cor', '/ˈæŋ.kər/', 'The ship dropped its anchor.', 'O navio lançou a âncora.', '⚓', 'metal ship anchor on white background', true),
      w('Pedal', 'Pedal', 'pé-dal', '/ˈped.əl/', 'Push the bicycle pedal.', 'Empurre o pedal da bicicleta.', '🚲', 'bicycle foot pedal closeup real photo', true),
      w('Brake', 'Freio', 'brêik', '/breɪk/', 'Step on the brake to stop.', 'Pise no freio para parar.', '🛑', 'car brake pedal and disc brake real photo', true),
    ],
  },

  // ==========================================================================
  // TEMA 5: ROUPAS (CLOTHES) — 4 MÓDULOS POR FREQUÊNCIA (8 PALAVRAS CADA)
  // ==========================================================================
  {
    themeId: 'clothes',
    themeTitle: 'Tema 5: Roupas',
    frequencyLevel: 'Módulo 1 • Essenciais e Mais Comuns',
    title: 'Roupas • Módulo 1: Palavras Essenciais',
    subtitle: 'Tema: Roupas (1/4) • 8 peças de vestuário essenciais',
    pedagogicalObjective: 'Dominar as 8 peças de roupa mais essenciais: Shirt, Pants, Shoes, Dress, Shorts, Skirt, Jacket e Socks.',
    icon: 'shirt',
    theory: [
      'Tema: Roupas — Módulo 1 (Palavras essenciais e mais comuns): as peças básicas do vestuário diário.',
      'Palavras deste módulo (8): Shirt ("xârt" = Camisa), Pants ("pénts" = Calça), Shoes ("xúz" = Sapatos), Dress ("drés" = Vestido), Shorts ("xórts" = Shorts/Bermuda), Skirt ("skârt" = Saia), Jacket ("djé-ket" = Jaqueta) e Socks ("sóks" = Meias).'
    ],
    items: [
      w('Shirt', 'Camisa', 'xârt', '/ʃɜːrt/', 'He wears a clean shirt.', 'Ele veste uma camisa limpa.', '👔', 'long sleeve button dress shirt on white background'),
      w('Pants', 'Calça', 'pénts', '/pænts/', 'These pants are comfortable.', 'Esta calça é confortável.', '👖', 'pair of trousers pants garment on white background'),
      w('Shoes', 'Sapatos', 'xúz', '/ʃuːz/', 'Take off your shoes at the door.', 'Tire os sapatos na porta.', '👞', 'pair of leather dress shoes on white background'),
      w('Dress', 'Vestido', 'drés', '/dres/', 'She bought a red dress.', 'Ela comprou um vestido vermelho.', '👗', 'women summer dress garment on white background'),
      w('Shorts', 'Shorts / Bermuda', 'xórts', '/ʃɔːrts/', 'I wear shorts on hot days.', 'Eu uso bermuda em dias quentes.', '🩳', 'casual summer shorts pants on white background'),
      w('Skirt', 'Saia', 'skârt', '/skɜːrt/', 'Her blue skirt is pretty.', 'A saia azul dela é bonita.', '👗', 'pleated fabric skirt garment on white background'),
      w('Jacket', 'Jaqueta', 'djé-ket', '/ˈdʒæk.ɪt/', 'Put on a jacket before going out.', 'Vista uma jaqueta antes de sair.', '🧥', 'zipper winter jacket coat on white background'),
      w('Socks', 'Meias', 'sóks', '/sɑːks/', 'Put on clean socks.', 'Coloque meias limpas.', '🧦', 'pair of cotton socks on white background'),
    ],
  },
  {
    themeId: 'clothes',
    themeTitle: 'Tema 5: Roupas',
    frequencyLevel: 'Módulo 2 • Palavras Comuns',
    title: 'Roupas • Módulo 2: Palavras Comuns',
    subtitle: 'Tema: Roupas (2/4) • 8 roupas e calçados comuns',
    pedagogicalObjective: 'Reconhecer 8 peças comuns do vestuário: Coat, Hat, Jeans, Bag, T-shirt, Sweater, Boots e Sneakers.',
    icon: 'shirt',
    theory: [
      'Tema: Roupas — Módulo 2 (Palavras comuns): agasalhos, calçados e peças casuais.',
      'Palavras deste módulo (8): Coat ("côut" = Casaco), Hat ("rét" = Chapéu), Jeans ("djínz" = Calça jeans), Bag ("bég" = Bolsa), T-shirt ("tí-xârt" = Camiseta), Sweater ("sué-ter" = Suéter), Boots ("búts" = Botas) e Sneakers ("sní-kers" = Tênis).'
    ],
    items: [
      w('Coat', 'Casaco', 'côut', '/koʊt/', 'You need a warm coat in winter.', 'Você precisa de um casaco no inverno.', '🧥', 'warm winter coat outerwear on white background', true),
      w('Hat', 'Chapéu', 'rét', '/hæt/', 'Wear a hat in the sun.', 'Use um chapéu no sol.', '👒', 'sun hat headwear on white background', true),
      w('Jeans', 'Calça jeans', 'djínz', '/dʒiːnz/', 'Blue jeans go with everything.', 'Calça jeans combina com tudo.', '👖', 'blue denim jeans pants on white background', true),
      w('Bag', 'Bolsa', 'bég', '/bæɡ/', 'She carries her bag.', 'Ela carrega a bolsa dela.', '👜', 'leather shoulder bag handbag on white background', true),
      w('T-shirt', 'Camiseta', 'tí-xârt', '/ˈtiː.ʃɜːrt/', 'I wear a cotton T-shirt.', 'Eu uso uma camiseta de algodão.', '👕', 'cotton crew neck t-shirt on white background'),
      w('Sweater', 'Suéter / Blusa de lã', 'sué-ter', '/ˈswet.ər/', 'This wool sweater is warm.', 'Este suéter de lã é quentinho.', '🧶', 'knitted wool sweater pullover on white background'),
      w('Boots', 'Botas', 'búts', '/buːts/', 'Wear boots when it rains.', 'Use botas quando chover.', '🥾', 'pair of brown leather boots on white background', true),
      w('Sneakers', 'Tênis', 'sní-kers', '/ˈsniː.kərz/', 'Put on your sneakers to walk.', 'Calce seus tênis para caminhar.', '👟', 'pair of running sneakers sport shoes on white background'),
    ],
  },
  {
    themeId: 'clothes',
    themeTitle: 'Tema 5: Roupas',
    frequencyLevel: 'Módulo 3 • Palavras Intermediárias',
    title: 'Roupas • Módulo 3: Palavras Intermediárias',
    subtitle: 'Tema: Roupas (3/4) • 8 acessórios pessoais intermediários',
    pedagogicalObjective: 'Aprender 8 acessórios intermediários: Glasses, Watch, Belt, Cap, Tie, Scarf, Gloves e Umbrella.',
    icon: 'shirt',
    theory: [
      'Tema: Roupas — Módulo 3 (Palavras intermediárias): acessórios de uso pessoal e proteção.',
      'Palavras deste módulo (8): Glasses ("glé-ses" = Óculos), Watch ("uótch" = Relógio de pulso), Belt ("bélt" = Cinto), Cap ("kép" = Boné), Tie ("tái" = Gravata), Scarf ("scárf" = Cachecol), Gloves ("glâvz" = Luvas) e Umbrella ("âm-bré-la" = Guarda-chuva).'
    ],
    items: [
      w('Glasses', 'Óculos', 'glé-ses', '/ˈɡlæs.ɪz/', 'I need my glasses to read.', 'Preciso dos meus óculos para ler.', '👓', 'reading eyeglasses frames on white background'),
      w('Watch', 'Relógio de pulso', 'uótch', '/wɑːtʃ/', 'Check the time on your watch.', 'Veja a hora no seu relógio de pulso.', '⌚', 'wristwatch on leather strap on white background'),
      w('Belt', 'Cinto', 'bélt', '/belt/', 'This leather belt fits well.', 'Este cinto de couro serve bem.', '👖', 'brown leather belt with metal buckle on white background'),
      w('Cap', 'Boné', 'kép', '/kæp/', 'He wears a cap outdoors.', 'Ele usa um boné ao ar livre.', '🧢', 'baseball cap hat on white background'),
      w('Tie', 'Gravata', 'tái', '/taɪ/', 'He wears a tie to work.', 'Ele usa gravata no trabalho.', '👔', 'silk necktie tie on white background'),
      w('Scarf', 'Cachecol', 'scárf', '/skɑːrf/', 'Wrap a scarf around your neck.', 'Enrole um cachecol no pescoço.', '🧣', 'knitted winter wool scarf on white background', true),
      w('Gloves', 'Luvas', 'glâvz', '/ɡlʌvz/', 'Gloves keep your hands warm.', 'As luvas mantêm as mãos quentes.', '🧤', 'pair of winter hand gloves on white background', true),
      w('Umbrella', 'Guarda-chuva', 'âm-bré-la', '/ʌmˈbrel.ə/', 'Take an umbrella in the rain.', 'Leve um guarda-chuva na chuva.', '☂️', 'open colorful rain umbrella on white background'),
    ],
  },
  {
    themeId: 'clothes',
    themeTitle: 'Tema 5: Roupas',
    frequencyLevel: 'Módulo 4 • Menos Comuns ou Específicas',
    title: 'Roupas • Módulo 4: Menos Comuns',
    subtitle: 'Tema: Roupas (4/4) • 8 peças específicas e detalhes das roupas',
    pedagogicalObjective: 'Conhecer 8 termos específicos de vestuário: Apron, Vest, Raincoat, Slippers, Zipper, Sleeve, Collar e Hanger.',
    icon: 'shirt',
    theory: [
      'Tema: Roupas — Módulo 4 (Palavras menos comuns ou específicas): partes das roupas e peças específicas.',
      'Palavras deste módulo (8): Apron ("êi-pron" = Avental), Vest ("vést" = Colete), Raincoat ("rêin-côut" = Capa de chuva), Slippers ("slí-pers" = Pantufas), Zipper ("zí-per" = Zíper), Sleeve ("slív" = Manga), Collar ("có-lar" = Gola) e Hanger ("rén-guer" = Cabide).'
    ],
    items: [
      w('Apron', 'Avental', 'êi-pron', '/ˈeɪ.prən/', 'Wear an apron while cooking.', 'Use um avental ao cozinhar.', '🎽', 'kitchen cooking apron garment on white background', true),
      w('Vest', 'Colete', 'vést', '/vest/', 'He wore a vest over his shirt.', 'Ele usou um colete sobre a camisa.', '🦺', 'sleeveless vest waistcoat garment on white background', true),
      w('Raincoat', 'Capa de chuva', 'rêin-côut', '/ˈreɪn.koʊt/', 'A raincoat keeps you dry.', 'A capa de chuva mantém você seco.', '🧥', 'yellow waterproof raincoat jacket on white background', true),
      w('Slippers', 'Pantufas', 'slí-pers', '/ˈslɪp.ərz/', 'Wear soft slippers at home.', 'Use pantufas macias em casa.', '🥿', 'pair of cozy house slippers on white background'),
      w('Zipper', 'Zíper', 'zí-per', '/ˈzɪp.ər/', 'Close the jacket zipper.', 'Feche o zíper da jaqueta.', '🧥', 'metal zipper on jacket closeup real photo', true),
      w('Sleeve', 'Manga', 'slív', '/sliːv/', 'Roll up your shirt sleeves.', 'Dobre as mangas da camisa.', '👕', 'long shirt sleeve cuff closeup real photo', true),
      w('Collar', 'Gola / Colarinho', 'có-lar', '/ˈkɑː.lər/', 'Straighten your shirt collar.', 'Arrume a gola da camisa.', '👔', 'folded shirt collar closeup real photo', true),
      w('Hanger', 'Cabide', 'rén-guer', '/ˈhæŋ.ər/', 'Put the shirt on a hanger.', 'Coloque a camisa em um cabide.', '🧥', 'wooden clothes hanger on white background'),
    ],
  },

  // ==========================================================================
  // TEMA 6: TRABALHO & ESTUDO (WORK) — 4 MÓDULOS POR FREQUÊNCIA (8 PALAVRAS CADA)
  // ==========================================================================
  {
    themeId: 'work',
    themeTitle: 'Tema 6: Trabalho',
    frequencyLevel: 'Módulo 1 • Essenciais e Mais Comuns',
    title: 'Trabalho • Módulo 1: Palavras Essenciais',
    subtitle: 'Tema: Trabalho (1/4) • 8 palavras essenciais de trabalho e estudo',
    pedagogicalObjective: 'Dominar 8 termos essenciais de trabalho e rotina profissional: Office, School, Teacher, Doctor, Computer, Book, Pen e Phone.',
    icon: 'book',
    theory: [
      'Tema: Trabalho — Módulo 1 (Palavras essenciais e mais comuns): profissões, locais e ferramentas essenciais.',
      'Palavras deste módulo (8): Office ("ó-fis" = Escritório), School ("scúl" = Escola), Teacher ("tí-tcher" = Professor), Doctor ("dók-tor" = Médico), Computer ("com-piú-ter" = Computador), Book ("búk" = Livro), Pen ("pén" = Caneta) e Phone ("fôun" = Telefone/Celular).'
    ],
    items: [
      w('Office', 'Escritório', 'ó-fis', '/ˈɑː.fɪs/', 'She works in an office.', 'Ela trabalha em um escritório.', '🏢', 'modern workplace office desk with computer real photo', true),
      w('School', 'Escola', 'scúl', '/skuːl/', 'The school opens at seven.', 'A escola abre às sete.', '🏫', 'school building exterior with entrance real photo'),
      w('Teacher', 'Professor(a)', 'tí-tcher', '/ˈtiː.tʃər/', 'The teacher explains the lesson.', 'A professora explica a lição.', '👩‍🏫', 'friendly school teacher holding book on white background'),
      w('Doctor', 'Médico(a)', 'dók-tor', '/ˈdɑːk.tər/', 'The doctor works at the hospital.', 'O médico trabalha no hospital.', '🩺', 'friendly medical doctor with stethoscope on white background', true),
      w('Computer', 'Computador', 'com-piú-ter', '/kəmˈpjuː.tər/', 'Use the computer for work.', 'Use o computador para trabalhar.', '💻', 'desktop computer monitor and keyboard on white background', true),
      w('Book', 'Livro', 'búk', '/bʊk/', 'Read this book carefully.', 'Leia este livro com atenção.', '📘', 'single hardcover book on white background'),
      w('Pen', 'Caneta', 'pén', '/pen/', 'Sign the document with a pen.', 'Assine o documento com uma caneta.', '🖊️', 'single blue ballpoint pen on white background'),
      w('Phone', 'Telefone / Celular', 'fôun', '/foʊn/', 'Answer the office phone.', 'Atenda o telefone.', '📱', 'modern smartphone mobile phone on white background', true),
    ],
  },
  {
    themeId: 'work',
    themeTitle: 'Tema 6: Trabalho',
    frequencyLevel: 'Módulo 2 • Palavras Comuns',
    title: 'Trabalho • Módulo 2: Palavras Comuns',
    subtitle: 'Tema: Trabalho (2/4) • 8 objetos e funções comuns no trabalho',
    pedagogicalObjective: 'Aprender 8 termos comuns do ambiente profissional: Desk, Paper, Clock, Notebook, Pencil, Nurse, Chef e Police.',
    icon: 'book',
    theory: [
      'Tema: Trabalho — Módulo 2 (Palavras comuns): materiais e profissões frequentes.',
      'Palavras deste módulo (8): Desk ("désk" = Mesa de trabalho), Paper ("pêi-per" = Papel), Clock ("clók" = Relógio de parede), Notebook ("nôut-búk" = Caderno), Pencil ("pên-sol" = Lápis), Nurse ("nârs" = Enfermeira), Chef ("xéf" = Cozinheiro/Chef) e Police ("po-lís" = Polícia).'
    ],
    items: [
      w('Desk', 'Mesa de trabalho / Escrivaninha', 'désk', '/desk/', 'Put the laptop on the desk.', 'Coloque o notebook na escrivaninha.', '🪑', 'wooden office work desk table on white background', true),
      w('Paper', 'Papel', 'pêi-per', '/ˈpeɪ.pər/', 'Write on a sheet of paper.', 'Escreva em uma folha de papel.', '📄', 'clean white paper sheets on white background'),
      w('Clock', 'Relógio de parede', 'clók', '/klɑːk/', 'Look at the wall clock.', 'Olhe para o relógio de parede.', '🕒', 'round wall clock on white background'),
      w('Notebook', 'Caderno', 'nôut-búk', '/ˈnoʊt.bʊk/', 'Take notes in your notebook.', 'Anote no seu caderno.', '📓', 'spiral paper notebook on white background'),
      w('Pencil', 'Lápis', 'pên-sol', '/ˈpen.səl/', 'Draw with a wooden pencil.', 'Desenhe com um lápis.', '✏️', 'single yellow wooden pencil with eraser on white background'),
      w('Nurse', 'Enfermeiro(a)', 'nârs', '/nɜːrs/', 'The nurse helps the patients.', 'A enfermeira ajuda os pacientes.', '🧑‍⚕️', 'hospital nurse in medical scrubs on white background', true),
      w('Chef', 'Cozinheiro / Chef', 'xéf', '/ʃef/', 'The chef prepares the meal.', 'O chef prepara a refeição.', '👨‍🍳', 'restaurant chef in white uniform and hat on white background', true),
      w('Police', 'Policial / Polícia', 'po-lís', '/pəˈliːs/', 'The police officer helps the city.', 'O policial ajuda a cidade.', '👮', 'police officer in uniform on white background', true),
    ],
  },
  {
    themeId: 'work',
    themeTitle: 'Tema 6: Trabalho',
    frequencyLevel: 'Módulo 3 • Palavras Intermediárias',
    title: 'Trabalho • Módulo 3: Palavras Intermediárias',
    subtitle: 'Tema: Trabalho (3/4) • 8 equipamentos e ferramentas intermediárias',
    pedagogicalObjective: 'Dominar 8 ferramentas intermediárias de trabalho: Keyboard, Screen, Printer, Scissors, Ruler, Eraser, Envelope e Calculator.',
    icon: 'book',
    theory: [
      'Tema: Trabalho — Módulo 3 (Palavras intermediárias): periféricos e utensílios de escritório.',
      'Palavras deste módulo (8): Keyboard ("kí-bórd" = Teclado), Screen ("scrín" = Tela/Monitor), Printer ("prín-ter" = Impressora), Scissors ("sí-zors" = Tesoura), Ruler ("rú-ler" = Régua), Eraser ("i-rêi-ser" = Borracha), Envelope ("ên-ve-lôup" = Envelope) e Calculator ("kél-kiu-lêi-tor" = Calculadora).'
    ],
    items: [
      w('Keyboard', 'Teclado', 'kí-bórd', '/ˈkiː.bɔːrd/', 'Type on the computer keyboard.', 'Digite no teclado do computador.', '⌨️', 'computer keyboard on white background', true),
      w('Screen', 'Tela / Monitor', 'scrín', '/skriːn/', 'Look at the computer screen.', 'Olhe para a tela do computador.', '🖥️', 'computer monitor display screen on white background', true),
      w('Printer', 'Impressora', 'prín-ter', '/ˈprɪn.tər/', 'Print the page on the printer.', 'Imprima a página na impressora.', '🖨️', 'office paper printer machine on white background', true),
      w('Scissors', 'Tesoura', 'sí-zors', '/ˈsɪz.ərz/', 'Cut the paper with scissors.', 'Corte o papel com a tesoura.', '✂️', 'single pair of paper scissors on white background'),
      w('Ruler', 'Régua', 'rú-ler', '/ˈruː.lər/', 'Measure the line with a ruler.', 'Meça a linha com uma régua.', '📏', 'plastic centimeter ruler on white background'),
      w('Eraser', 'Borracha', 'i-rêi-ser', '/ɪˈreɪ.sər/', 'Use an eraser to fix it.', 'Use uma borracha para corrigir.', '🧽', 'single white rubber pencil eraser on white background'),
      w('Envelope', 'Envelope', 'ên-ve-lôup', '/ˈen.və.loʊp/', 'Put the letter in the envelope.', 'Coloque a carta no envelope.', '✉️', 'white paper mailing envelope on white background'),
      w('Calculator', 'Calculadora', 'kél-kiu-lêi-tor', '/ˈkæl.kjə.leɪ.tər/', 'Check the numbers on the calculator.', 'Confira os números na calculadora.', '🧮', 'electronic pocket calculator with buttons on white background'),
    ],
  },
  {
    themeId: 'work',
    themeTitle: 'Tema 6: Trabalho',
    frequencyLevel: 'Módulo 4 • Menos Comuns ou Específicas',
    title: 'Trabalho • Módulo 4: Menos Comuns',
    subtitle: 'Tema: Trabalho (4/4) • 8 ferramentas e instrumentos específicos',
    pedagogicalObjective: 'Conhecer 8 instrumentos específicos de trabalho e ciência: Folder, Stapler, Calendar, Microscope, Globe, Paintbrush, Hammer e Wrench.',
    icon: 'book',
    theory: [
      'Tema: Trabalho — Módulo 4 (Palavras menos comuns ou específicas): ferramentas técnicas e materiais específicos.',
      'Palavras deste módulo (8): Folder ("fôul-der" = Pasta de arquivo), Stapler ("stêi-pler" = Grampeador), Calendar ("ké-len-dar" = Calendário), Microscope ("mái-cro-scôup" = Microscópio), Globe ("glôub" = Globo terrestre), Paintbrush ("pêint-brâx" = Pincel), Hammer ("ré-mer" = Martelo) e Wrench ("rêntch" = Chave inglesa).'
    ],
    items: [
      w('Folder', 'Pasta de documentos', 'fôul-der', '/ˈfoʊl.dər/', 'Keep the files inside the folder.', 'Guarde os documentos na pasta.', '📁', 'office document file folder on white background', true),
      w('Stapler', 'Grampeador', 'stêi-pler', '/ˈsteɪ.plər/', 'Use the stapler on the papers.', 'Use o grampeador nos papéis.', '📎', 'office desk stapler on white background', true),
      w('Calendar', 'Calendário', 'ké-len-dar', '/ˈkæl.ən.dər/', 'Check the date on the calendar.', 'Veja a data no calendário.', '📅', 'desk paper calendar on white background', true),
      w('Microscope', 'Microscópio', 'mái-cro-scôup', '/ˈmaɪ.krə.skoʊp/', 'Look through the microscope.', 'Olhe pelo microscópio.', '🔬', 'laboratory optical microscope on white background'),
      w('Globe', 'Globo terrestre', 'glôub', '/ɡloʊb/', 'Find the country on the globe.', 'Encontre o país no globo terrestre.', '🌍', 'world earth globe on stand on white background'),
      w('Paintbrush', 'Pincel', 'pêint-brâx', '/ˈpeɪnt.brʌʃ/', 'Paint with a clean paintbrush.', 'Pinte com um pincel limpo.', '🖌️', 'artist paintbrush with wooden handle on white background'),
      w('Hammer', 'Martelo', 'ré-mer', '/ˈhæm.ər/', 'Hit the nail with a hammer.', 'Bata o prego com o martelo.', '🔨', 'steel claw hammer tool on white background', true),
      w('Wrench', 'Chave inglesa', 'rêntch', '/rentʃ/', 'Tighten the bolt with a wrench.', 'Aperte o parafuso com a chave inglesa.', '🔧', 'metal adjustable wrench tool on white background', true),
    ],
  },
];

// ============================================================================
// MÓDULOS EXCLUSIVOS DE PRONOMES (1 A CADA 3 DE VOCABULÁRIO = 8 MÓDULOS)
// Cada módulo trabalha 1 família de pronomes com CARDS VISUAIS DE EXEMPLO!
// Ex.: Pronomes Pessoais -> foto de um homem/garoto e pede para identificar qual pronome usar ("He"),
// foto de uma mulher/garota ("She"), cachorro/objeto ("It"), família ("We"), grupo ("They"), etc.
// ============================================================================

function photoUrl(query) {
  return `https://tse1.mm.bing.net/th?q=${encodeURIComponent(query)}&w=600&h=600&c=7&rs=1&p=0`;
}

function pCard(
  answer,
  options,
  prompt,
  visualCaption,
  translationPt,
  simplePronunciation,
  phonetic,
  exampleEn,
  examplePt,
  emoji,
  imageQuery
) {
  return {
    answer,
    options,
    prompt,
    visualCaption,
    translationPt,
    simplePronunciation,
    phonetic,
    exampleEn,
    examplePt,
    emoji,
    visualImageUrl: photoUrl(imageQuery),
  };
}

const PRONOUN_MODULE_1 = {
  pronounThemeKey: 'pessoais',
  teacherAudioPt: '/audio/teacher/pronoun_1.wav',
  conceptTitle: '1º • Pronomes Pessoais (I, You, He, She, It, We, They)',
  conceptHeader:
    'Os Pronomes Pessoais indicam quem realiza a ação na frase, substituindo o nome. No singular usamos: "I" (Eu), "You" (Você), "He" (Ele — homem/garoto), "She" (Ela — mulher/garota) e "It" (1 animal, objeto ou lugar). No plural: "We" (Nós), "You" (Vocês) e "They" (Eles/Elas).',
  title: 'Lição de Pronomes I • Pronomes Pessoais',
  subtitle: 'Módulo de Pronomes 1/8 • Cards Visuais: I, You, He, She, It, We, They',
  pedagogicalObjective:
    'Identificar visualmente o Pronome Pessoal correto em inglês (I, You, He, She, It, We, They) a partir de cards ilustrados com pessoas, objetos e grupos.',
  icon: 'star',
  type: 'chest',
  theory: [
    'Lição Exclusiva de Pronomes (intercalada a cada 3 módulos de vocabulário).',
    'Pronomes Pessoais (Subject Pronouns): observe cada card de exemplo (um homem/garoto, uma mulher/garota, um objeto/animal, um grupo) e identifique qual pronome pessoal devemos usar em inglês.',
    'A explicação da professora toca uma única vez no início do tema — e você pode clicar em "Ouvir Professora" sempre que quiser revisar.'
  ],
  cards: [
    pCard(
      'He',
      ['He', 'She', 'It', 'We'],
      'Olhe a imagem abaixo. Qual pronome pessoal usamos para um homem ou garoto?',
      'Homem / Garoto (Ele)',
      'Ele (para homem ou garoto)',
      'rí',
      '/hiː/',
      'He is a happy boy.',
      'Ele é um garoto feliz.',
      '👦',
      'smiling young man boy portrait closeup real photo'
    ),
    pCard(
      'She',
      ['She', 'He', 'They', 'I'],
      'Olhe a imagem abaixo. Qual pronome pessoal usamos para uma mulher ou garota?',
      'Mulher / Garota (Ela)',
      'Ela (para mulher ou garota)',
      'xí',
      '/ʃiː/',
      'She is a kind woman.',
      'Ela é uma mulher gentil.',
      '👩',
      'smiling woman girl portrait closeup real photo'
    ),
    pCard(
      'I',
      ['I', 'You', 'He', 'We'],
      'Qual pronome pessoal você usa para falar de si mesmo (apontando para si)?',
      'Falando de mim mesmo (Eu)',
      'Eu (1ª pessoa do singular)',
      'ái',
      '/aɪ/',
      'I am at home.',
      'Eu estou em casa.',
      '🙋',
      'person pointing to themselves smiling portrait real photo'
    ),
    pCard(
      'You',
      ['You', 'I', 'She', 'They'],
      'Quando você conversa diretamente com outra pessoa, qual pronome usa para ela?',
      'Falando diretamente com Você',
      'Você / Vocês',
      'iú',
      '/juː/',
      'You are my friend.',
      'Você é meu amigo.',
      '👉',
      'friendly person pointing at viewer talking smiling real photo'
    ),
    pCard(
      'It',
      ['It', 'He', 'She', 'They'],
      'Qual pronome pessoal usamos para 1 animal ou 1 objeto no singular?',
      '1 Animal (cachorro) — singular neutro',
      'Ele / Ela (para 1 animal, objeto ou lugar)',
      'ít',
      '/ɪt/',
      'It is a friendly dog.',
      'Ele (o cachorro) é um cachorro amigável.',
      '🐶',
      'cute golden retriever dog sitting looking at camera real photo'
    ),
    pCard(
      'We',
      ['We', 'They', 'You', 'I'],
      'Quando você faz parte do grupo (eu + minha família ou amigos), qual pronome usamos?',
      'Eu + outras pessoas juntas (Nós)',
      'Nós (1ª pessoa do plural)',
      'uí',
      '/wiː/',
      'We live in this house.',
      'Nós moramos nesta casa.',
      '👨‍👩‍👧',
      'happy family parents and child hugging smiling together real photo'
    ),
    pCard(
      'They',
      ['They', 'We', 'He', 'It'],
      'Olhe este grupo de pessoas caminhando. Qual pronome usamos para falar deles/delas?',
      'Grupo de pessoas (Eles / Elas)',
      'Eles / Elas (plural para pessoas, animais ou coisas)',
      'dêi',
      '/ðeɪ/',
      'They are walking to school.',
      'Eles estão caminhando para a escola.',
      '👥',
      'group of friends walking together outdoors smiling real photo'
    ),
    pCard(
      'It',
      ['It', 'They', 'He', 'We'],
      'Olhe este objeto (uma casa). Qual pronome pessoal usamos para 1 objeto ou lugar?',
      '1 Objeto / Lugar (A casa)',
      'Ele / Ela (neutro para 1 objeto ou lugar)',
      'ít',
      '/ɪt/',
      'It is a beautiful house.',
      'Ela (a casa) é uma casa bonita.',
      '🏠',
      'modern family house exterior sunny day real photo'
    ),
  ],
};

const PRONOUN_MODULE_2 = {
  pronounThemeKey: 'tratamento',
  teacherAudioPt: '/audio/teacher/pronoun_2.wav',
  conceptTitle: '2º • Pronomes de Tratamento (Mr., Mrs., Miss, Ms., Sir, Ma\'am, Dr., Prof.)',
  conceptHeader:
    'Os Pronomes de Tratamento demonstram respeito e cortesia. Antes do nome usamos: "Mr." (Senhor), "Mrs." (Senhora casada), "Miss" (Senhorita / professora) e "Ms." (formal para qualquer mulher). Sem dizer o nome, usamos "Sir" (Senhor) e "Ma\'am" (Senhora). Para títulos profissionais: "Dr." e "Prof.".',
  title: 'Lição de Pronomes II • Pronomes de Tratamento',
  subtitle: 'Módulo de Pronomes 2/8 • Cards Visuais: Mr., Mrs., Miss, Ms., Sir, Ma\'am, Dr., Prof.',
  pedagogicalObjective:
    'Identificar visualmente o Pronome de Tratamento adequado em situações sociais e profissionais.',
  icon: 'star',
  type: 'chest',
  theory: [
    '2ª Lição Exclusiva de Pronomes (após 6 módulos de vocabulário).',
    'Pronomes de Tratamento: observe cada card de exemplo e selecione a forma respeitosa correta em inglês (Mr., Mrs., Miss, Ms., Sir, Ma\'am, Dr., Prof.).'
  ],
  cards: [
    pCard(
      'Mr.',
      ['Mr.', 'Mrs.', 'Miss', 'Ms.'],
      'Para cumprimentar um homem antes do sobrenome ("___ Silva"), qual pronome usamos?',
      'Homem adulto — antes do sobrenome',
      'Senhor (antes do nome/sobrenome masculino)',
      'mís-ter',
      '/ˈmɪs.tər/',
      'Good morning, Mr. Silva.',
      'Bom dia, Senhor Silva.',
      '👨',
      'polite adult gentleman man in business suit smiling portrait real photo'
    ),
    pCard(
      'Mrs.',
      ['Mrs.', 'Mr.', 'Sir', 'Dr.'],
      'Qual pronome de tratamento usamos antes do sobrenome de uma mulher casada ("___ Costa")?',
      'Senhora casada — antes do sobrenome',
      'Senhora (mulher casada)',
      'mí-siz',
      '/ˈmɪs.ɪz/',
      'Hello, Mrs. Costa.',
      'Olá, Senhora Costa.',
      '👩',
      'kind married mature woman smiling warm portrait real photo'
    ),
    pCard(
      'Miss',
      ['Miss', 'Mr.', 'Sir', 'Dr.'],
      'Para uma mulher solteira ou jovem professora na sala ("___ Ana"), qual pronome usamos?',
      'Jovem mulher / Professora na escola',
      'Senhorita (solteira ou tratamento escolar)',
      'mís',
      '/mɪs/',
      'Thank you, Miss Ana.',
      'Obrigado, Senhorita Ana.',
      '👩‍🏫',
      'young female school teacher smiling in classroom real photo'
    ),
    pCard(
      'Ms.',
      ['Ms.', 'Mr.', 'Sir', 'Prof.'],
      'No trabalho, qual pronome formal serve para qualquer mulher sem indicar estado civil?',
      'Profissional no escritório (Sra. / Srta.)',
      'Senhora / Senhorita (neutro profissional)',
      'míz',
      '/mɪz/',
      'Please email Ms. Oliveira.',
      'Por favor, envie um e-mail para a Sra. Oliveira.',
      '👩‍💼',
      'confident businesswoman smiling in office portrait real photo'
    ),
    pCard(
      'Sir',
      ['Sir', 'Ma\'am', 'Mrs.', 'Miss'],
      'Ao falar com respeito diretamente com um senhor SEM dizer o nome dele, qual palavra usamos?',
      'Tratamento direto para um homem (sem nome)',
      'Senhor (tratamento direto sem nome)',
      'sâr',
      '/sɜːr/',
      'Excuse me, Sir.',
      'Com licença, Senhor.',
      '🎩',
      'hotel receptionist politely greeting a gentleman man real photo'
    ),
    pCard(
      'Ma\'am',
      ['Ma\'am', 'Sir', 'Mr.', 'Dr.'],
      'Ao falar com respeito diretamente com uma senhora SEM dizer o nome dela, qual palavra usamos?',
      'Tratamento direto para uma mulher (sem nome)',
      'Senhora (tratamento direto sem nome)',
      'mém',
      '/mæm/',
      'Thank you, Ma\'am.',
      'Obrigado, Senhora.',
      '🌸',
      'polite customer service greeting smiling lady woman real photo'
    ),
    pCard(
      'Dr.',
      ['Dr.', 'Prof.', 'Mr.', 'Sir'],
      'Olhe a imagem. Qual título de tratamento usamos antes do nome de um médico ou dentista?',
      'Médico(a) / Doutor(a)',
      'Doutor / Doutora (médico ou título de doutorado)',
      'dók-tor',
      '/ˈdɑːk.tər/',
      'Dr. Santos is ready to see you.',
      'O Dr. Santos está pronto para atendê-lo.',
      '🩺',
      'friendly medical doctor wearing white coat and stethoscope portrait real photo'
    ),
    pCard(
      'Prof.',
      ['Prof.', 'Dr.', 'Sir', 'Miss'],
      'Olhe a imagem. Qual título acadêmico usamos antes do nome de um professor universitário?',
      'Professor(a) universitário / Mestre',
      'Professor / Professora (título acadêmico)',
      'pro-fé-sor',
      '/prəˈfes.ər/',
      'Prof. Lima teaches English.',
      'O Prof. Lima ensina inglês.',
      '🎓',
      'university professor lecturing in auditorium classroom real photo'
    ),
  ],
};

const PRONOUN_MODULE_3 = {
  pronounThemeKey: 'possessivos',
  teacherAudioPt: '/audio/teacher/pronoun_3.wav',
  conceptTitle: '3º • Pronomes Possessivos (My, Your, His, Her, Our, Their, Mine, Yours)',
  conceptHeader:
    'Os Pronomes Possessivos indicam a quem pertence algo. Antes do objeto usamos: "My" (Meu), "Your" (Seu), "His" (Dele), "Her" (Dela), "Our" (Nosso) e "Their" (Deles). No final da frase, sem repetir o objeto, usamos "Mine" (meu) e "Yours" (seu).',
  title: 'Lição de Pronomes III • Pronomes Possessivos',
  subtitle: 'Módulo de Pronomes 3/8 • Cards Visuais: My, Your, His, Her, Our, Their, Mine, Yours',
  pedagogicalObjective:
    'Identificar visualmente o Pronome Possessivo correto para indicar posse antes do substantivo e no final da frase.',
  icon: 'star',
  type: 'chest',
  theory: [
    '3ª Lição Exclusiva de Pronomes (após 9 módulos de vocabulário).',
    'Pronomes Possessivos: observe o dono indicado em cada card visual e escolha o pronome possessivo certo em inglês.'
  ],
  cards: [
    pCard(
      'My',
      ['My', 'Your', 'His', 'Our'],
      'Você está segurando a SUA própria chave. Como dizer "Minha chave" (___ key)?',
      'A chave é MINHA (___ key)',
      'Meu / Minha (antes do substantivo)',
      'mái',
      '/maɪ/',
      'This is my key.',
      'Esta é a minha chave.',
      '🔑',
      'person hand holding house key closeup real photo'
    ),
    pCard(
      'Your',
      ['Your', 'My', 'Her', 'Their'],
      'Alguém está entregando um presente para VOCÊ. Como dizer "Seu presente" (___ gift)?',
      'O presente é SEU (___ gift)',
      'Seu / Sua (antes do substantivo)',
      'iór',
      '/jʊr/',
      'Here is your gift.',
      'Aqui está o seu presente.',
      '🎁',
      'hands giving a wrapped gift box to someone real photo'
    ),
    pCard(
      'His',
      ['His', 'Her', 'My', 'Our'],
      'Olhe o homem ao lado do carro dele. Qual possessivo usamos para "O carro DELE" (___ car)?',
      'O carro pertence ao HOMEM (___ car)',
      'Dele (posse masculina)',
      'ríz',
      '/hɪz/',
      'That is his car.',
      'Aquele é o carro dele.',
      '🚗',
      'smiling man standing next to his car real photo'
    ),
    pCard(
      'Her',
      ['Her', 'His', 'Your', 'Their'],
      'Olhe a mulher segurando o vestido dela. Qual possessivo usamos para "O vestido DELA" (___ dress)?',
      'O vestido pertence à MULHER (___ dress)',
      'Dela (posse feminina)',
      'râr',
      '/hɜːr/',
      'This is her dress.',
      'Este é o vestido dela.',
      '👗',
      'smiling woman holding a red dress real photo'
    ),
    pCard(
      'Our',
      ['Our', 'Their', 'My', 'His'],
      'Olhe a família na casa deles (você faz parte). Como dizer "Nossa casa" (___ house)?',
      'A casa é NOSSA (família unida — ___ house)',
      'Nosso / Nossa',
      'áu-er',
      '/aʊər/',
      'Welcome to our house.',
      'Bem-vindo à nossa casa.',
      '🏡',
      'happy family smiling in front of their home real photo'
    ),
    pCard(
      'Their',
      ['Their', 'Our', 'Her', 'Your'],
      'Olhe aquelas crianças com o cachorro delas. Como dizer "O cachorro DELES" (___ dog)?',
      'O cachorro pertence a ELES (___ dog)',
      'Deles / Delas',
      'dér',
      '/ðer/',
      'That is their dog.',
      'Aquele é o cachorro deles.',
      '🐶',
      'children playing happily with their dog in park real photo'
    ),
    pCard(
      'Mine',
      ['Mine', 'My', 'Yours', 'Our'],
      'No FINAL da frase, sem repetir o objeto: "Esta xícara é MINHA!" (This cup is ___).',
      'Final da frase: "This cup is ___" (é minha)',
      'O meu / A minha (no final da frase)',
      'máin',
      '/maɪn/',
      'This cup is mine.',
      'Esta xícara é minha.',
      '☕',
      'person holding warm coffee mug closeup real photo'
    ),
    pCard(
      'Yours',
      ['Yours', 'Your', 'Mine', 'His'],
      'No FINAL da frase, devolvendo um livro a alguém: "Este livro é SEU!" (This book is ___).',
      'Final da frase: "This book is ___" (é seu)',
      'O seu / A sua (no final da frase)',
      'iórz',
      '/jʊrz/',
      'This book is yours.',
      'Este livro é seu.',
      '📘',
      'hands passing a hardcover book to another person real photo'
    ),
  ],
};

const PRONOUN_MODULE_4 = {
  pronounThemeKey: 'demonstrativos',
  teacherAudioPt: '/audio/teacher/pronoun_4.wav',
  conceptTitle: '4º • Pronomes Demonstrativos (This, That, These, Those)',
  conceptHeader:
    'Os Pronomes Demonstrativos indicam distância e quantidade. Para o que está PERTO de quem fala: "This" (1 item perto) e "These" (vários itens perto). Para o que está LONGE: "That" (1 item longe) e "Those" (vários itens longe).',
  title: 'Lição de Pronomes IV • Pronomes Demonstrativos',
  subtitle: 'Módulo de Pronomes 4/8 • Cards Visuais: This, That, These, Those (Perto vs. Longe)',
  pedagogicalObjective:
    'Diferenciar visualmente This, That, These e Those observando distância (perto/longe) e número (singular/plural).',
  icon: 'star',
  type: 'chest',
  theory: [
    '4ª Lição Exclusiva de Pronomes (após 12 módulos de vocabulário).',
    'Pronomes Demonstrativos: observe em cada card se há 1 item ou vários itens, e se está PERTO na mão ou LÁ LONGE na paisagem.'
  ],
  cards: [
    pCard(
      'This',
      ['This', 'That', 'These', 'Those'],
      'Olhe a imagem: 1 maçã AQUI PERTINHO na mão. Qual pronome demonstrativo usamos?',
      '1 maçã • PERTO na mão (___ apple)',
      'Este / Esta / Isto (singular perto)',
      'dís',
      '/ðɪs/',
      'This apple is sweet.',
      'Esta maçã aqui está doce.',
      '🍎',
      'hand holding single red apple closeup real photo'
    ),
    pCard(
      'That',
      ['That', 'This', 'These', 'Those'],
      'Olhe a imagem: 1 árvore solitária LÁ LONGE no horizonte. Qual pronome demonstrativo usamos?',
      '1 árvore • LÁ LONGE (___ tree)',
      'Aquele / Aquela / Aquilo (singular longe)',
      'dét',
      '/ðæt/',
      'Look at that tree.',
      'Olhe para aquela árvore lá longe.',
      '🌳',
      'single green tree far away in wide open field landscape real photo'
    ),
    pCard(
      'These',
      ['These', 'This', 'That', 'Those'],
      'Olhe a imagem: VÁRIOS sapatos AQUI PERTO de você. Qual pronome demonstrativo usamos?',
      'Vários sapatos • PERTO (___ shoes)',
      'Estes / Estas (plural perto)',
      'díz',
      '/ðiːz/',
      'These shoes are new.',
      'Estes sapatos aqui são novos.',
      '👟',
      'pair of new sneakers shoes closeup in hands real photo'
    ),
    pCard(
      'Those',
      ['Those', 'These', 'That', 'This'],
      'Olhe a imagem: VÁRIOS pássaros voando LÁ LONGE no céu. Qual pronome demonstrativo usamos?',
      'Vários pássaros • LÁ LONGE no céu (___ birds)',
      'Aqueles / Aquelas (plural longe)',
      'dôuz',
      '/ðoʊz/',
      'Those birds are flying.',
      'Aqueles pássaros lá longe estão voando.',
      '🐦',
      'flock of birds flying high far away in blue sky real photo'
    ),
    pCard(
      'This',
      ['This', 'That', 'These', 'Those'],
      '1 xícara de café AQUI NA SUA MÃO. Qual demonstrativo usamos para "Esta xícara"?',
      '1 xícara • PERTO na mão (___ cup)',
      'Este / Esta (singular perto)',
      'dís',
      '/ðɪs/',
      'This cup is hot.',
      'Esta xícara aqui está quente.',
      '☕',
      'hand holding single coffee cup closeup real photo'
    ),
    pCard(
      'That',
      ['That', 'This', 'Those', 'These'],
      '1 casa vista LÁ LONGE na colina. Qual demonstrativo usamos para "Aquela casa"?',
      '1 casa • LÁ LONGE na montanha (___ house)',
      'Aquele / Aquela (singular longe)',
      'dét',
      '/ðæt/',
      'That house is very big.',
      'Aquela casa lá longe é muito grande.',
      '🏡',
      'single house far away on green hill distance real photo'
    ),
    pCard(
      'These',
      ['These', 'Those', 'This', 'That'],
      'VÁRIOS livros empilhados AQUI NA SUA FRENTE. Qual demonstrativo usamos para "Estes livros"?',
      'Vários livros • PERTO na mesa (___ books)',
      'Estes / Estas (plural perto)',
      'díz',
      '/ðiːz/',
      'These books are interesting.',
      'Estes livros aqui são interessantes.',
      '📚',
      'stack of colorful books closeup on desk real photo'
    ),
    pCard(
      'Those',
      ['Those', 'These', 'That', 'This'],
      'VÁRIOS carros na estrada LÁ LONGE. Qual demonstrativo usamos para "Aqueles carros"?',
      'Vários carros • LÁ LONGE na estrada (___ cars)',
      'Aqueles / Aquelas (plural longe)',
      'dôuz',
      '/ðoʊz/',
      'Those cars are fast.',
      'Aqueles carros lá longe são rápidos.',
      '🚗',
      'multiple cars driving far away on highway distance real photo'
    ),
  ],
};

const PRONOUN_MODULE_5 = {
  pronounThemeKey: 'reflexivos',
  teacherAudioPt: '/audio/teacher/pronoun_5.wav',
  conceptTitle: '5º • Pronomes Reflexivos (Myself, Yourself, Himself, Herself, Itself, Ourselves, Themselves)',
  conceptHeader:
    'Os Pronomes Reflexivos são usados quando o sujeito faz e recebe a ação (como em um espelho), ou quando fez algo sozinho: "Myself" (Eu mesmo), "Yourself" (Você mesmo), "Himself" (Ele mesmo), "Herself" (Ela mesma), "Itself" (animal/objeto), "Ourselves" (Nós mesmos) e "Themselves" (Eles mesmos).',
  title: 'Lição de Pronomes V • Pronomes Reflexivos',
  subtitle: 'Módulo de Pronomes 5/8 • Cards Visuais: Myself, Yourself, Himself, Herself, Ourselves, Themselves',
  pedagogicalObjective:
    'Identificar visualmente o Pronome Reflexivo correto conforme o sujeito mostrado em cada card de exemplo.',
  icon: 'star',
  type: 'chest',
  theory: [
    '5ª Lição Exclusiva de Pronomes (após 15 módulos de vocabulário).',
    'Pronomes Reflexivos: observe quem realiza a ação em si mesmo ou por conta própria em cada imagem e escolha o pronome reflexivo correto.'
  ],
  cards: [
    pCard(
      'Myself',
      ['Myself', 'Yourself', 'Himself', 'Herself'],
      'Olhe a imagem no espelho: "Eu me vejo no espelho" (I see ___ in the mirror). Qual pronome usamos?',
      'EU no espelho (I see ___)',
      'Eu mesmo(a) / a mim mesmo(a)',
      'mai-sélf',
      '/maɪˈself/',
      'I see myself in the mirror.',
      'Eu me vejo no espelho.',
      '🪞',
      'person looking at their own reflection in mirror real photo'
    ),
    pCard(
      'Yourself',
      ['Yourself', 'Myself', 'Himself', 'Ourselves'],
      'Dizendo a alguém para cuidar de si: "Cuide de VOCÊ MESMO" (Take care of ___).',
      'VOCÊ cuidando de si (Take care of ___)',
      'Você mesmo(a) / a si mesmo(a)',
      'iór-sélf',
      '/jʊrˈself/',
      'Take care of yourself.',
      'Cuide de você mesmo.',
      '🫵',
      'happy healthy person stretching morning sunshine real photo'
    ),
    pCard(
      'Himself',
      ['Himself', 'Herself', 'Myself', 'Themselves'],
      'Olhe o homem cozinhando sozinho: "ELE MESMO fez o café da manhã" (He cooked ___).',
      'O HOMEM cozinhando sozinho (He cooked ___)',
      'Ele mesmo (masculino singular)',
      'rim-sélf',
      '/hɪmˈself/',
      'He made breakfast himself.',
      'Ele mesmo preparou o café da manhã.',
      '👨',
      'man cooking breakfast alone in kitchen real photo'
    ),
    pCard(
      'Herself',
      ['Herself', 'Himself', 'Yourself', 'Itself'],
      'Olhe a mulher pintando a parede sozinha: "ELA MESMA pintou a parede" (She painted it ___).',
      'A MULHER pintando sozinha (She painted it ___)',
      'Ela mesma (feminino singular)',
      'râr-sélf',
      '/hɜːrˈself/',
      'She painted the wall herself.',
      'Ela mesma pintou a parede.',
      '👩',
      'woman painting house wall with paint roller smiling real photo'
    ),
    pCard(
      'Itself',
      ['Itself', 'Himself', 'Herself', 'Myself'],
      'Olhe o gato se limpando sozinho: "O gato se limpa sozinho" (The cat cleans ___).',
      '1 ANIMAL (o gato) se limpando (The cat cleans ___)',
      'Si mesmo (para 1 animal ou objeto)',
      'it-sélf',
      '/ɪtˈself/',
      'The cat cleans itself.',
      'O gato se limpa sozinho.',
      '🐱',
      'domestic cat grooming cleaning its paw real photo'
    ),
    pCard(
      'Ourselves',
      ['Ourselves', 'Themselves', 'Myself', 'Yourself'],
      'Olhe nossa família preparando o jantar juntos: "NÓS MESMOS fizemos o jantar" (We cooked it ___).',
      'NÓS juntos cozinhando (We cooked it ___)',
      'Nós mesmos(as)',
      'aur-sélvz',
      '/ɑːrˈselvz/',
      'We cooked dinner ourselves.',
      'Nós mesmos fizemos o jantar.',
      '👨‍👩‍👧',
      'happy family cooking dinner together in home kitchen real photo'
    ),
    pCard(
      'Themselves',
      ['Themselves', 'Ourselves', 'Himself', 'Herself'],
      'Olhe os amigos organizando o evento sozinhos: "ELES MESMOS fizeram tudo" (They did it ___).',
      'ELES (grupo de amigos) fazendo juntos (They did it ___)',
      'Eles mesmos / Elas mesmas',
      'dem-sélvz',
      '/ðemˈselvz/',
      'They built the table themselves.',
      'Eles mesmos montaram a mesa.',
      '👥',
      'group of friends working together building project smiling real photo'
    ),
  ],
};

const PRONOUN_MODULE_6 = {
  pronounThemeKey: 'interrogativos',
  teacherAudioPt: '/audio/teacher/pronoun_6.wav',
  conceptTitle: '6º • Pronomes Interrogativos (Who, What, Where, When, Why, Whose, Which, How)',
  conceptHeader:
    'Os Pronomes Interrogativos iniciam perguntas específicas: "Who" (Quem — pessoas), "What" (O quê / Qual — coisas), "Where" (Onde — lugares), "When" (Quando — tempo), "Why" (Por quê — motivo), "Whose" (De quem — dono), "Which" (Qual — escolha) e "How" (Como — modo).',
  title: 'Lição de Pronomes VI • Pronomes Interrogativos',
  subtitle: 'Módulo de Pronomes 6/8 • Cards Visuais: Who, What, Where, When, Why, Whose, Which, How',
  pedagogicalObjective:
    'Identificar visualmente a palavra interrogativa certa para perguntar sobre pessoa, objeto, lugar, tempo, motivo, posse, escolha e modo.',
  icon: 'star',
  type: 'chest',
  theory: [
    '6ª Lição Exclusiva de Pronomes (após 18 módulos de vocabulário).',
    'Pronomes Interrogativos (Question Words): observe a situação em cada card de exemplo e escolha o pronome correto para fazer a pergunta em inglês.'
  ],
  cards: [
    pCard(
      'Who',
      ['Who', 'What', 'Where', 'When'],
      'Alguém bateu na porta! Qual pronome usamos para perguntar "QUEM está na porta?" (___ is at the door?)',
      'Pergunta sobre PESSOA (___ is at the door?)',
      'Quem? (para pessoas)',
      'rú',
      '/huː/',
      'Who is at the door?',
      'Quem está na porta?',
      '🚪',
      'visitor person knocking on wooden front door real photo'
    ),
    pCard(
      'What',
      ['What', 'Who', 'Where', 'Why'],
      'Olhe esta caixa misteriosa! Qual pronome usamos para perguntar "O QUE é isto?" (___ is this?)',
      'Pergunta sobre COISA / OBJETO (___ is this?)',
      'O quê? / Qual? (para coisas ou informações)',
      'uót',
      '/wɑːt/',
      'What is inside the box?',
      'O que tem dentro da caixa?',
      '🎁',
      'person looking curiously at mystery cardboard box real photo'
    ),
    pCard(
      'Where',
      ['Where', 'When', 'Who', 'Why'],
      'Olhe o mapa de localização! Qual pronome usamos para perguntar "ONDE fica a estação?" (___ is the station?)',
      'Pergunta sobre LUGAR (___ is the station?)',
      'Onde? (para lugares)',
      'uér',
      '/wer/',
      'Where is the train station?',
      'Onde fica a estação de trem?',
      '📍',
      'tourist looking at city map location navigation real photo'
    ),
    pCard(
      'When',
      ['When', 'Where', 'What', 'Whose'],
      'Olhe o relógio e o calendário! Qual pronome usamos para perguntar "QUANDO é a reunião?" (___ is the meeting?)',
      'Pergunta sobre TEMPO / HORA (___ is the meeting?)',
      'Quando? (para tempo, dia ou hora)',
      'uén',
      '/wen/',
      'When does the train arrive?',
      'Quando o trem chega?',
      '⏰',
      'desk calendar and alarm clock showing time real photo'
    ),
    pCard(
      'Why',
      ['Why', 'Who', 'Which', 'Where'],
      'Para perguntar o MOTIVO ("POR QUE você está sorrindo?"), qual pronome interrogativo usamos?',
      'Pergunta sobre o MOTIVO (___ are you smiling?)',
      'Por quê? (pergunta a razão)',
      'uái',
      '/waɪ/',
      'Why are you smiling?',
      'Por que você está sorrindo?',
      '🤔',
      'curious person thinking wondering portrait real photo'
    ),
    pCard(
      'Whose',
      ['Whose', 'Who', 'What', 'When'],
      'Uma bolsa foi esquecida na cadeira! Para perguntar "DE QUEM é esta bolsa?" (___ bag is this?), qual usamos?',
      'Pergunta quem é o DONO (___ bag is this?)',
      'De quem? (pergunta sobre posse)',
      'rúz',
      '/huːz/',
      'Whose bag is this?',
      'De quem é esta bolsa?',
      '👜',
      'leather handbag left on wooden chair real photo'
    ),
    pCard(
      'Which',
      ['Which', 'Who', 'Where', 'When'],
      'Há duas opções de camisas para escolher! Qual pronome usamos para "QUAL você prefere?" (___ shirt do you prefer?)',
      'ESCOLHA entre opções (___ shirt do you prefer?)',
      'Qual? (para escolher entre opções definidas)',
      'uítch',
      '/wɪtʃ/',
      'Which shirt do you prefer?',
      'Qual camisa você prefere?',
      '👕',
      'person choosing between two colorful shirts on hangers real photo'
    ),
    pCard(
      'How',
      ['How', 'Who', 'What', 'Whose'],
      'Duas pessoas se cumprimentando! Qual pronome usamos para perguntar "COMO você está?" (___ are you?)',
      'Pergunta o MODO / ESTADO (___ are you?)',
      'Como? (modo, estado ou meio)',
      'ráu',
      '/haʊ/',
      'How are you today?',
      'Como você está hoje?',
      '🤝',
      'two smiling friends shaking hands greeting each other real photo'
    ),
  ],
};

const PRONOUN_MODULE_7 = {
  pronounThemeKey: 'indefinidos',
  teacherAudioPt: '/audio/teacher/pronoun_7.wav',
  conceptTitle: '7º • Pronomes Indefinidos (Someone, Something, Everyone, Everything, Nobody, Nothing, Anyone, Anything)',
  conceptHeader:
    'Os Pronomes Indefinidos falam de pessoas ou coisas de modo geral, sem citar nomes específicos: "Someone" (Alguém), "Something" (Algo), "Everyone" (Todos), "Everything" (Tudo), "Nobody" (Ninguém), "Nothing" (Nada), e em perguntas "Anyone" (Alguém?) e "Anything" (Alguma coisa?).',
  title: 'Lição de Pronomes VII • Pronomes Indefinidos',
  subtitle: 'Módulo de Pronomes 7/8 • Cards Visuais: Someone, Something, Everyone, Everything, Nobody, Nothing',
  pedagogicalObjective:
    'Identificar visualmente os Pronomes Indefinidos em cenas reais (alguém na porta, algo na caixa, todos reunidos, sala vazia, prato vazio).',
  icon: 'star',
  type: 'chest',
  theory: [
    '7ª Lição Exclusiva de Pronomes (após 21 módulos de vocabulário).',
    'Pronomes Indefinidos: observe cada cena nos cards (alguém, algo, todos, tudo, ninguém, nada) e selecione o pronome indefinido correspondente.'
  ],
  cards: [
    pCard(
      'Someone',
      ['Someone', 'Something', 'Nobody', 'Everything'],
      'Olhe a imagem: uma pessoa está tocando a campainha ("ALGUÉM está no portão" — ___ is at the gate).',
      'ALGUÉM tocando a campainha (___ is at the gate)',
      'Alguém (uma pessoa não especificada)',
      'sâm-uân',
      '/ˈsʌm.wʌn/',
      'Someone is at the gate.',
      'Alguém está no portão.',
      '🔔',
      'person finger ringing doorbell at front door real photo'
    ),
    pCard(
      'Something',
      ['Something', 'Someone', 'Nothing', 'Everyone'],
      'Olhe esta caixa de presente fechada: "Há ALGO dentro da caixa" (There is ___ in the box).',
      'ALGO / ALGUMA COISA na caixa (There is ___)',
      'Algo / Alguma coisa',
      'sâm-thing',
      '/ˈsʌm.θɪŋ/',
      'There is something in the box.',
      'Há alguma coisa dentro da caixa.',
      '🎁',
      'closed gift box with ribbon on table real photo'
    ),
    pCard(
      'Everyone',
      ['Everyone', 'Everything', 'Someone', 'Nobody'],
      'Olhe a família inteira reunida na sala: "TODO MUNDO está feliz" (___ is happy).',
      'TODOS / TODO MUNDO reunido (___ is happy)',
      'Todos / Todo mundo (todas as pessoas)',
      'é-vri-uân',
      '/ˈev.ri.wʌn/',
      'Everyone is in the living room.',
      'Todo mundo está na sala de estar.',
      '👨‍👩‍👧‍👦',
      'big happy family sitting together smiling on living room sofa real photo'
    ),
    pCard(
      'Everything',
      ['Everything', 'Everyone', 'Something', 'Nothing'],
      'Olhe a cozinha inteira brilhando: "TUDO está limpo agora" (___ is clean now).',
      'TUDO limpo e organizado (___ is clean)',
      'Tudo / Todas as coisas',
      'é-vri-thing',
      '/ˈev.ri.θɪŋ/',
      'Everything is clean now.',
      'Tudo está limpo agora.',
      '✨',
      'spotless clean bright organized modern kitchen interior real photo'
    ),
    pCard(
      'Nobody',
      ['Nobody', 'Nothing', 'Everyone', 'Someone'],
      'Olhe esta sala completamente vazia: "NINGUÉM está na sala" (___ is in the room).',
      'Sala vazia — NINGUÉM (___ is in the room)',
      'Ninguém (nenhuma pessoa)',
      'nôu-bó-di',
      '/ˈnoʊ.bɑː.di/',
      'Nobody is in the room.',
      'Ninguém está na sala.',
      '🚫',
      'completely empty quiet room with empty chairs real photo'
    ),
    pCard(
      'Nothing',
      ['Nothing', 'Nobody', 'Something', 'Everything'],
      'Olhe o prato completamente vazio: "Não há NADA no prato" (There is ___ on the plate).',
      'Prato vazio — NADA (There is ___ on the plate)',
      'Nada (nenhuma coisa)',
      'nâ-thing',
      '/ˈnʌθ.ɪŋ/',
      'There is nothing on the plate.',
      'Não há nada no prato.',
      '🍽️',
      'completely empty white ceramic dinner plate on table real photo'
    ),
    pCard(
      'Anyone',
      ['Anyone', 'Anything', 'Nobody', 'Nothing'],
      'Em uma PERGUNTA abrindo a porta: "Tem ALGUÉM em casa?" (Is ___ at home?).',
      'Pergunta sobre pessoa: "Is ___ at home?"',
      'Alguém? (usado em perguntas para pessoas)',
      'é-ni-uân',
      '/ˈen.i.wʌn/',
      'Is anyone at home?',
      'Tem alguém em casa?',
      '🏠',
      'slightly open wooden house front door looking inside real photo'
    ),
    pCard(
      'Anything',
      ['Anything', 'Anyone', 'Nothing', 'Nobody'],
      'Em uma PERGUNTA oferecendo bebida: "Você quer ALGUMA COISA para beber?" (Do you want ___ to drink?).',
      'Pergunta sobre coisa: "Do you want ___ to drink?"',
      'Alguma coisa? (usado em perguntas para coisas)',
      'é-ni-thing',
      '/ˈen.i.θɪŋ/',
      'Do you want anything to drink?',
      'Você quer alguma coisa para beber?',
      '🥤',
      'serving glass of fresh juice and water on tray real photo'
    ),
  ],
};

const PRONOUN_MODULE_8 = {
  pronounThemeKey: 'relativos',
  teacherAudioPt: '/audio/teacher/pronoun_8.wav',
  conceptTitle: '8º • Pronomes Relativos (Who, Which, That, Where)',
  conceptHeader:
    'Os Pronomes Relativos conectam duas partes de uma frase para explicar melhor um termo anterior: usamos "Who" para PESSOAS, "Which" para OBJETOS ou animais, "Where" para LUGARES e "That" como forma geral (pessoas ou coisas).',
  title: 'Lição de Pronomes VIII • Pronomes Relativos',
  subtitle: 'Módulo de Pronomes 8/8 • Cards Visuais: Who, Which, Where, That',
  pedagogicalObjective:
    'Identificar visualmente o Pronome Relativo correto (Who, Which, Where, That) conforme o termo retomado na frase (pessoa, objeto ou lugar).',
  icon: 'star',
  type: 'boss',
  theory: [
    '8ª Lição Exclusiva de Pronomes (após 24 módulos de vocabulário).',
    'Pronomes Relativos: observe em cada card se estamos conectando uma PESSOA (Who), um OBJETO (Which), um LUGAR (Where) ou usando a forma geral (That).'
  ],
  cards: [
    pCard(
      'Who',
      ['Who', 'Which', 'Where', 'Whose'],
      'Olhe a imagem (PESSOA): "A professora QUE ensina" (The teacher ___ teaches). Qual relativo usamos?',
      'Conectando uma PESSOA (The teacher ___ teaches)',
      'Que / Quem (relativo para pessoas)',
      'rú',
      '/huː/',
      'The teacher who teaches English is kind.',
      'A professora que ensina inglês é gentil.',
      '👩‍🏫',
      'smiling female teacher explaining at classroom whiteboard real photo'
    ),
    pCard(
      'Which',
      ['Which', 'Who', 'Where', 'Whose'],
      'Olhe a imagem (OBJETO): "A chave QUE abre a porta" (The key ___ opens the door). Qual relativo usamos?',
      'Conectando um OBJETO (The key ___ opens)',
      'Que / O qual (relativo para objetos ou animais)',
      'uítch',
      '/wɪtʃ/',
      'The key which opens the door is metal.',
      'A chave que abre a porta é de metal.',
      '🔑',
      'metal key inserted in wooden door lock closeup real photo'
    ),
    pCard(
      'Where',
      ['Where', 'Who', 'Which', 'What'],
      'Olhe a imagem (LUGAR): "A casa ONDE eu moro" (The house ___ I live). Qual relativo usamos?',
      'Conectando um LUGAR (The house ___ I live)',
      'Onde / Em que (relativo para lugares)',
      'uér',
      '/wer/',
      'This is the house where I live.',
      'Esta é a casa onde eu moro.',
      '🏡',
      'cozy family house with green garden exterior real photo'
    ),
    pCard(
      'That',
      ['That', 'Where', 'Who', 'Whose'],
      'Olhe a imagem (forma curinga para objetos): "O carro QUE é vermelho" (The car ___ is red). Qual relativo usamos?',
      'Forma geral/curinga (The car ___ is red)',
      'Que (relativo geral para pessoas ou coisas)',
      'dét',
      '/ðæt/',
      'The car that is red is fast.',
      'O carro que é vermelho é rápido.',
      '🚗',
      'bright red modern car driving on street real photo'
    ),
    pCard(
      'Who',
      ['Who', 'Which', 'Where', 'What'],
      'Olhe a imagem (PESSOA): "O médico QUE me ajudou" (The doctor ___ helped me). Qual relativo usamos?',
      'Conectando uma PESSOA (The doctor ___ helped me)',
      'Que / Quem (relativo para pessoas)',
      'rú',
      '/huː/',
      'The doctor who helped me is very good.',
      'O médico que me ajudou é muito bom.',
      '🩺',
      'smiling doctor helping patient clinic real photo'
    ),
    pCard(
      'Which',
      ['Which', 'Who', 'Where', 'Whose'],
      'Olhe a imagem (OBJETO): "O livro QUE eu li" (The book ___ I read). Qual relativo usamos?',
      'Conectando um OBJETO (The book ___ I read)',
      'Que / O qual (relativo para objetos)',
      'uítch',
      '/wɪtʃ/',
      'The book which I read is great.',
      'O livro que eu li é ótimo.',
      '📘',
      'open hardcover book on wooden table real photo'
    ),
    pCard(
      'Where',
      ['Where', 'Who', 'Which', 'Whose'],
      'Olhe a imagem (LUGAR): "A escola ONDE eu estudo" (The school ___ I study). Qual relativo usamos?',
      'Conectando um LUGAR (The school ___ I study)',
      'Onde (relativo para lugares)',
      'uér',
      '/wer/',
      'That is the school where I study.',
      'Aquela é a escola onde eu estudo.',
      '🏫',
      'modern school building entrance exterior sunny real photo'
    ),
    pCard(
      'That',
      ['That', 'Where', 'Who', 'Whose'],
      'Olhe a imagem (forma geral): "O pão QUE eu comprei" (The bread ___ I bought). Qual relativo usamos?',
      'Forma geral/curinga (The bread ___ I bought)',
      'Que (relativo geral)',
      'dét',
      '/ðæt/',
      'The bread that I bought is warm.',
      'O pão que eu comprei está quentinho.',
      '🍞',
      'fresh baked golden bread loaf closeup real photo'
    ),
  ],
};

// Deterministic seeded shuffle helper using upper bits
function deterministicShuffle(array, seed) {
  const arr = [...array];
  let s = (seed * 2654435761) >>> 0;
  for (let i = arr.length - 1; i > 0; i--) {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    const j = (s >>> 16) % (i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

// ============================================================================
// METODOLOGIA v1.18.0: 100% EXERCÍCIOS VISUAIS/AUDITIVOS DE 4 CARDS DE IMAGEM
// Com 8 palavras por módulo (entre 6 e 10 palavras, para não sobrecarregar o aluno)
// ============================================================================
function buildExercisesWithCooldown(theme, phaseNumber) {
  const items = theme.items;
  const n = items.length; // 8 words per module
  const phaseId = `w0-p${phaseNumber}`;

  const lastSeenAt = new Map();
  const usageCount = new Map();
  items.forEach((it) => usageCount.set(it.text, 0));

  const exercises = [];

  for (let idx = 0; idx < n; idx++) {
    const target = items[idx];

    const futureTargetSet = new Set();
    for (let f = idx + 1; f <= Math.min(n - 1, idx + 1); f++) {
      futureTargetSet.add(items[f].text);
    }

    let eligible = items.filter((cand) => {
      if (cand.text === target.text) return false;
      if (futureTargetSet.has(cand.text)) return false;
      const seen = lastSeenAt.get(cand.text);
      if (seen !== undefined && idx - seen < 2) return false;
      return true;
    });

    if (eligible.length < 3) {
      eligible = items.filter((cand) => cand.text !== target.text);
    }

    eligible.sort((a, b) => {
      const diff = (usageCount.get(a.text) || 0) - (usageCount.get(b.text) || 0);
      if (diff !== 0) return diff;
      const hashA = ((a.text.charCodeAt(0) * 31 + idx * 17) % 97);
      const hashB = ((b.text.charCodeAt(0) * 31 + idx * 17) % 97);
      return hashA - hashB;
    });

    const distractors = eligible.slice(0, 3);

    lastSeenAt.set(target.text, idx);
    distractors.forEach((d) => {
      lastSeenAt.set(d.text, idx);
      usageCount.set(d.text, (usageCount.get(d.text) || 0) + 1);
    });

    const shuffledDistractors = deterministicShuffle(distractors, phaseNumber * 131 + idx * 29 + 7);
    const visualSlotPattern = [1, 3, 2, 0, 2, 1, 3, 0];
    const targetSlot = visualSlotPattern[(idx + phaseNumber) % visualSlotPattern.length] % 4;
    const optionsList = [...shuffledDistractors];
    optionsList.splice(targetSlot, 0, target);

    const visualOptions = optionsList.map((opt) => ({
      text: opt.text,
      emoji: opt.emoji,
      label: opt.label,
      translationPt: opt.pt,
      simplePronunciation: opt.simplePronunciation,
      phonetic: opt.phonetic,
      exampleEn: opt.exampleEn,
      examplePt: opt.examplePt,
    }));

    let prompt = '🎧 Ouça a pronúncia e selecione a imagem correspondente:';
    let category = 'vocabulary';

    if (idx % 3 === 0) {
      prompt = '🎧 Ouça a pronúncia e selecione a imagem correspondente:';
      category = 'vocabulary';
    } else if (idx % 3 === 1) {
      prompt = '🎧 Escute a palavra em inglês e toque na imagem correta:';
      category = 'listening';
    } else {
      prompt = '🎧 Identifique pelo som qual é o item correto:';
      category = 'vocabulary';
    }

    exercises.push({
      id: `${phaseId}-e${idx + 1}`,
      type: 'image-choice',
      prompt,
      audioPhrase: target.text,
      visualEmoji: target.emoji,
      visualOptions,
      options: visualOptions.map((v) => v.text),
      correctAnswer: target.text,
      contextSentence: target.exampleEn,
      contextSentencePt: target.examplePt,
      explanation: `Exemplo: "${target.exampleEn}" — ${target.examplePt}`,
      phoneticHint: `"${target.simplePronunciation}" • ${target.phonetic}`,
      skillCategory: category,
    });
  }

  return exercises;
}

function makeVocabularyPhase(theme, phaseNumber) {
  const phaseId = `w0-p${phaseNumber}`;
  return {
    id: phaseId,
    worldId: 0,
    phaseNumber,
    themeId: theme.themeId,
    themeTitle: theme.themeTitle,
    frequencyLevel: theme.frequencyLevel,
    title: theme.title,
    subtitle: theme.subtitle,
    pedagogicalObjective: theme.pedagogicalObjective,
    type: 'lesson',
    icon: theme.icon,
    cefrLevel: 'A1',
    theorySummary: theme.theory,
    xpReward: 50,
    gemsReward: 20,
    exercises: buildExercisesWithCooldown(theme, phaseNumber),
  };
}

function makePronounPhase(pronounModule, phaseNumber) {
  const phaseId = `w0-p${phaseNumber}`;
  const slotPattern = [1, 3, 2, 0, 2, 1, 3, 0];

  const exercises = pronounModule.cards.map((c, idx) => {
    const distractors = deterministicShuffle(
      c.options.filter((o) => o !== c.answer),
      phaseNumber * 173 + idx * 31 + 11
    );
    const targetSlot = slotPattern[(idx + phaseNumber) % slotPattern.length] % c.options.length;
    const orderedOptions = [...distractors];
    orderedOptions.splice(targetSlot, 0, c.answer);

    return {
      id: `${phaseId}-pron-${idx + 1}`,
      type: 'multiple-choice',
      pronounThemeKey: pronounModule.pronounThemeKey,
      conceptTitle: pronounModule.conceptTitle,
      conceptHeader: pronounModule.conceptHeader,
      teacherAudioPt: pronounModule.teacherAudioPt,
      prompt: c.prompt,
      visualEmoji: c.emoji,
      visualImageUrl: c.visualImageUrl,
      visualCaption: c.visualCaption,
      audioPhrase: c.answer,
      options: orderedOptions,
      correctAnswer: c.answer,
      translationPt: c.translationPt,
      simplePronunciation: c.simplePronunciation,
      phoneticHint: `"${c.simplePronunciation}" • ${c.phonetic}`,
      contextSentence: c.exampleEn,
      contextSentencePt: c.examplePt,
      explanation: `${c.answer} ("${c.simplePronunciation}") = ${c.translationPt}. Exemplo: "${c.exampleEn}" (${c.examplePt})`,
      skillCategory: 'grammar',
    };
  });

  return {
    id: phaseId,
    worldId: 0,
    phaseNumber,
    themeId: 'pronouns',
    themeTitle: 'Lição de Pronomes',
    frequencyLevel: '1 a cada 3 Módulos de Vocabulário',
    title: pronounModule.title,
    subtitle: pronounModule.subtitle,
    pedagogicalObjective: pronounModule.pedagogicalObjective,
    type: pronounModule.type || 'chest',
    icon: pronounModule.icon || 'star',
    cefrLevel: 'A1',
    theorySummary: pronounModule.theory,
    xpReward: pronounModule.type === 'boss' ? 100 : 70,
    gemsReward: pronounModule.type === 'boss' ? 40 : 30,
    exercises,
  };
}

// ============================================================================
// INTERCALAÇÃO EXATA DA v1.18.0: 1 MÓDULO DE PRONOMES A CADA 3 DE VOCABULÁRIO
// ============================================================================
const PRONOUN_SEQUENCE = [
  PRONOUN_MODULE_1,
  PRONOUN_MODULE_2,
  PRONOUN_MODULE_3,
  PRONOUN_MODULE_4,
  PRONOUN_MODULE_5,
  PRONOUN_MODULE_6,
  PRONOUN_MODULE_7,
  PRONOUN_MODULE_8,
];

const phases = [];
let phaseCounter = 1;
let pronounIndex = 0;

for (let i = 0; i < THEMATIC_MODULES.length; i++) {
  phases.push(makeVocabularyPhase(THEMATIC_MODULES[i], phaseCounter++));

  // A cada 3 módulos de vocabulário, insere 1 módulo exclusivo de Pronomes
  if ((i + 1) % 3 === 0 && pronounIndex < PRONOUN_SEQUENCE.length) {
    phases.push(makePronounPhase(PRONOUN_SEQUENCE[pronounIndex++], phaseCounter++));
  }
}

// Preserve verified images from v1.18.0 and add any new words from the 6 progressive themes
const mergedImagesMap = { ...existingImagesMap };
let updatedCount = 0;
for (const mod of THEMATIC_MODULES) {
  for (const item of mod.items) {
    if (!mergedImagesMap[item.text] || item.forceOverrideImage) {
      const q = encodeURIComponent(item.studioQuery);
      mergedImagesMap[item.text] = `https://tse1.mm.bing.net/th?q=${q}&w=500&p=0`;
      updatedCount++;
    }
  }
}

const fileContent = `import { Phase } from '../types';

export const WORLD_0_PHASES: Phase[] = ${JSON.stringify(phases, null, 2)};
`;

const imagesFileContent = `// Auto-generated specific & contextual photographs for all vocabulary items\nexport const REAL_VOCAB_IMAGES: Record<string, string> = ${JSON.stringify(mergedImagesMap, null, 2)};\n`;

fs.writeFileSync('src/data/world0Phases.ts', fileContent, 'utf-8');
fs.writeFileSync('src/data/realVocabImages.ts', imagesFileContent, 'utf-8');

console.log(`Successfully generated ${phases.length} phases (24 Vocabulary Modules across 6 Themes by Frequency, 8 words each + 8 Interleaved Pronoun Modules)!`);
