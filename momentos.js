// Conteúdo do site. Para adicionar um momento, copie uma linha, troque os textos
// e coloque a foto em assets/img/nos/ (formato .webp). Informe o tamanho dela em FOTOS.
const MOMENTOS = [
  {"ano": 2023, "data": "27 de maio", "titulo": "Mi Corazón", "texto": "Antes do pedido, já tinha um coração na parede avisando.", "fotos": ["p-portrait-1"]},
  {"ano": 2023, "data": "12 de junho", "titulo": "O dia do pedido", "texto": "Belori Hills aceso, a lagoa lá atrás e você do meu lado. Foi aqui que tudo ganhou nome.", "fotos": ["p-landscape-1", "p-landscape-2", "p-portrait-4"]},
  {"ano": 2023, "data": "27 de junho", "titulo": "Seus 18 anos", "texto": "O primeiro aniversário seu que eu comemorei como seu namorado.", "fotos": ["p-landscape-4"]},
  {"ano": 2023, "data": "Julho", "titulo": "Biquinho para a foto", "texto": "Frio, casaco e a gente sem conseguir ficar sério.", "fotos": ["s24a", "s24b"]},
  {"ano": 2023, "data": "19 de agosto", "titulo": "Pork's", "texto": "Rock Me Baby em neon e a gente combinando de preto.", "fotos": ["p-portrait-2"]},
  {"ano": 2023, "data": "30 de setembro", "titulo": "Casa do Fabiano", "texto": "Seu vestido verde e um beijo que valeu a tarde inteira.", "fotos": ["s23a", "i19c", "p-portrait-3"]},
  {"ano": 2023, "data": "21 de outubro", "titulo": "Meu Bhar", "texto": "Eu te roubando um beijo e você rindo de olho fechado.", "fotos": ["p-landscape-3"]},
  {"ano": 2023, "data": "Novembro", "titulo": "Anos 80", "texto": "Bandana, brilho e a melhor dupla da pista.", "fotos": ["s22a", "s22b"]},
  {"ano": 2024, "data": "Virada do ano", "titulo": "Nosso primeiro Réveillon", "texto": "O ano começou do jeito certo: com um beijo.", "fotos": ["i17a"]},
  {"ano": 2024, "data": "2 de março", "titulo": "Esplanada do Mineirão", "texto": "Dia de show. No meio daquela multidão, eu só procurava você.", "fotos": ["i16a"]},
  {"ano": 2024, "data": "26 de abril", "titulo": "Roda-gigante e Skyfall", "texto": "Você subiu no Skyfall comigo no meu aniversário. Nunca vou esquecer dessa coragem.", "fotos": ["s20c", "s20d", "s20b"]},
  {"ano": 2024, "data": "Junho", "titulo": "Un anno amandoti", "texto": "Um ano, uma vela acesa e a sua mão na minha.", "fotos": ["i15a", "i15b"]},
  {"ano": 2024, "data": "Julho", "titulo": "Noite de arraial", "texto": "Bandeirinhas no céu e um laço rosa no seu cabelo.", "fotos": ["s19a"]},
  {"ano": 2024, "data": "Novembro", "titulo": "Buteco do Rod", "texto": "Uma foto séria, uma de biquinho. A gente é as duas.", "fotos": ["s18a", "s18b"]},
  {"ano": 2024, "data": "21 de dezembro", "titulo": "Natal na Praça da Liberdade", "texto": "Luzes por todo lado, e eu olhando para você.", "fotos": ["i14b", "i14c"]},
  {"ano": 2025, "data": "Virada do ano", "titulo": "Lagoa Santa, 2025", "texto": "Mais um ano começando juntinhos.", "fotos": ["i13e", "i13a", "i13b"]},
  {"ano": 2025, "data": "Janeiro", "titulo": "Porto Seguro", "texto": "Nossa viagem para a Bahia. Você disse que as lembranças parecem um sonho. Para mim também.", "fotos": ["i11d", "i11f"]},
  {"ano": 2025, "data": "Abril", "titulo": "Você de verde", "texto": "Minha gravata combinava com o seu vestido. O resto da festa eu nem vi.", "fotos": ["s16a", "s16c", "s16d"]},
  {"ano": 2025, "data": "Junho", "titulo": "Dois anos", "texto": "Orquídeas, mesa para dois e a certeza de que eu escolheria você de novo.", "fotos": ["i09a", "i09b", "i09d"]},
  {"ano": 2025, "data": "Agosto", "titulo": "Cervejaria Charada", "texto": "Luz de circo, noite fria e você de brilho.", "fotos": ["s12b", "s12c"]},
  {"ano": 2025, "data": "Setembro", "titulo": "Só olhando", "texto": "Tem foto em que a gente esquece da câmera. Essas são as minhas favoritas.", "fotos": ["s11b", "s11a"]},
  {"ano": 2025, "data": "Outubro", "titulo": "Dois chicletes", "texto": "Foi você que chamou a gente assim. E combina.", "fotos": ["s10d", "s10c"]},
  {"ano": 2025, "data": "Outubro", "titulo": "A princesa e o príncipe", "texto": "Você de Branca de Neve. Eu só precisei ficar do seu lado para virar conto de fadas.", "fotos": ["s09a", "s09b", "s09c"]},
  {"ano": 2025, "data": "24 de novembro", "titulo": "O dia da beca", "texto": "Eu estava com o canudo na mão, mas o melhor daquela noite foi o seu abraço.", "fotos": ["s08d", "s08a", "s08c"]},
  {"ano": 2025, "data": "Dezembro", "titulo": "Ser feliz com você é fácil", "texto": "Sob as luzes de Natal, no ponto de ônibus ou na troca de presentes.", "fotos": ["s07b", "s07a", "s07d"]},
  {"ano": 2026, "data": "Virada do ano", "titulo": "Feliz 2026", "texto": "Que a cada ano a gente continue crescendo mais junto.", "fotos": ["i07a"]},
  {"ano": 2026, "data": "Março", "titulo": "Noite de festa", "texto": "Você de verde outra vez. Eu, sem palavras outra vez.", "fotos": ["s05a"]},
  {"ano": 2026, "data": "Abril", "titulo": "Guardado no peito", "texto": "Algumas memórias a gente simplesmente guarda no peito.", "fotos": ["i06a", "i06b"]},
  {"ano": 2026, "data": "16 de maio", "titulo": "1/6 médica", "texto": "O primeiro sexto do seu sonho. Quero estar na primeira fila dos outros cinco.", "fotos": ["i05a", "i05b"]},
  {"ano": 2026, "data": "Junho", "titulo": "Três anos", "texto": "Feliz três anos, ma belle Evangeline.", "fotos": ["i04a", "s04a"]},
  {"ano": 2026, "data": "Junho", "titulo": "São João", "texto": "Bandeirinhas, fitas coloridas e a sua mão no meu rosto.", "fotos": ["s02b", "s02a"]},
  {"ano": 2026, "data": "Agosto", "titulo": "Já te disse?", "texto": "Eu te amo. E vou dizer de novo amanhã.", "fotos": ["s01a", "s01b"]},
  {"ano": 2026, "data": "Outubro", "titulo": "Desenhos da vida", "texto": "Um beijo sob o neon, como se não tivesse mais ninguém.", "fotos": ["i03a", "i03b"]},
  {"ano": 2026, "data": "Novembro", "titulo": "Congresso da SAMMG", "texto": "Namorada, parceira de Medicina e agora colega de relato de caso.", "fotos": ["i02a"]},
  {"ano": 2026, "data": "Novembro", "titulo": "Mineirinho", "texto": "Um palco enorme na frente, e a melhor vista bem do meu lado.", "fotos": ["i01a", "i01c"]},
  {"ano": 2026, "data": "Dezembro", "titulo": "Sob um céu de luzes", "texto": "Parecia que todas as estrelas tinham descido para ver a gente.", "fotos": ["i00c", "i00b"]},
];

const BEIJOS = ["i00f", "i03a", "s23a", "s20a", "s07d", "i08e", "i17a", "s08a"];

// nome da foto: [largura, altura]
const FOTOS = {"p-portrait-1": [800, 1120], "p-landscape-1": [800, 534], "p-landscape-2": [800, 534], "p-portrait-4": [800, 1120], "p-landscape-4": [800, 534], "s24a": [1000, 1000], "s24b": [1000, 1000], "p-portrait-2": [800, 1120], "s23a": [827, 827], "i19c": [1000, 1000], "p-portrait-3": [800, 1120], "p-landscape-3": [800, 534], "s22a": [1000, 1000], "s22b": [1000, 1000], "i17a": [640, 800], "i16a": [1000, 1000], "s20c": [960, 960], "s20d": [1000, 1000], "s20b": [958, 958], "i15a": [640, 800], "i15b": [640, 800], "s19a": [1000, 1000], "s18a": [1000, 1000], "s18b": [1000, 1000], "i14b": [640, 800], "i14c": [640, 800], "i13e": [640, 800], "i13a": [640, 800], "i13b": [640, 800], "i11d": [640, 800], "i11f": [640, 800], "s16a": [1000, 1000], "s16c": [1000, 1000], "s16d": [1000, 1000], "i09a": [640, 853], "i09b": [640, 853], "i09d": [640, 853], "s12b": [640, 853], "s12c": [640, 853], "s11b": [640, 853], "s11a": [640, 853], "s10d": [640, 853], "s10c": [640, 853], "s09a": [640, 853], "s09b": [960, 1280], "s09c": [640, 853], "s08d": [615, 820], "s08a": [582, 776], "s08c": [648, 864], "s07b": [960, 1280], "s07a": [1000, 1333], "s07d": [640, 853], "i07a": [1000, 1000], "s05a": [739, 985], "i06a": [1000, 1000], "i06b": [1000, 1000], "i05a": [1000, 1000], "i05b": [1000, 1000], "i04a": [1000, 1000], "s04a": [1000, 1150], "s02b": [960, 1280], "s02a": [960, 1280], "s01a": [960, 1280], "s01b": [960, 1280], "i03a": [640, 461], "i03b": [640, 461], "i02a": [1000, 1000], "i01a": [1000, 1333], "i01c": [1000, 1333], "i00c": [1000, 1333], "i00b": [1000, 1333], "i00f": [640, 853], "s20a": [1000, 1000], "i08e": [1000, 1000], "i00a": [1080, 1440]};
