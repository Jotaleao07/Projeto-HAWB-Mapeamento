document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(".sintoma-card");
    const btnAnalisar = document.getElementById("btnAnalisar");

    const statusEmergencia = document.getElementById("statusEmergencia");
    const statusUpa = document.getElementById("statusUpa");
    const statusUbs = document.getElementById("statusUbs");

    // Efeito Visual: Altera o fundo e borda do bloco ao selecionar
    cards.forEach(card => {
        const checkbox = card.querySelector("input[type='checkbox']");

        checkbox.addEventListener("change", () => {
            if (checkbox.checked) {
                card.classList.add("selected-active");
            } else {
                card.classList.remove("selected-active");
            }
        });
    });

    // Lógica do botão analisador (sintomas marcados)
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
            const card = input.closest(".sintoma-card");
            const severidade = card.getAttribute("data-severity");

            if (severidade === "emergência") {
                maiorGravidade = "emergência";
            } else if (severidade === "upa" && maiorGravidade !== "emergência") {
                maiorGravidade = "upa";
            }
        });

        if (maiorGravidade === "emergência") {
            statusEmergencia.style.display = "block";
            statusEmergencia.scrollIntoView({ behavior: "smooth" });
        } else if (maiorGravidade === "upa") {
            statusUpa.style.display = "block";
            statusUpa.scrollIntoView({ behavior: "smooth" });
        } else {
            statusUbs.style.display = "block";
            statusUbs.scrollIntoView({ behavior: "smooth" });
        }
    });

    // ------------------ NOVA FUNCIONALIDADE: BUSCA POR DESCRIÇÃO LIVRE ------------------
    const campo = document.getElementById("descricaoSintoma");
    const btnBuscar = document.getElementById("btnBuscarSintoma");
    const resultado = document.getElementById("resultadoBusca");

    // Base de conhecimento: termos-chave, descrição, nível, destino e vídeo.
    // Ordem importa: os casos mais graves vêm primeiro.
    const base = [
        {
            termos: ["dor no peito", "dor peito", "aperto no peito", "infarto", "coração acelerado", "palpitação forte", "peito"],
            titulo: "Possível problema cardíaco",
            descricao: "Dor ou aperto no peito, principalmente quando acompanhada de falta de ar, suor frio ou irradiação para o braço, pode indicar uma emergência cardíaca.",
            nivel: "grave",
            destino: "samu",
            videoId: "Y3RvNb9ioCQ",
            videoTitulo: "SAMU 192: o que fazer em caso de dor no peito (Ministério da Saúde)"
        },
        {
            termos: ["falta de ar", "dificuldade para respirar", "não consigo respirar", "sufocando", "respirar"],
            titulo: "Dificuldade respiratória",
            descricao: "Falta de ar intensa pode estar ligada a crises de asma, pneumonia ou outras condições que precisam de avaliação imediata.",
            nivel: "grave",
            destino: "samu",
            videoId: "_astzJ-IAiw",
            videoTitulo: "SAMU 192: o que fazer em caso de parada cardíaca (Ministério da Saúde)"
        },
        {
            termos: ["desmaio", "perdi a consciência", "desacordei", "convulsão"],
            titulo: "Perda de consciência ou convulsão",
            descricao: "Desmaio ou convulsão requer atendimento de urgência para identificar a causa e evitar complicações.",
            nivel: "grave",
            destino: "samu",
            videoId: "DC7w3DFfPW8",
            videoTitulo: "SAMU 192: o que fazer em caso de convulsão (Ministério da Saúde)"
        },
        {
            termos: ["avc", "fala arrastada", "boca torta", "fraqueza de um lado", "não consigo falar"],
            titulo: "Sinais de AVC",
            descricao: "Fala arrastada, boca torta ou fraqueza de um lado do corpo são sinais de alerta para AVC. Cada minuto conta.",
            nivel: "grave",
            destino: "samu",
            videoId: "SDkZB4nkVO0",
            videoTitulo: "SAMU 192: como reconhecer os sinais de AVC (Ministério da Saúde)"
        },
        {
            termos: ["sangramento", "sangue", "corte profundo", "ferimento aberto"],
            titulo: "Sangramento intenso",
            descricao: "Sangramento que não para com pressão precisa de atendimento imediato para controlar a perda de sangue.",
            nivel: "grave",
            destino: "samu",
            videoId: "e-7MIWyNOqQ",
            videoTitulo: "SAMU 192: o que fazer em caso de sangramento (Ministério da Saúde)"
        },
        {
            termos: ["engasgo", "engasgou", "sufocando com comida"],
            titulo: "Engasgo",
            descricao: "Engasgo pode obstruir a via aérea. A manobra correta pode salvar vidas enquanto o socorro chega.",
            nivel: "grave",
            destino: "samu",
            videoId: "PyMq2iDMEkI",
            videoTitulo: "SAMU 192: manobra de Heimlich para adulto engasgado (Ministério da Saúde)"
        },
        {
            termos: ["picada de cobra", "picada de escorpião", "animal peçonhento", "aranha", "bicho peçonhento"],
            titulo: "Picada de animal peçonhento",
            descricao: "Picadas de cobras, escorpiões e aranhas precisam de atendimento urgente e identificação do animal.",
            nivel: "grave",
            destino: "samu",
            videoId: "Kap1J6d5TKI",
            videoTitulo: "SAMU 192: o que fazer em caso de picada de cobra (Ministério da Saúde)"
        },
        {
            termos: ["intoxicação", "envenenamento", "tomou remédio errado", "ingeriu"],
            titulo: "Intoxicação ou envenenamento",
            descricao: "Ingestão de substâncias tóxicas ou remédios em excesso exige atendimento imediato e orientação do SAMU.",
            nivel: "grave",
            destino: "samu",
            videoId: "1StNbHQGtQE",
            videoTitulo: "SAMU 192: o que fazer em caso de intoxicação (Ministério da Saúde)"
        },
        {
            termos: ["febre alta", "febre", "temperatura alta", "calor", "suando"],
            titulo: "Febre alta persistente",
            descricao: "Febre alta que não melhora pode indicar infecção e precisa de avaliação médica em unidade de urgência.",
            nivel: "medio",
            destino: "upa",
            videoId: "NCcNau71C20",
            videoTitulo: "Como diferenciar dengue, gripe, resfriado e rinite"
        },
        {
            termos: ["fratura", "osso quebrado", "torção forte", "trauma", "quedas", "bati o joelho"],
            titulo: "Possível fratura ou trauma",
            descricao: "Dor intensa após queda ou trauma, com inchaço ou dificuldade de movimentar, deve ser avaliada com exames de imagem.",
            nivel: "medio",
            destino: "upa",
            videoId: "1StNbHQGtQE",
            videoTitulo: "SAMU 192: o que fazer em caso de intoxicação (Ministério da Saúde)"
        },
        {
            termos: ["vômito", "vomitando", "enjoo", "náusea", "diarreia", "estômago"],
            titulo: "Vômitos ou problemas digestivos",
            descricao: "Vômitos persistentes podem causar desidratação. Se não melhorarem, procure uma UPA para receber hidratação e medicação.",
            nivel: "medio",
            destino: "upa",
            videoId: "NCcNau71C20",
            videoTitulo: "Como diferenciar dengue, gripe, resfriado e rinite"
        },
        {
            termos: ["dor de cabeça", "cabeça", "enxaqueca", "tontura"],
            titulo: "Dor de cabeça",
            descricao: "Dor de cabeça frequente pode ter várias causas, como enxaqueca, tensão ou problemas de visão. Uma consulta avalia o quadro.",
            nivel: "basico",
            destino: "ubs",
            videoId: "2ne5xJ9uZTw",
            videoTitulo: "Quando a dor de cabeça é grave?"
        },
        {
            termos: ["resfriado", "gripe", "tosse", "nariz", "coriza", "garganta"],
            titulo: "Sintomas gripais",
            descricao: "Tosse, coriza e dor de garganta são sintomas comuns de resfriado. Em geral bastam repouso, hidratação e acompanhamento na UBS.",
            nivel: "basico",
            destino: "ubs",
            videoId: "EYfNQSCjVG0",
            videoTitulo: "Gripe ou resfriado: como diferenciar pelos sintomas"
        },
        {
            termos: ["consulta", "rotina", "check-up", "vacina", "exame", "acompanhamento", "pressão alta", "diabetes"],
            titulo: "Cuidado de rotina",
            descricao: "Consultas de rotina, vacinas e acompanhamento de doenças crônicas são feitos na UBS, a porta de entrada do SUS.",
            nivel: "basico",
            destino: "ubs",
            videoId: "NCcNau71C20",
            videoTitulo: "Como diferenciar dengue, gripe, resfriado e rinite"
        },
        {
            termos: ["dor leve", "dorzinha", "mal estar", "cansaço", "tired"],
            titulo: "Desconforto leve",
            descricao: "Dor leve e cansaço, sem outros sintomas, costumam melhorar com repouso. Se persistirem, agende uma consulta na UBS.",
            nivel: "basico",
            destino: "ubs",
            videoId: "NCcNau71C20",
            videoTitulo: "Como diferenciar dengue, gripe, resfriado e rinite"
        }
    ];

    function normalizar(texto) {
        return texto
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "");
    }

    function analisarDescricao(texto) {
        const textoNorm = normalizar(texto);
        for (const item of base) {
            for (const termo of item.termos) {
                if (textoNorm.includes(normalizar(termo))) {
                    return item;
                }
            }
        }
        return null;
    }

    const niveis = {
        grave: {
            classe: "nivel-grave",
            titulo: "CASO GRAVE",
            descricao: "Procure atendimento imediato. Se houver risco de vida, ligue 192 (SAMU).",
            destino: "SAMU 192 ou pronto-socorro mais próximo",
            link: window.HAWB_LOCAIS_URL,
            botao: "Ver unidades próximas"
        },
        medio: {
            classe: "nivel-medio",
            titulo: "CASO MÉDIO",
            descricao: "Precisa de atendimento urgente, mas sem risco imediato de vida. Procure uma UPA.",
            destino: "UPA (Unidade de Pronto Atendimento)",
            link: window.HAWB_LOCAIS_URL,
            botao: "Ver UPAs próximas"
        },
        basico: {
            classe: "nivel-basico",
            titulo: "CASO BÁSICO",
            descricao: "Pode ser atendido em consulta de rotina. Agende horário na UBS mais próxima.",
            destino: "UBS (Unidade Básica de Saúde)",
            link: window.HAWB_LOCAIS_URL,
            botao: "Ver UBS próximas"
        }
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
                        <p>Não identificamos palavras-chave na sua descrição. Tente usar termos como "dor no peito", "febre", "tosse" ou "dor de cabeça".</p>
                        <p class="busca-destaque">Importante: esta ferramenta é informativa e não substitui uma consulta. Se você estiver passando por uma emergência, ligue 192.</p>
                        <a href="${window.HAWB_LOCAIS_URL}" class="busca-link">Ver unidades de saúde próximas</a>
                    </div>
                </div>`;
            resultado.style.display = "block";
            return;
        }

        const info = niveis[encontrado.nivel];
        const embed = `https://www.youtube.com/embed/${encontrado.videoId}`;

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
                        <iframe src="${embed}" title="${encontrado.videoTitulo}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                    </div>
                    <p class="busca-rodape">Aviso: esta orientação é automática e informativa. Em caso de dúvida ou emergência, procure um profissional ou ligue 192.</p>
                </div>
            </div>`;
        resultado.style.display = "block";
        resultado.scrollIntoView({ behavior: "smooth", block: "start" });
    });
});
