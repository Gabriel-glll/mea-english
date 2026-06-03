/* =========================================================
   MEA English — Conteúdo das aulas (data-driven)
   Para adicionar uma nova semana, basta acrescentar um
   objeto neste array seguindo o mesmo formato de blocos.
   ========================================================= */
window.LESSONS = [
  {
    id: "week-1",
    week: 1,
    cycle: 1,
    title: "Welcome to MEA",
    subtitle: "Bem-vindos ao MEA",
    desc: "A aula que prepara a sua mente para aprender. As 2 leis do aprendizado, como cuidar dos seus pensamentos e técnicas de estudo que realmente funcionam.",
    duration: "~25 min",
    cover: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=800&q=65&auto=format&fit=crop",
    heroImg: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1400&q=70&auto=format&fit=crop",
    blocks: [
      // ---------- INTRO ----------
      { type:"text", eyebrow:"Introdução", title:"Comece imaginando",
        html:"Antes de qualquer palavra nova, vamos preparar o terreno. Aprender inglês começa na sua mente — na forma como você se imagina e no que você escolhe focar." },

      { type:"image", src:"https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200&q=70&auto=format&fit=crop",
        alt:"Amanhecer tranquilo sobre montanhas e um rio", caption:"Respire fundo. Aprender também é um momento de calma." },

      { type:"bi", en:"Imagine yourself already talking.", pt:"Imagine-se já falando." },

      { type:"write", title:"Imagine-se ali, se comunicando. Escreva isso.",
        hint:"Não existe resposta certa. Apenas imagine e registre — suas respostas ficam salvas aqui no seu navegador.",
        prompts:[
          { q:"Where would you be?", sub:"Onde você estaria?", ph:"Ex: em uma viagem, no trabalho, num café..." },
          { q:"Who would you be talking to?", sub:"Com quem você estaria falando?", ph:"Ex: com novos amigos, clientes, minha família..." },
          { q:"What would you be doing?", sub:"O que você estaria fazendo?", ph:"Ex: contando uma história, fechando um negócio..." }
        ]
      },

      // ---------- AS 2 LEIS ----------
      { type:"text", eyebrow:"As 2 leis do aprendizado", title:"Dois princípios que mudam tudo",
        html:"No <b>MEA English</b> trabalhamos com dois princípios fundamentais que transformarão sua relação com o aprendizado. Estas leis são a base para o seu sucesso e desenvolvimento contínuo." },

      // ---------- LEI 1 ----------
      { type:"text", eyebrow:"Lei #1", title:"Responsabilidade pelo que você pensa e faz",
        html:"<i>Law number one: Responsibility in what you think and act.</i>" },

      { type:"bi", en:"We are often where we are and who we are because of our thoughts and actions.",
        pt:"Muitas vezes estamos onde estamos e somos quem somos por causa dos nossos pensamentos e ações." },

      { type:"callout", variant:"warn", icon:"🌱", title:"Beware of seeds · Cuidado com as sementes",
        text:"Sementes de medo, sementes de dúvida. As “sementes” são as suas palavras e pensamentos — ou os de outras pessoas. Mantenha as portas da sua mente fechadas para tudo que tenta te limitar." },

      { type:"image", src:"https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200&q=70&auto=format&fit=crop",
        alt:"Sementes e terra prontas para o plantio", caption:"As sementes que você planta na mente moldam o que cresce." },

      { type:"text", title:"Esses pensamentos não são o nosso alvo",
        html:"Existem três “sementes” que aparecem o tempo todo quando vamos aprender algo novo. <b>Toque em cada cartão</b> para ver como podemos transformá-las:" },

      { type:"flip", cards:[
          { lab:"Pensamento limitante", ph:"“Too difficult”", tr:"Muito difícil",
            backLab:"Ressignificando", backPh:"Cria uma barreira antes mesmo de tentar.", backTr:"Dê o primeiro passo pequeno — a dificuldade diminui." },
          { lab:"Pensamento limitante", ph:"“Too complicated”", tr:"Muito complicado",
            backLab:"Ressignificando", backPh:"A complexidade só existe quando não dividimos.", backTr:"Quebre em passos menores e tudo fica possível." },
          { lab:"Pensamento limitante", ph:"“I can't do it”", tr:"Eu não consigo",
            backLab:"O poder do “ainda”", backPh:"“Eu não consigo... ainda.”", backTr:"A palavra “ainda” transforma tudo." }
        ]
      },

      { type:"callout", variant:"tip", icon:"💡", title:"O primeiro passo",
        text:"Reconhecer esses padrões de pensamento é o primeiro passo para quebrá-los. E só você pode fazer isso por você mesmo(a)." },

      // ---------- REFLECTION CLASS ----------
      { type:"image", src:"https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1200&q=70&auto=format&fit=crop",
        alt:"Caneta escrevendo em um caderno", caption:"Escrever ajuda a enxergar — e a transformar — seus pensamentos." },

      { type:"write", title:"Class · Reflection — Aula · Reflexão",
        hint:"Diga algumas frases e palavras que vieram à sua mente ou que você já ouviu. Exemplos: “This is not for me / Isso não é pra mim” · “I am too old / Eu sou muito velho(a)”.",
        prompts:[
          { q:"Sua vez", sub:"Escreva agora 2–3 pensamentos que você já teve sobre aprender inglês.", ph:"Escreva aqui, sem filtro..." }
        ]
      },

      // ---------- REFRAMING ----------
      { type:"text", eyebrow:"Ressignificando", title:"Podemos substituir por...",
        html:"Toda semente limitante pode ser trocada por uma que te leva ao alvo." },

      { type:"reframe",
        before:{ lab:"Antes", ph:"“I can't do it / Isso não é pra mim.”" },
        after:{ lab:"Depois", ph:"“This is challenging for me, but I know I can hit the target.”" }
      },
      { type:"bi", en:"Whatever you put in your mind and determine, you will hit the target.",
        pt:"Tudo aquilo que você coloca na sua mente e determina, você alcança." },

      { type:"callout", variant:"tip", icon:"🧠", title:"Dica · Tip",
        text:"Always learn and study how your mind works. — Sempre aprenda e estude como a sua mente funciona." },

      // ---------- BEWARE OF PARALYZING ----------
      { type:"text", eyebrow:"Cuidado com o que paralisa", title:"Beware of what paralyzes you",
        html:"Duas coisas costumam nos travar: a <b>incerteza / indecisão</b> e o <b>medo da crítica</b> (“o que vão pensar de mim?”). Veja como isso aparece no dia a dia:" },

      { type:"image", src:"https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1200&q=70&auto=format&fit=crop",
        alt:"Pessoa se preparando para levantar peso na academia", caption:"A ação constrói confiança — especialmente nos dias em que bate a dúvida." },

      { type:"steps", title:"Exemplo prático: a academia", items:[
          { h:"A decisão", p:"“Eu decidi ir à academia 4 vezes por semana.” Uma meta clara e específica." },
          { h:"O despertar da dúvida", p:"Você acorda, está um pouco frio e os pensamentos começam: “Será que eu vou? Estou com uma leve dor de cabeça...”" },
          { h:"A escolha", p:"Deixar as incertezas vencerem — ou agir conforme você já combinou consigo mesmo(a). A ação constrói confiança. Quando você volta atrás da sua própria palavra, o que acha que acontece?" }
        ]
      },

      { type:"callout", variant:"important", icon:"❤️", title:"Importante",
        text:"Se você realmente estiver doente, claro que deve se cuidar ou ir ao médico. Mas aprenda a diferenciar a sua mente querendo poupar energia temporária de um problema real de saúde." },

      // ---------- LEI 2 ----------
      { type:"text", eyebrow:"Lei #2", title:"Alvo · Target",
        html:"<i>Law number two: Target.</i> Sua mente vai focar naquilo que ela enfatiza, pensa e presta mais atenção. É um princípio da neurociência: <b>aquilo em que você se concentra cresce e se fortalece.</b>" },

      { type:"image", src:"https://images.unsplash.com/photo-1504192010706-dd7f569ee2be?w=1200&q=70&auto=format&fit=crop",
        alt:"Um único ponto de luz brilhante no escuro", caption:"Aquilo em que você foca cresce e se fortalece. Onde está a sua atenção?" },

      { type:"steps", title:"Três forças que moldam o seu alvo", items:[
          { h:"Atenção", p:"Onde você direciona seu olhar mental (pensamento) determina suas ações." },
          { h:"Pensamento", p:"Pensamentos repetidos criam caminhos neurais mais fortes." },
          { h:"Ênfase", p:"O que você valoriza e enfatiza molda a sua experiência diária." }
        ]
      },

      { type:"quiz", q:"Segundo a Lei #2, no que a sua mente vai focar?",
        options:[
          "Naquilo que ela enfatiza, pensa e presta mais atenção",
          "Apenas em coisas negativas, automaticamente",
          "Em nada — o foco não pode ser treinado"
        ], answer:0,
        explain:"Isso mesmo! Você escolhe conscientemente onde colocar seu foco. A pergunta é: você está mirando no alvo certo?" },

      // ---------- DICAS DE ESTUDO ----------
      { type:"text", eyebrow:"Dicas de estudo", title:"Técnicas comprovadas pela ciência",
        html:"Aplique estas técnicas para maximizar sua retenção e progresso. <b>Toque em cada uma</b> para abrir:" },

      { type:"image", src:"https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=1200&q=70&auto=format&fit=crop",
        alt:"Livros abertos e um caderno de anotações sobre a mesa", caption:"Pequenas técnicas de estudo, no seu ritmo, fazem uma grande diferença." },

      { type:"acc", items:[
          { num:"01", head:"Repetição Espaçada",
            body:"Revise o conteúdo em intervalos crescentes para mover a informação da memória de curto prazo para a de longo prazo:<div class='spaced-flow'><span>3 horas</span><span class='ar'>→</span><span>24 horas</span><span class='ar'>→</span><span>3 dias</span><span class='ar'>→</span><span>7 dias</span></div>" },
          { num:"02", head:"Gerar Perguntas",
            body:"Crie perguntas a partir das suas anotações e se autoavalie regularmente. O ato de <b>recuperar</b> a informação fortalece a memória muito mais do que apenas reler." },
          { num:"03", head:"Usar Flashcards",
            body:"Flashcards são ferramentas poderosas para prática ativa e repetição espaçada. Use aplicativos ou cartões físicos — e lembre: nesta própria aula você já tem flashcards mais abaixo. 👇" },
          { num:"04", head:"Ensinar Outras Pessoas",
            body:"Quando você ensina, aprende duas vezes. Explique os conceitos para amigos, familiares — ou até para você mesmo(a) em voz alta." }
        ]
      },

      // ---------- VOCAB FLASHCARDS ----------
      { type:"vocab", title:"Flashcards da semana", sub:"Toque para virar e revisar as frases-chave.",
        items:[
          { en:"Imagine yourself already talking.", pt:"Imagine-se já falando." },
          { en:"Beware of seeds of fear and doubt.", pt:"Cuidado com sementes de medo e dúvida." },
          { en:"I can't do it... yet.", pt:"Eu não consigo... ainda." },
          { en:"This is challenging, but I can hit the target.", pt:"Isso é desafiador, mas posso atingir o alvo." },
          { en:"Your mind targets what it focuses on.", pt:"Sua mente foca naquilo a que presta atenção." },
          { en:"Learning is about consistency, not perfection.", pt:"Aprender é sobre constância, não perfeição." }
        ]
      },

      // ---------- EXTRA REFLECTION ----------
      { type:"text", eyebrow:"Reflexão extra", title:"Para levar com você",
        html:"Duas ideias para guardar até a próxima aula." },

      { type:"bigquote", en:"Learning English is not about perfection, it is about consistency.",
        pt:"Aprender inglês não é sobre perfeição, é sobre constância." },

      { type:"bigquote", en:"You don't need confidence to start. You gain confidence by starting.",
        pt:"Você não precisa de confiança para começar — você ganha confiança começando." },

      { type:"image", src:"https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=1200&q=70&auto=format&fit=crop",
        alt:"Uma árvore forte e tranquila em um campo aberto", caption:"Da semente à árvore: tudo começa com constância." },

      { type:"text", title:"Você já deu o primeiro passo",
        html:"Cada passo que você dá, por menor que seja, te aproxima do seu objetivo. A jornada de mil milhas começa com um único passo — e você já deu esse passo ao estar aqui. 🌱" }
    ]
  }
];
