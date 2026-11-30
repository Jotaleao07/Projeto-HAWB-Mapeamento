@extends('layouts.app')

@section('title', 'HAWB - O melhor mapeamento de saúde')
@section('styles')
    {{-- v= filemtime: muda a URL a cada deploy, o navegador nunca usa CSS antigo em cache --}}
    <link rel="stylesheet" href="{{ asset('css/inicio.css') }}?v={{ @filemtime(public_path('css/inicio.css')) }}">
@endsection

@section('content')
    <section class="hero-section">
        <div class="hero-text">
            <h1>Sua saúde vira nossa obrigação também!</h1>
            <p>Encontre rapidamente o atendimento médico adequado para você. Localize UPAs, UBS e especialistas na sua região.</p>
            <button class="btn-cta" id="btnComecar">Começar Agora &rarr;</button>
        </div>
        <div class="hero-image-box">
            <img src="{{ asset('img/Captura de tela 2026-05-14 074341.png') }}" alt="Médica apontando para o texto" class="doctor-img-female">
        </div>
    </section>

    <section class="about-section">
        <div class="about-image-box">
            <div class="stamp-logo"></div>
            <img src="{{ asset('img/Captura de tela 2026-05-14 074126.png') }}" alt="Médico sorrindo com prancheta" class="doctor-img-male">
        </div>
        <div class="about-text">
            <h2>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#009639" stroke-width="2">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                    <polyline points="14 2 14 8 20 8"></polyline>
                    <line x1="16" y1="13" x2="8" y2="13"></line>
                    <line x1="16" y1="17" x2="8" y2="17"></line>
                    <polyline points="10 9 9 9 8 9"></polyline>
                </svg>
                Sobre o HAWB
            </h2>
            <p>O HAWB nasceu para levar informação de saúde até quem precisa, com rapidez e clareza. Em poucos cliques você encontra UPAs e UBS próximas, entende o que cada sintoma pode significar, encontra especialistas e conversa com médicos de forma segura.</p>
            <p>Tudo em um só lugar: análise de sintomas, localização de unidades, informações sobre especialidades e orientações confiáveis. Seus dados são protegidos, o acesso é controlado e as informações médicas publicadas têm caráter informativo, nunca substituindo a orientação de um profissional.</p>
            <p class="sub-text">Desenvolvido para servir a comunidade da Bahia, especialmente em Salvador, Camaçari, Lauro de Freitas e Dias d'Ávila.</p>
        </div>
    </section>

    <section class="about-section inverted">
        <div class="about-image-box">
            <img src="{{ asset('img/area-saude.jpg') }}" alt="Agente comunitária de saúde em visita domiciliar" class="doctor-img-male">
        </div>
        <div class="about-text">
            <h2>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#009639" stroke-width="2">
                    <circle cx="12" cy="12" r="9"></circle>
                    <path d="M12 8v8M8 12h8"></path>
                </svg>
                A área de saúde
            </h2>
            <p>A área de saúde é o conjunto de serviços, profissionais e instituições dedicados a cuidar das pessoas, desde a prevenção de doenças até o tratamento, a reabilitação e o acompanhamento de condições crônicas. Hospitais, postos de saúde, laboratórios, farmácias e equipes de emergência fazem parte dela, com médicos, enfermeiros, dentistas, farmacêuticos e agentes comunitários trabalhando em conjunto.</p>
            <p>No Brasil, a saúde pública é organizada pelo SUS (Sistema Único de Saúde), gratuito e acessível a todos. O sistema funciona em níveis: a atenção primária cuida do dia a dia e da prevenção, os especialistas e hospitais atendem casos mais complexos e a linha de urgência resolve os imprevistos. É justamente isso que o HAWB ajuda você a encontrar.</p>
            <p class="sub-text">Entender como a área de saúde funciona é o primeiro passo para saber onde procurar atendimento em cada situação.</p>
        </div>
    </section>

    <section class="about-section upa-ubs-section">
        <div class="about-image-box upa-ubs-grid">
            <figure>
                <img src="{{ asset('img/upa.jpg') }}" alt="Fachada de UPA, Unidade de Pronto Atendimento">
                <figcaption>UPA, pronto atendimento 24 horas</figcaption>
            </figure>
            <figure>
                <img src="{{ asset('img/ubs.jpg') }}" alt="Fachada de UBS, Unidade Básica de Saúde">
                <figcaption>UBS, atenção básica e prevenção</figcaption>
            </figure>
        </div>
        <div class="about-text">
            <h2>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#009639" stroke-width="2">
                    <circle cx="12" cy="12" r="9"></circle>
                    <polyline points="12 7 12 12 15.5 14"></polyline>
                </svg>
                UPA e UBS: qual a diferença?
            </h2>
            <p>As duas são unidades do SUS, o atendimento é gratuito e ambas cuidam da população, mas atendem momentos diferentes. Saiba quando ir para cada uma:</p>
            <p><strong>UBS (Unidade Básica de Saúde)</strong> é a porta de entrada do SUS. Atende em horário comercial os casos do dia a dia: consultas de rotina, vacinas, exames básicos, pré-natal, acompanhamento de doenças crônicas (como hipertensão e diabetes) e cuidados da saúde da família.</p>
            <p><strong>UPA (Unidade de Pronto Atendimento)</strong> funciona 24 horas e recebe as urgências que precisam de atenção rápida, mas sem risco imediato de vida: febre alta, cortes, fraturas e dores intensas. A equipe avalia, faz exames e dá o primeiro tratamento; se o caso for grave, encaminha para o hospital.</p>
            <p class="sub-text">Resumo: a UBS cuida do que é sempre, a UPA cuida do que não pode esperar. Em caso de risco de vida, ligue 192 (Samu) ou vá ao hospital mais próximo.</p>
        </div>
    </section>

    <section class="mission-section">
        <h2>Nossa Missão</h2>
        <p>Democratizar o acesso à informação sobre saúde pública, oferecendo uma ferramenta intuitiva que orienta os cidadãos sobre onde buscar atendimento médico, especialistas disponíveis e como agendar consultas na região metropolitana de Salvador.</p>
    </section>

    <section class="quote-container">
        <div class="quote-left">
            <div class="title-with-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#009639" stroke-width="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
                <h3>Saúde para todos</h3>
            </div>
            <p class="italic-quote">"Cuidar da saúde é um direito de todos e um compromisso nosso."</p>
            <p class="small-desc">Acreditamos que o acesso à informação de qualidade sobre saúde pública transforma vidas e fortalece comunidades.</p>
        </div>
        <div class="quote-right-card">
            <div class="card-overlay">
                <div class="card-badge">HAWB</div>
                <p>A medicina é o ponto de encontro entre o rigor da ciência e a profundidade da empatia, onde o conhecimento técnico só atinge sua plenitude quando guiado pelo cuidado humano.</p>
                <div class="card-footer-text">MEDICINA É O MUNDO</div>
            </div>
        </div>
    </section>

    <section class="services-section">
        <h2>Nossos Serviços</h2>
        <p class="services-subtitle">Tudo que você precisa para cuidar da sua saúde em um só lugar</p>

        <div class="services-grid">
            <a class="service-card" href="{{ route('sintomas') }}">
                <div class="card-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="#009639" stroke-width="2">
                        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
                    </svg>
                </div>
                <h3>Análise de Sintomas</h3>
                <p class="btn-action-orange">Identifique onde procurar atendimento baseado nos seus sintomas</p>
            </a>

            <a class="service-card" href="{{ route('locais') }}">
                <div class="card-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="#009639" stroke-width="2">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                        <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                </div>
                <h3>Encontre Locais</h3>
                <p class="btn-action-orange">Veja UPAs e UBS próximas a você com serviços disponíveis</p>
            </a>

            <a class="service-card" href="{{ route('tipos') }}">
                <div class="card-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="#009639" stroke-width="2">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                        <line x1="16" y1="2" x2="16" y2="6"></line>
                        <line x1="8" y1="2" x2="8" y2="6"></line>
                        <line x1="3" y1="10" x2="21" y2="10"></line>
                    </svg>
                </div>
                <h3>Especialidades</h3>
                <p class="btn-action-orange">Encontre médicos especialidades e saiba como agendar</p>
            </a>

            <a class="service-card" href="{{ route('chat.index') }}">
                <div class="card-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="#009639" stroke-width="2">
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                    </svg>
                </div>
                <h3>Chat com Médicos</h3>
                <p class="btn-action-orange">Leia orientações publicadas e converse direto com um médico</p>
            </a>

            <a class="service-card" href="{{ route('contact.show') }}">
                <div class="card-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="#009639" stroke-width="2">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                        <polyline points="22,6 12,13 2,6"></polyline>
                    </svg>
                </div>
                <h3>Fale Conosco</h3>
                <p class="btn-action-orange">Envie sua dúvida, sugestão ou crítica pelo formulário de contato</p>
            </a>
        </div>
    </section>
@endsection

@section('scripts')
    <script src="{{ asset('js/inicio.js') }}"></script>
@endsection
