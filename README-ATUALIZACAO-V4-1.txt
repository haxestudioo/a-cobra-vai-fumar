<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
  <meta name="theme-color" content="#101912" />
  <meta name="description" content="A Cobra Vai Fumar | Um filme sobre os brasileiros na Segunda Guerra Mundial. Conheça o projeto e ajude esta história a chegar às telas." />
  <title>A Cobra Vai Fumar | Um Filme Sobre os Brasileiros na Segunda Guerra Mundial</title>
  <link rel="icon" href="assets/logo-feb.webp" type="image/webp" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <div class="grain" aria-hidden="true"></div>
  <div class="progress-line" aria-hidden="true"><span id="scrollProgress"></span></div>

  <header class="site-header" id="topo">
    <a class="brand" href="#topo" aria-label="A Cobra Vai Fumar — início">
      <img src="assets/logo-feb.webp" alt="Emblema A Cobra Vai Fumar" width="52" height="52" />
      <span><strong>A COBRA VAI FUMAR</strong><small>PROJETO CINEMATOGRÁFICO INDEPENDENTE</small></span>
    </a>
    <button class="menu-toggle" id="menuToggle" aria-expanded="false" aria-controls="mainNav">Menu</button>
    <nav class="main-nav" id="mainNav" aria-label="Navegação principal">
      <a href="#teaser">Teaser</a>
      <a href="#por-que">Por que este filme</a>
      <a href="#historias">Histórias</a>
      <a href="#processo">Como estamos fazendo</a>
      <a href="#meta" class="nav-support">Apoie</a>
    </nav>
  </header>

  <main>
    <section class="hero" aria-labelledby="heroTitle">
      <div class="hero-media" aria-hidden="true"></div>
      <div class="hero-vignette" aria-hidden="true"></div>
      <div class="hero-content reveal">
        <div class="eyebrow"><span></span> BRASIL • ITÁLIA • 1944–1945</div>
        <img class="hero-logo" src="assets/logo-feb.webp" alt="Logo A Cobra Vai Fumar" />
        <h1 id="heroTitle">Eles atravessaram o oceano para lutar pela liberdade.<br><em>Agora queremos impedir que suas histórias sejam esquecidas.</em></h1>
        <p>A Cobra Vai Fumar é um projeto cinematográfico independente dedicado a retratar histórias e feitos dos brasileiros que combateram na Itália durante a Segunda Guerra Mundial.</p>
        <div class="hero-actions">
          <a class="btn btn-gold" href="#teaser">▶ Assistir ao teaser</a>
          <a class="btn btn-outline" href="#meta">Apoie o filme</a>
        </div>
        <div class="hero-proof">
          <div><strong>R$ 15.000</strong><span>meta da campanha</span></div>
          <div><strong>25 mil+</strong><span>brasileiros enviados à Itália</span></div>
          <div><strong>1 missão</strong><span>preservar essa memória</span></div>
        </div>
      </div>
      <a href="#teaser" class="scroll-cue" aria-label="Ir para o teaser"><span>ROLE PARA CONHECER</span> ↓</a>
    </section>

    <section class="teaser section" id="teaser" aria-labelledby="teaserTitle">
      <div class="section-kicker reveal" aria-hidden="true"></div>
      <div class="section-head reveal">
        <div>
          <p class="overline">VEJA O QUE ESTAMOS CONSTRUINDO</p>
          <h2 id="teaserTitle">O potencial apoiador precisa <span>ver o filme que prometemos fazer.</span></h2>
        </div>
        <p>O teaser é a peça central da campanha. Ele mostra a escala visual, a atmosfera e o padrão de produção antes mesmo de pedirmos apoio.</p>
      </div>

      <div class="video-stage reveal" id="videoDropZone">
        <video id="campaignVideo" controls playsinline preload="metadata" poster="assets/concept-batalha.webp" aria-label="Vídeo principal da campanha"></video>
        <div class="video-cover" id="videoUploadPanel">
          <button class="play-button" id="chooseVideoButton" type="button" aria-label="Selecionar teaser">▶</button>
          <div>
            <strong>TEASER / TRAILER DA CAMPANHA</strong>
            <p>Toque para escolher um vídeo do seu celular ou computador.</p>
          </div>
          <label class="btn btn-gold compact">Selecionar vídeo<input id="videoInput" type="file" accept="video/*" hidden></label>
          <small>Prévia local nesta versão. No site publicado, conectaremos o vídeo definitivo ou um painel de conteúdo.</small>
        </div>
      </div>
      <div class="teaser-after reveal">
        <p>Este é apenas o começo. Com o financiamento coletivo, poderemos produzir o filme completo.</p>
        <a class="text-link" href="#meta">QUERO AJUDAR A PRODUZIR →</a>
      </div>
    </section>

    <section class="memory-section" id="por-que" aria-labelledby="whyTitle">
      <div class="memory-image" aria-hidden="true"></div>
      <div class="memory-gradient" aria-hidden="true"></div>
      <div class="memory-copy reveal">
        <div class="section-kicker light" aria-hidden="true"></div>
        <h2 id="whyTitle">Uma história brasileira que merece ser <span>lembrada.</span></h2>
        <p class="big-copy">Mais de 25 mil brasileiros atravessaram o Atlântico para combater na Campanha da Itália durante a Segunda Guerra Mundial.</p>
        <p>Décadas depois, muitas das histórias vividas por esses homens permanecem desconhecidas por grande parte do público brasileiro.</p>
        <p><strong>A Cobra Vai Fumar</strong> nasce com o propósito de transformar algumas dessas histórias em cinema e contribuir para preservar essa memória para as próximas gerações.</p>
        <blockquote>Não estamos pedindo ajuda apenas para produzir um filme. Estamos convidando pessoas a preservar uma memória.</blockquote>
      </div>
    </section>

    <section class="stories section" id="historias" aria-labelledby="storiesTitle">
      <div class="section-kicker reveal" aria-hidden="true"></div>
      <div class="section-head reveal">
        <div>
          <p class="overline stories-overline">HISTÓRIA COMO PONTO DE PARTIDA</p>
          <h2 id="storiesTitle">Referências reais. Uma narrativa cinematográfica original. <span>Exemplos e inspiração, não reprodução literal.</span></h2>
        </div>
        <p class="stories-intro">Os episódios abaixo ajudam a mostrar a riqueza humana e histórica da participação brasileira na guerra. Eles funcionam como referências, exemplos e inspiração para o desenvolvimento do filme.</p>
      </div>
      <div class="story-disclaimer reveal">
        <span>NOTA SOBRE AS REFERÊNCIAS</span>
        <p>O roteiro final será uma obra original. As histórias apresentadas aqui são referências históricas e inspiração; não significam que biografias, relatos específicos ou obras de terceiros serão reproduzidos de forma literal ou integral. Essa abordagem preserva a originalidade do projeto e evita reproduzir material protegido de terceiros.</p>
      </div>

      <div class="story-grid">
        <article class="story-card story-a reveal">
          <div class="story-number">01</div>
          <div class="story-body">
            <span>MAX WOLFF</span>
            <h3>A última patrulha</h3>
            <p>Uma história de liderança e risco em uma das fases mais duras da campanha brasileira na Itália.</p>
          </div>
        </article>
        <article class="story-card story-b reveal">
          <div class="story-number">02</div>
          <div class="story-body">
            <span>DANILO MOURA</span>
            <h3>Atrás das linhas inimigas</h3>
            <p>A luta pela sobrevivência de um piloto brasileiro em território controlado pelo inimigo.</p>
          </div>
        </article>
        <article class="story-card story-c reveal">
          <div class="story-number">03</div>
          <div class="story-body">
            <span>FORNOVO DI TARO</span>
            <h3>A grande rendição</h3>
            <p>Um episódio que demonstra a dimensão da participação brasileira na fase final da campanha italiana.</p>
          </div>
        </article>
      </div>
      <p class="section-note stories-note reveal">Estas são referências do universo histórico que inspira o projeto — não uma promessa de adaptação fiel de cada episódio.</p>
    </section>

    <section class="fidelity section" aria-labelledby="fidelityTitle">
      <div class="section-kicker reveal" aria-hidden="true"></div>
      <div class="section-head reveal">
        <div>
          <p class="overline">UMA RECONSTRUÇÃO CUIDADOSA DA HISTÓRIA</p>
          <h2 id="fidelityTitle">Detalhes que fazem o espectador <span>acreditar naquele mundo.</span></h2>
        </div>
        <p>Uniformes, armamentos, veículos, cenários, insígnias e objetos serão desenvolvidos a partir de referências históricas e documentação visual.</p>
      </div>

      <div class="compare-grid">
        <figure class="compare-card historical reveal">
          <div class="compare-label">REFERÊNCIA HISTÓRICA</div>
          <div class="historical-placeholder">
            <span>FOTOGRAFIA HISTÓRICA</span>
            <small>Espaço reservado para imagem de acervo / domínio público</small>
          </div>
          <figcaption>Pesquisa, fotografias, documentos e material de época orientam o desenvolvimento visual.</figcaption>
        </figure>
        <figure class="compare-card reveal">
          <div class="compare-label">NOSSA RECONSTRUÇÃO</div>
          <img src="assets/concept-batalha.webp" alt="Reconstrução cinematográfica conceitual da campanha da FEB" loading="lazy" />
          <figcaption>O objetivo não é apenas ilustrar o passado, mas construir uma experiência cinematográfica coerente com ele.</figcaption>
        </figure>
      </div>

      <div class="detail-chips reveal" aria-label="Elementos de fidelidade">
        <span>Uniformes</span><span>Armamentos</span><span>Veículos</span><span>Cenários</span><span>Insígnias</span><span>Objetos de cena</span>
      </div>
    </section>

    <section class="process" id="processo" aria-labelledby="processTitle">
      <div class="process-inner section">
        <div class="section-kicker light reveal" aria-hidden="true"></div>
        <div class="section-head reveal">
          <div>
            <p class="overline light-text">UMA NOVA FORMA DE PRODUZIR CINEMA INDEPENDENTE</p>
            <h2 id="processTitle">Tecnologia como ferramenta. <span>Direção como essência.</span></h2>
          </div>
          <p>A Cobra Vai Fumar foi pensado como uma produção híbrida: pesquisa histórica, direção, cenas gravadas, criação visual, edição, desenho de som e ferramentas de inteligência artificial trabalham juntas para tornar viável uma escala que normalmente exigiria uma estrutura muito maior.</p>
        </div>

        <div class="pipeline">
          <div class="pipe-step reveal"><b>01</b><strong>Referência histórica</strong><span>Pesquisa e documentação</span></div>
          <div class="pipe-arrow">→</div>
          <div class="pipe-step reveal"><b>02</b><strong>Desenvolvimento visual</strong><span>Personagem, objeto e cenário</span></div>
          <div class="pipe-arrow">→</div>
          <div class="pipe-step reveal"><b>03</b><strong>Geração cinematográfica</strong><span>Direção de cena e movimento</span></div>
          <div class="pipe-arrow">→</div>
          <div class="pipe-step reveal"><b>04</b><strong>Pós-produção</strong><span>Montagem, áudio e acabamento</span></div>
          <div class="pipe-arrow">→</div>
          <div class="pipe-step reveal"><b>05</b><strong>Cena final</strong><span>Imagem pronta para o filme</span></div>
        </div>

        <div class="process-showcase reveal">
          <img src="assets/concept-p47.webp" alt="Cena conceitual com P-47 brasileiro" loading="lazy" />
          <div>
            <span>IA COMO EFEITO VISUAL, NÃO COMO SUBSTITUTA DO FILME.</span>
            <h3>A intenção é usar inteligência artificial principalmente em cenas de ação, criação ou expansão de cenários e situações que, em uma produção tradicional, dependeriam de CGI.</h3>
          </div>
        </div>

        <div class="hybrid-production reveal">
          <div class="hybrid-icon" aria-hidden="true">◉</div>
          <div>
            <span>PRODUÇÃO HÍBRIDA</span>
            <h3>O FILME TAMBÉM PODERÁ TER CENAS GRAVADAS.</h3>
            <p>Sempre que a produção permitir, queremos trabalhar com captação real, equipe e figurinos. A tecnologia entra para ampliar a escala da obra — especialmente em batalhas, ambientes complexos e efeitos visuais — e não para eliminar o trabalho de direção e realização audiovisual.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="proof section" aria-labelledby="proofTitle">
      <div class="section-kicker reveal" aria-hidden="true"></div>
      <div class="section-head reveal">
        <div>
          <p class="overline">VEJA O QUE JÁ CONSEGUIMOS FAZER</p>
          <h2 id="proofTitle">Não financie apenas uma ideia. <span>Ajude-nos a terminar algo que já começou.</span></h2>
        </div>
        <p>Estas imagens representam o nível visual que estamos construindo para o projeto e funcionam como demonstração do caminho que queremos seguir.</p>
      </div>

      <div class="proof-gallery">
        <figure class="proof-main reveal"><img src="assets/concept-batalha.webp" alt="Cena conceitual de combate em terreno montanhoso" loading="lazy" /><figcaption>Monte Castello / combate terrestre</figcaption></figure>
        <figure class="proof-side reveal"><img src="assets/concept-p47.webp" alt="Cena conceitual de P-47 em combate aéreo" loading="lazy" /><figcaption>Aviação de caça</figcaption></figure>
        <figure class="proof-side reveal"><img src="assets/concept-rendicao.webp" alt="Cena conceitual de rendição durante a campanha italiana" loading="lazy" /><figcaption>Rendição / campanha italiana</figcaption></figure>
      </div>
      <div class="proof-cta reveal">
        <p>Tudo o que você viu até aqui foi desenvolvido de forma independente. <strong>Imagine até onde podemos chegar juntos.</strong></p>
        <a class="btn btn-gold" href="#meta">AJUDE A TERMINAR O FILME</a>
      </div>
    </section>

    <section class="team section" aria-labelledby="teamTitle">
      <div class="section-kicker reveal" aria-hidden="true"></div>
      <div class="team-layout">
        <div class="team-copy reveal">
          <p class="overline">CONFIANÇA TAMBÉM FAZ PARTE DA CAMPANHA</p>
          <h2 id="teamTitle">Um projeto independente precisa mostrar <span>quem assume a responsabilidade por ele.</span></h2>
          <p>Apresentar quem está realizando o filme, trabalhos anteriores e canais de contato torna a campanha mais humana e reduz a distância entre o apoiador e a produção.</p>
        </div>
        <article class="profile-card reveal">
          <div class="profile-photo" aria-label="Espaço reservado para foto de Leanderson Antoneli"><span>LA</span><small>FOTO DO REALIZADOR</small></div>
          <div class="profile-info">
            <span>DIREÇÃO / CRIAÇÃO</span>
            <h3>Leanderson Antoneli</h3>
            <p>Profissional do audiovisual e responsável pela direção criativa do projeto A Cobra Vai Fumar.</p>
            <div class="profile-tags"><span>Hax Estúdio</span><span>Audiovisual</span><span>Direção</span></div>
            <a href="#" class="text-link placeholder-link">INSTAGRAM / PORTFÓLIO →</a>
          </div>
        </article>
      </div>
    </section>

    <section class="funding section" id="meta" aria-labelledby="fundingTitle">
      <div class="funding-panel reveal">
        <div class="funding-main">
          <div class="section-kicker light" aria-hidden="true"></div>
          <p class="overline light-text">NOSSA META</p>
          <h2 id="fundingTitle"><span class="currency">R$</span> <strong data-goal>15.000</strong></h2>
          <p class="funding-lead">A meta principal de R$ 15.000 financia a produção, finalização e lançamento desta primeira obra. Se ultrapassarmos essa etapa, uma meta estendida permitirá ampliar a presença de cenas gravadas.</p>

          <div class="campaign-progress" aria-label="Progresso da campanha">
            <div class="progress-meta"><span>Campanha em preparação</span><strong>Meta: R$ 15.000</strong></div>
            <div class="progress-track"><span id="campaignProgress" style="width:0%"></span></div>
            <small>O valor arrecadado e o número de apoiadores serão exibidos aqui quando a campanha for lançada.</small>
          </div>

          <div class="stretch-goal-card reveal">
            <div class="stretch-goal-top">
              <span>META ESTENDIDA</span>
              <strong>R$ <b data-stretch-goal>20.000</b></strong>
            </div>
            <p class="stretch-goal-text">Ao atingir R$ 20.000 no total, os R$ 5.000 adicionais serão direcionados à montagem de figurinos e ao cachê da equipe, permitindo ampliar a estrutura de captação e incorporar mais cenas gravadas ao filme.</p>
            <small class="stretch-goal-use">FIGURINOS + CACHÊ DA EQUIPE + AMPLIAÇÃO DAS CENAS GRAVADAS</small>
          </div>

          <a class="btn btn-gold btn-large placeholder-link" href="#">FAÇA PARTE DESTA HISTÓRIA</a>
          <p class="funding-note">O botão será conectado à página oficial de contribuição quando a campanha estiver publicada.</p>
        </div>

        <div class="budget-card">
          <span class="budget-title">PARA ONDE VAI O DINHEIRO?</span>
          <p>Distribuição estimada da meta. Os valores podem ser refinados antes do lançamento.</p>
          <div class="budget-list">
            <div><span><b>Produção e geração das cenas</b><small>30%</small></span><i style="--w:30%"></i></div>
            <div><span><b>Pesquisa e desenvolvimento visual</b><small>15%</small></span><i style="--w:15%"></i></div>
            <div><span><b>Vozes, áudio e desenho de som</b><small>15%</small></span><i style="--w:15%"></i></div>
            <div><span><b>Trilha e licenciamento</b><small>12%</small></span><i style="--w:12%"></i></div>
            <div><span><b>Montagem e finalização</b><small>18%</small></span><i style="--w:18%"></i></div>
            <div><span><b>Divulgação e distribuição</b><small>10%</small></span><i style="--w:10%"></i></div>
          </div>
        </div>
      </div>
    </section>

    <section class="rewards section" aria-labelledby="rewardsTitle">
      <div class="section-kicker reveal" aria-hidden="true"></div>
      <div class="section-head reveal">
        <div>
          <p class="overline">APOIADORES, NÃO APENAS DOADORES</p>
          <h2 id="rewardsTitle">Cada contribuição pode deixar <span>uma marca dentro do projeto.</span></h2>
        </div>
        <p>Níveis simbólicos de participação ajudam a transformar a contribuição em pertencimento. Estas contrapartidas podem ser ajustadas antes do lançamento.</p>
      </div>

      <div class="reward-grid">
        <article class="reward-card reveal"><span>R$ 20</span><h3>Recruta</h3><p>Agradecimento digital e atualização da campanha.</p></article>
        <article class="reward-card reveal"><span>R$ 50</span><h3>Pracinha</h3><p>Nome nos agradecimentos oficiais do projeto.</p></article>
        <article class="reward-card featured reveal"><div class="recommended">MAIS SIMBÓLICO</div><span>R$ 100</span><h3>Expedicionário</h3><p>Nome nos créditos do filme + agradecimentos oficiais.</p></article>
        <article class="reward-card reveal"><span>R$ 250</span><h3>Apoiador da Produção</h3><p>Crédito especial + material digital de bastidores.</p></article>
        <article class="reward-card reveal"><span>R$ 500</span><h3>Patrono do Projeto</h3><p>Crédito destacado + reconhecimento especial da produção.</p></article>
      </div>
    </section>

    <section class="first-step" aria-labelledby="firstStepTitle">
      <div class="first-step-bg" aria-hidden="true"></div>
      <div class="first-step-copy reveal">
        <div class="section-kicker light" aria-hidden="true"></div>
        <h2 id="firstStepTitle">R$ 15 mil colocam o filme em marcha. <span>R$ 20 mil ampliam o que poderemos realizar diante da câmera.</span></h2>
        <p>A Cobra Vai Fumar nasce como uma produção independente e híbrida, combinando realização audiovisual tradicional com novas ferramentas para recuperar capítulos da história brasileira através do cinema.</p>
        <p>A meta estendida de R$ 20.000 permitirá investir o valor adicional em figurinos e cachês da equipe, fortalecendo a captação de cenas reais e deixando a inteligência artificial concentrada principalmente onde ela pode substituir ou ampliar o uso tradicional de CGI.</p>
        <a class="btn btn-gold btn-large" href="#meta">EU QUERO FAZER PARTE</a>
      </div>
    </section>

    <section class="closing" aria-label="Mensagem final">
      <img src="assets/logo-feb.webp" alt="A Cobra Vai Fumar" loading="lazy" />
      <p>MEMÓRIA → EMOÇÃO → PROVA → CREDIBILIDADE → TRANSPARÊNCIA → CONTRIBUIÇÃO</p>
      <h2>AJUDE ESTA HISTÓRIA<br><span>A CHEGAR ÀS TELAS.</span></h2>
      <a class="btn btn-gold btn-large" href="#meta">APOIE A PRODUÇÃO</a>
    </section>
  </main>

  <footer class="site-footer">
    <div><strong>A COBRA VAI FUMAR</strong><p>Projeto cinematográfico independente.</p></div>
    <div class="footer-links"><a href="#teaser">Teaser</a><a href="#historias">Histórias</a><a href="#processo">Processo</a><a href="#meta">Apoie</a></div>
    <p class="footer-note">As imagens desta versão são demonstrativas e podem ser substituídas antes da publicação definitiva.</p>
  </footer>

  <div class="mobile-support">
    <div><small>META DA CAMPANHA</small><strong>R$ 15.000</strong></div>
    <a href="#meta">APOIAR</a>
  </div>

  <div class="toast" id="toast" role="status" aria-live="polite"></div>
  <script src="script.js?v=4"></script>
</body>
</html>
