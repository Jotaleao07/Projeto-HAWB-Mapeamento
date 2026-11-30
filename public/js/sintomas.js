document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(".sintoma-card");
    const btnAnalisar = document.getElementById("btnAnalisar");
    const statusEmergencia = document.getElementById("statusEmergencia");
    const statusUpa = document.getElementById("statusUpa");
    const statusUbs = document.getElementById("statusUbs");

    cards.forEach(card => {
        const checkbox = card.querySelector("input[type='checkbox']");
        checkbox.addEventListener("change", () => {
            card.classList.toggle("selected-active", checkbox.checked);
        });
    });

    btnAnalisar.addEventListener("click", () => {
        statusEmergencia.style.display = "none";
        statusUpa.style.display = "none";
        statusUbs.style.display = "none";
        const selecionados = document.querySelectorAll(".sintoma-card input:checked");
        if (selecionados.length === 0) {
            alert("Por favor, selecione ao menos um sintoma para análise.");
            return;
        }
        let maiorGravidade = "ubs";
        selecionados.forEach(input => {
            const severidade = input.closest(".sintoma-card").getAttribute("data-severity");
            if (severidade === "emergência") maiorGravidade = "emergência";
            else if (severidade === "upa" && maiorGravidade !== "emergência") maiorGravidade = "upa";
        });
        const alvo = maiorGravidade === "emergência" ? statusEmergencia
                   : maiorGravidade === "upa" ? statusUpa : statusUbs;
        alvo.style.display = "block";
        alvo.scrollIntoView({ behavior: "smooth" });
    });

    // ------------------ BUSCA AMPLA POR DESCRIÇÃO LIVRE ------------------
    const campo = document.getElementById("descricaoSintoma");
    const btnBuscar = document.getElementById("btnBuscarSintoma");
    const resultado = document.getElementById("resultadoBusca");

    // Cada regra: termos (muitos sinônimos), descrição, nível, destino e vídeo.
    // A ordem prioriza os casos mais graves.
    const regras = [
        // ---------- EMERGÊNCIA ----------
        { termos: ["dor no peito", "dor peito", "aperto no peito", "infarto", "coração acelerado", "palpitação", "peito"],
          titulo: "Possível problema cardíaco", descricao: "Dor ou aperto no peito, principalmente com falta de ar, suor frio ou irradiação para o braço, pode indicar emergência cardíaca.",
          nivel: "grave", destino: "samu", videoId: "Y3RvNb9ioCQ", videoTitulo: "SAMU 192: o que fazer em caso de dor no peito (Ministério da Saúde)" },
        { termos: ["falta de ar", "dificuldade para respirar", "não consigo respirar", "sufocando", "respirar", "asma"],
          titulo: "Dificuldade respiratória", descricao: "Falta de ar intensa pode estar ligada a crises de asma, pneumonia ou outras condições que exigem atendimento imediato.",
          nivel: "grave", destino: "samu", videoId: "_astzJ-IAiw", videoTitulo: "SAMU 192: o que fazer em caso de parada cardíaca (Ministério da Saúde)" },
        { termos: ["desmaio", "perdi a consciência", "desacordei", "convulsão", "convulsionando"],
          titulo: "Perda de consciência ou convulsão", descricao: "Desmaio ou convulsão requer atendimento de urgência para identificar a causa e evitar complicações.",
          nivel: "grave", destino: "samu", videoId: "DC7w3DFfPW8", videoTitulo: "SAMU 192: o que fazer em caso de convulsão (Ministério da Saúde)" },
        { termos: ["avc", "fala arrastada", "boca torta", "fraqueza de um lado", "não consigo falar", "derrame"],
          titulo: "Sinais de AVC", descricao: "Fala arrastada, boca torta ou fraqueza de um lado do corpo são sinais de alerta para AVC. Cada minuto conta.",
          nivel: "grave", destino: "samu", videoId: "SDkZB4nkVO0", videoTitulo: "SAMU 192: como reconhecer os sinais de AVC (Ministério da Saúde)" },
        { termos: ["sangramento", "sangue", "corte profundo", "ferimento aberto", "hemorragia"],
          titulo: "Sangramento intenso", descricao: "Sangramento que não para com pressão precisa de atendimento imediato para controlar a perda de sangue.",
          nivel: "grave", destino: "samu", videoId: "e-7MIWyNOqQ", videoTitulo: "SAMU 192: o que fazer em caso de sangramento (Ministério da Saúde)" },
        { termos: ["engasgo", "engasgou", "sufocando com comida", "heimlich"],
          titulo: "Engasgo", descricao: "Engasgo pode obstruir a via aérea. A manobra correta pode salvar vidas enquanto o socorro chega.",
          nivel: "grave", destino: "samu", videoId: "PyMq2iDMEkI", videoTitulo: "SAMU 192: manobra de Heimlich para adulto engasgado (Ministério da Saúde)" },
        { termos: ["picada de cobra", "picada de escorpião", "animal peçonhento", "aranha", "bicho peçonhento"],
          titulo: "Picada de animal peçonhento", descricao: "Picadas de cobras, escorpiões e aranhas precisam de atendimento urgente e identificação do animal.",
          nivel: "grave", destino: "samu", videoId: "Kap1J6d5TKI", videoTitulo: "SAMU 192: o que fazer em caso de picada de cobra (Ministério da Saúde)" },
        { termos: ["intoxicação", "envenenamento", "tomou remédio errado", "ingeriu", "veneno"],
          titulo: "Intoxicação ou envenenamento", descricao: "Ingestão de substâncias tóxicas ou remédios em excesso exige atendimento imediato e orientação do SAMU.",
          nivel: "grave", destino: "samu", videoId: "1StNbHQGtQE", videoTitulo: "SAMU 192: o que fazer em caso de intoxicação (Ministério da Saúde)" },
        // Dor no testículo/saco: torção testicular é emergência
        { termos: ["dor no saco", "dor no testículo", "dor nos testículos", "dor testicular", "saco", "testículo", "testiculos", "bola", "escroto"],
          titulo: "Dor testicular ou no saco", descricao: "Dor forte e repentina no testículo pode ser uma torção testicular, uma emergência que exige atendimento imediato para salvar o órgão. Mesmo dores leves persistentes precisam de avaliação médica urgente.",
          nivel: "grave", destino: "samu", videoId: "Iq-_kMjHYD8", videoTitulo: "Torção testicular: por que agir rápido é essencial" },
        { termos: ["dor abdominal intensa", "barriga muito dolorida", "dor forte na barriga", "apendicite", "peritonite"],
          titulo: "Dor abdominal intensa", descricao: "Dor forte e persistente na barriga pode indicar apendicite ou outra emergência abdominal e precisa de avaliação imediata.",
          nivel: "grave", destino: "samu", videoId: "L-aZHQFRdSo", videoTitulo: "Dor abdominal: quando procurar a emergência" },

        // ---------- MÉDIO (UPA) ----------
        { termos: ["febre alta", "febre", "temperatura alta", "calor", "suando"],
          titulo: "Febre alta persistente", descricao: "Febre alta que não melhora pode indicar infecção e precisa de avaliação médica em unidade de urgência.",
          nivel: "medio", destino: "upa", videoId: "NCcNau71C20", videoTitulo: "Como diferenciar dengue, gripe, resfriado e rinite" },
        { termos: ["fratura", "osso quebrado", "torção forte", "trauma", "quedas", "bati o joelho", "torci o tornozelo", "dedo quebrado"],
          titulo: "Possível fratura ou trauma", descricao: "Dor intensa após queda ou trauma, com inchaço ou dificuldade de movimentar, deve ser avaliada com exames de imagem.",
          nivel: "medio", destino: "upa", videoId: "SkpPlD_SaIc", videoTitulo: "Dor intensa persistente: quando procurar atendimento" },
        { termos: ["vômito", "vomitando", "enjoo", "náusea", "diarreia", "estômago"],
          titulo: "Vômitos ou problemas digestivos", descricao: "Vômitos persistentes podem causar desidratação. Se não melhorarem, procure uma UPA para receber hidratação e medicação.",
          nivel: "medio", destino: "upa", videoId: "NCcNau71C20", videoTitulo: "Como diferenciar dengue, gripe, resfriado e rinite" },
        { termos: ["dor na barriga", "dor de barriga", "dor abdominal", "barriga", "estômago", "cólica"],
          titulo: "Dor abdominal", descricao: "Dor na barriga pode ter causas como gases, infecção ou apendicite. Se for intensa ou persistente, procure uma UPA para exames.",
          nivel: "medio", destino: "upa", videoId: "u0t7wQAmDg8", videoTitulo: "Dor abdominal: quando é preocupante?" },
        { termos: ["dor nas costas", "dor na coluna", "lombalgia", "costas"],
          titulo: "Dor nas costas", descricao: "Dor nas costas pode vir de esforço muscular, má postura ou problemas na coluna. Se for intensa ou acompanhada de febre, procure uma UPA.",
          nivel: "medio", destino: "upa", videoId: "jT7xd1TuS-c", videoTitulo: "Estou com dor: como saber se é grave?" },
        { termos: ["dor no braço", "dor na perna", "dor no joelho", "dor no pé", "dor na mão", "dor no ombro", "dor no cotovelo", "dor no tornozelo", "membro", "braço", "perna"],
          titulo: "Dor em braço ou perna", descricao: "Dor em membros pode vir de esforço, torção, inflamação ou problemas circulatórios. Se houver inchaço, vermelhidão ou calor, procure uma UPA para avaliação.",
          nivel: "medio", destino: "upa", videoId: "jT7xd1TuS-c", videoTitulo: "Estou com dor: como saber se é grave?" },
        { termos: ["olho", "olhos", "vista", "arde no olho", "olho ardendo", "olho vermelho", "conjuntivite", "não enxergo", "visão", "olho seco", "areia nos olhos"],
          titulo: "Desconforto ocular", descricao: "Ardência, vermelhidão ou coceira nos olhos podem indicar conjuntivite, olho seco ou irritação. Se houver dor forte ou perda de visão, procure atendimento imediato.",
          nivel: "medio", destino: "upa", videoId: "mg8jGMlXhac", videoTitulo: "Olho vermelho: o que pode ser e quando procurar ajuda urgente" },
        { termos: ["ouvido", "orelha", "zumbido", "ouvido entupido", "dor de ouvido", "chiado no ouvido"],
          titulo: "Desconforto no ouvido", descricao: "Dor, zumbido ou sensação de ouvido entupido podem vir de infecção, cera ou problemas auditivos. Uma avaliação médica define o tratamento.",
          nivel: "medio", destino: "upa", videoId: "DTxtjxgytFc", videoTitulo: "Como aliviar e tratar a dor de ouvido" },
        { termos: ["garganta", "amígdala", "amigdala", "dor de garganta", "disfagia", "engolir"],
          titulo: "Dor de garganta", descricao: "Dor de garganta ou dificuldade para engolir podem indicar infecção. Se houver febre alta ou dificuldade respiratória, procure atendimento urgente.",
          nivel: "medio", destino: "upa", videoId: "t-VP-lyIzFc", videoTitulo: "Dor de garganta, sinusite e zumbido: quando avaliar" },
        { termos: ["dente", "gengiva", "cárie", "carie", "molar", "dentista"],
          titulo: "Dor de dente ou gengiva", descricao: "Dor de dente ou gengiva inflamada precisa de avaliação odontológica. Se houver inchaço no rosto ou febre, procure uma UPA.",
          nivel: "medio", destino: "upa", videoId: "jT7xd1TuS-c", videoTitulo: "Estou com dor: como saber se é grave?" },
        { termos: ["pele", "mancha", "coceira", "alergia", "erupção", "erupcao", "vermelhidão", "vermelhao", "ferida"],
          titulo: "Problema de pele", descricao: "Manchas, coceira ou feridas na pele podem ser alergia ou infecção. Agende uma consulta para identificar a causa e receber o tratamento adequado.",
          nivel: "basico", destino: "ubs", videoId: "jT7xd1TuS-c", videoTitulo: "Estou com dor: como saber se é grave?" },
        { termos: ["dor no pênis", "dor no penis", "dor no membro", "ardor ao urinar", "urina com sangue", "infecção urinária"],
          titulo: "Dor urinária ou no pênis", descricao: "Ardor ao urinar, dor no pênis ou urina com sangue podem indicar infecção urinária ou outra condição que precisa de exames e tratamento.",
          nivel: "medio", destino: "upa", videoId: "MSmRdeD8XRg", videoTitulo: "Tipos de dor no testículo e no pênis: o que podem significar" },

        // ---------- BÁSICO (UBS) ----------
        { termos: ["dor de cabeça", "cabeça", "enxaqueca", "tontura"],
          titulo: "Dor de cabeça", descricao: "Dor de cabeça frequente pode ter várias causas, como enxaqueca, tensão ou problemas de visão. Uma consulta avalia o quadro.",
          nivel: "basico", destino: "ubs", videoId: "2ne5xJ9uZTw", videoTitulo: "Quando a dor de cabeça é grave?" },
        { termos: ["resfriado", "gripe", "tosse", "nariz", "coriza", "garganta"],
          titulo: "Sintomas gripais", descricao: "Tosse, coriza e dor de garganta são sintomas comuns de resfriado. Em geral bastam repouso, hidratação e acompanhamento na UBS.",
          nivel: "basico", destino: "ubs", videoId: "EYfNQSCjVG0", videoTitulo: "Gripe ou resfriado: como diferenciar pelos sintomas" },
        { termos: ["consulta", "rotina", "check-up", "vacina", "exame", "acompanhamento", "pressão alta", "diabetes"],
          titulo: "Cuidado de rotina", descricao: "Consultas de rotina, vacinas e acompanhamento de doenças crônicas são feitos na UBS, a porta de entrada do SUS.",
          nivel: "basico", destino: "ubs", videoId: "NCcNau71C20", videoTitulo: "Como diferenciar dengue, gripe, resfriado e rinite" },
        { termos: ["dor leve", "dorzinha", "mal estar", "cansaço", "tired", "dormi mal"],
          titulo: "Desconforto leve", descricao: "Dor leve e cansaço, sem outros sintomas, costumam melhorar com repouso. Se persistirem, agende uma consulta na UBS.",
          nivel: "basico", destino: "ubs", videoId: "jT7xd1TuS-c", videoTitulo: "Estou com dor: como saber se é grave?" }
    ];

    function normalizar(texto) {
        return String(texto).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    }

    // Casamento por palavra inteira: evita que "dor no pé" case com "dor no penis".
    function contemTermo(norm, termo) {
        const t = normalizar(termo).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        return new RegExp("(^|[^a-z0-9])" + t + "([^a-z0-9]|$)").test(norm);
    }

    // Procura a regra mais adequada. Primeiro casamento por termo;
    // se não houver, tenta padrões genéricos como "dor em <região>".
    function analisarDescricao(texto) {
        const norm = normalizar(texto);
        for (const regra of regras) {
            for (const termo of regra.termos) {
                if (contemTermo(norm, termo)) return regra;
            }
        }
        // Padrão amplo: "dor" seguido de região do corpo -> regra específica
        const regioes = [
            { chaves: ["olho", "olhos", "vista", "visão", "visao"], titulo: "Desconforto ocular" },
            { chaves: ["ouvido", "orelha", "zumbido"], titulo: "Desconforto no ouvido" },
            { chaves: ["garganta", "amígdala", "amigdala"], titulo: "Dor de garganta" },
            { chaves: ["dente", "gengiva", "cárie", "carie"], titulo: "Dor de dente ou gengiva" },
            { chaves: ["pele", "mancha", "coceira", "alergia"], titulo: "Problema de pele" },
            { chaves: ["peito"], titulo: "Possível problema cardíaco" },
            { chaves: ["saco", "testículo", "testiculo", "escroto", "bola"], titulo: "Dor testicular ou no saco" },
            { chaves: ["pênis", "penis", "membro", "urina", "urinar"], titulo: "Dor urinária ou no pênis" },
            { chaves: ["barriga", "abdomen", "abdômen", "estômago", "estomago", "cólica", "colica"], titulo: "Dor abdominal" },
            { chaves: ["costas", "coluna", "lombar"], titulo: "Dor nas costas" },
            { chaves: ["cabeça", "cabeca", "tontura"], titulo: "Dor de cabeça" },
            { chaves: ["braço", "braco", "perna", "joelho", "pé", "pe", "mão", "mao", "ombro", "cotovelo", "tornozelo", "dedo"], titulo: "Dor em braço ou perna" }
        ];
        // Detecta a região mesmo sem a palavra "dor" (ex.: "meu olho arde").
        function regraPorRegiao(textoNorm) {
            for (const regiao of regioes) {
                if (regiao.chaves.some(chave => contemTermo(textoNorm, chave))) {
                    const regra = regras.find(r => r.titulo === regiao.titulo);
                    if (regra) return regra;
                }
            }
            return null;
        }
        const match = norm.match(/dor\s+(?:no|na|nos|nas|em)\s+([a-zà-ÿ]+)/);
        if (match) {
            const porRegiao = regraPorRegiao(match[1]);
            if (porRegiao) return porRegiao;
        }
        // Sensações comuns: se citar uma região do corpo, usa a regra da região.
        const sensacoes = ["arde", "ardendo", "queima", "coça", "cocando", "incha", "inchado", "lateja", "latejando", "formiga", "dorme", "aperto", "pontada", "moi", "doendo", "dói"];
        if (sensacoes.some(s => contemTermo(norm, s))) {
            const porRegiao = regraPorRegiao(norm);
            if (porRegiao) return porRegiao;
        }
        if (norm.includes("dor") || norm.includes("sinto") || norm.includes("estou")) {
            return regras.find(r => r.titulo === "Desconforto leve")
                || { titulo: "Dor relatada", descricao: "Você relatou um desconforto, mas não foi possível identificar a região com precisão.", nivel: "basico", destino: "ubs", videoId: "jT7xd1TuS-c", videoTitulo: "Estou com dor: como saber se é grave?" };
        }
        return null;
    }

    const niveis = {
        grave: { classe: "nivel-grave", titulo: "CASO GRAVE", descricao: "Procure atendimento imediato. Se houver risco de vida, ligue 192 (SAMU).", destino: "SAMU 192 ou pronto-socorro mais próximo", link: window.HAWB_LOCAIS_URL, botao: "Ver unidades próximas" },
        medio: { classe: "nivel-medio", titulo: "CASO MÉDIO", descricao: "Precisa de atendimento urgente, mas sem risco imediato de vida. Procure uma UPA.", destino: "UPA (Unidade de Pronto Atendimento)", link: window.HAWB_LOCAIS_URL, botao: "Ver UPAs próximas" },
        basico: { classe: "nivel-basico", titulo: "CASO BÁSICO", descricao: "Pode ser atendido em consulta de rotina. Agende horário na UBS mais próxima.", destino: "UBS (Unidade Básica de Saúde)", link: window.HAWB_LOCAIS_URL, botao: "Ver UBS próximas" }
    };

    btnBuscar.addEventListener("click", () => {
        const texto = campo.value.trim();
        resultado.innerHTML = "";
        if (texto.length < 5) {
            resultado.innerHTML = '<div class="busca-aviso">Descreva o que você sente com pelo menos 5 caracteres.</div>';
            resultado.style.display = "block";
            return;
        }
        const encontrado = analisarDescricao(texto);
        if (!encontrado) {
            resultado.innerHTML = `
                <div class="busca-resultado nivel-desconhecido">
                    <div class="busca-topo"><span class="busca-nivel">SEM CLASSIFICAÇÃO</span><h3>Não conseguimos identificar o sintoma</h3></div>
                    <div class="busca-corpo">
                        <p>Não identificamos sua descrição. Tente escrever de outra forma, por exemplo: "dor na perna", "estou com febre" ou "dor de cabeça".</p>
                        <p class="busca-destaque">Importante: esta ferramenta é informativa e não substitui uma consulta. Se você estiver passando por uma emergência, ligue 192.</p>
                        <a href="${window.HAWB_LOCAIS_URL}" class="busca-link">Ver unidades de saúde próximas</a>
                    </div>
                </div>`;
            resultado.style.display = "block";
            return;
        }
        const info = niveis[encontrado.nivel];
        resultado.innerHTML = `
            <div class="busca-resultado ${info.classe}">
                <div class="busca-topo">
                    <span class="busca-nivel">${info.titulo}</span>
                    <h3>${encontrado.titulo}</h3>
                </div>
                <div class="busca-corpo">
                    <p class="busca-descricao">${encontrado.descricao}</p>
                    <p class="busca-destaque"><strong>Gravidade:</strong> ${info.descricao}</p>
                    <p class="busca-destino"><strong>Onde procurar atendimento:</strong> ${info.destino}</p>
                    <a href="${info.link}" class="busca-link">${info.botao}</a>
                    <div class="busca-video">
                        <p><strong>Vídeo sobre o assunto:</strong> ${encontrado.videoTitulo}</p>
                        <iframe src="https://www.youtube.com/embed/${encontrado.videoId}" title="${encontrado.videoTitulo}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                    </div>
                    <p class="busca-rodape">Aviso: esta orientação é automática e informativa. Em caso de dúvida ou emergência, procure um profissional ou ligue 192.</p>
                </div>
            </div>`;
        resultado.style.display = "block";
        resultado.scrollIntoView({ behavior: "smooth", block: "start" });
    });
});
