const SEARCH_PAGES = [
    { page: 'index.html', title: 'Início', description: 'Página principal do portal', keywords: ['início', 'home', 'portal', 'principal', 'descomplica'] },
    { page: 'tradutor.html', title: 'Tradutor de Juridiquês', description: 'Explica termos jurídicos em linguagem simples', keywords: ['tradutor', 'juridiquês', 'termo', 'explicar', 'significado'] },
    { page: 'gerador.html', title: 'Gerador de Documentos', description: 'Crie contratos e declarações em PDF', keywords: ['gerador', 'documento', 'contrato', 'procuração', 'declaração', 'pdf'] },
    { page: 'processojudicial.html', title: 'Linha do Tempo Jurídica', description: 'Etapas de um processo judicial', keywords: ['processo', 'linha', 'tempo', 'judicial', 'fase', 'recurso', 'sentença'] },
    { page: 'custos.html', title: 'Simulador de Custos', description: 'Estime custos e honorários', keywords: ['custos', 'simulador', 'taxas', 'honorários', 'despesas'] },
    { page: 'guia.html', title: 'Guia de Direitos', description: 'Conheça seus direitos em cada fase da vida', keywords: ['guia', 'direitos', 'vida', 'idosos', 'crianças', 'adolescentes'] },
    { page: 'advogados.html', title: 'Advogados Parceiros', description: 'Encontre apoio jurídico qualificado', keywords: ['advogados', 'advogado', 'escritório', 'consulta', 'atendimento'] },
    { page: 'cadastro.html', title: 'Cadastro e Login', description: 'Acesso institucional e autenticação', keywords: ['login', 'entrar', 'acessar', 'conta', 'cadastro'] }
];

document.addEventListener('DOMContentLoaded', () => {
    initMenu();
    initSearchPanel();
    initPageWidgets();
    initScrollAnimations();
    initSearch();
    initNewsFeed();
    initTabHover();
});

function initMenu() {
    const btnMenu = document.getElementById('btn-menu');
    const btnFechar = document.getElementById('btn-fechar-menu');
    const menuOverlay = document.getElementById('menu-overlay');

    if (!btnMenu || !btnFechar || !menuOverlay) {
        return;
    }

    btnMenu.addEventListener('click', () => {
        menuOverlay.classList.add('ativo');
        document.body.style.overflow = 'hidden';
    });

    btnFechar.addEventListener('click', () => {
        closeMenu();
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeMenu();
            closeSearch();
        }
    });

    const menuLinks = menuOverlay.querySelectorAll('a[href]');
    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMenu();
        });
    });
}

function closeMenu() {
    const menuOverlay = document.getElementById('menu-overlay');
    if (menuOverlay) {
        menuOverlay.classList.remove('ativo');
    }
    document.body.style.overflow = 'auto';
}

function initSearchPanel() {
    const trigger = document.querySelector('.search-container');
    const searchPanel = document.getElementById('aba-pesquisa');
    const closeButton = document.querySelector('.close-btn');

    if (!trigger || !searchPanel) {
        return;
    }

    trigger.addEventListener('click', toggleSearch);
    searchPanel.addEventListener('click', (event) => event.stopPropagation());

    if (closeButton) {
        closeButton.addEventListener('click', closeSearch);
    }

    document.addEventListener('click', (event) => {
        if (!searchPanel.contains(event.target) && !trigger.contains(event.target)) {
            closeSearch();
        }
    });
}

function toggleSearch() {
    const searchPanel = document.getElementById('aba-pesquisa');
    if (!searchPanel) {
        return;
    }
    searchPanel.classList.toggle('ativa');
    if (searchPanel.classList.contains('ativa')) {
        const input = searchPanel.querySelector('input');
        if (input) input.focus();
    }
}

function closeSearch() {
    const searchPanel = document.getElementById('aba-pesquisa');
    if (searchPanel) {
        searchPanel.classList.remove('ativa');
    }
}

function initSearch() {
    const searchInput = document.getElementById('search-input');
    const searchSubmit = document.getElementById('search-submit');
    const searchPanel = document.getElementById('aba-pesquisa');
    const searchResults = document.getElementById('search-results');

    if (!searchInput || !searchPanel) return;

    const handleSearch = () => {
        performSearch(searchInput.value.trim(), searchPanel, searchResults);
    };

    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleSearch();
        }
    });

    if (searchSubmit) {
        searchSubmit.addEventListener('click', handleSearch);
    }
}

function performSearch(query, searchPanel = document.getElementById('aba-pesquisa'), searchResults = document.getElementById('search-results')) {
    if (!searchPanel || !searchResults) return;

    const normalized = query.toLowerCase().trim();
    if (!normalized) {
        searchResults.innerHTML = '<p class="search-empty">Digite um termo para encontrar páginas e temas.</p>';
        searchPanel.classList.add('ativa');
        return;
    }

    const matches = SEARCH_PAGES.filter(item => {
        const haystack = `${item.title} ${item.description} ${item.keywords.join(' ')}`.toLowerCase();
        return haystack.includes(normalized);
    }).slice(0, 5);

    if (!matches.length) {
        searchResults.innerHTML = '<p class="search-empty">Nenhum resultado encontrado. Tente: advogado, documento, custo, direito ou processo.</p>';
        searchPanel.classList.add('ativa');
        return;
    }

    searchResults.innerHTML = matches.map(item => `
        <a class="search-result-item" href="${item.page}">
            <strong>${item.title}</strong>
            <span>${item.description}</span>
        </a>
    `).join('');
    searchPanel.classList.add('ativa');
}

function initPageWidgets() {
    if (document.body.classList.contains('page-home')) {
        initMenuTabs();
    }
    if (document.body.classList.contains('page-tradutor')) {
        initTradutor();
    }
    if (document.body.classList.contains('page-custos')) {
        initCustos();
    }
    if (document.body.classList.contains('page-processo')) {
        initProcesso();
    }
}

function initTabHover() {
    const tabItems = document.querySelectorAll('.nav-principal li[data-tab]');
    if (!tabItems.length) {
        return;
    }

    tabItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            const tabId = item.dataset.tab;
            if (tabId) {
                mostrarAba(tabId);
            }
        });
    });
}

function initNewsFeed() {
    const feedContainer = document.getElementById('news-feed');
    if (!feedContainer) return;

    const fallbackNews = [
        {
            title: 'Direito Imobiliário ganha destaque com regularização fundiária',
            summary: 'Novas ações públicas reforçam a segurança jurídica para famílias e consolidam o direito à moradia.',
            tag: 'Direito Imobiliário',
            link: 'https://www.gov.br/',
            image: 'https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=900&q=80'
        },
        {
            title: 'STF reforça entendimento sobre aposentadorias e previdência',
            summary: 'A decisão traz mais clareza para milhões de brasileiros sobre aposentadorias e direitos previdenciários.',
            tag: 'Previdência',
            link: 'https://www.stf.jus.br/',
            image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=900&q=80'
        },
        {
            title: 'Educação jurídica cresce com visitas guiadas ao Judiciário',
            summary: 'Projetos de cidadania e acesso à justiça aproximam estudantes e a população do funcionamento das cortes.',
            tag: 'Educação Jurídica',
            link: 'https://www.cnj.jus.br/',
            image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80'
        },
        {
            title: 'Lei de proteção ao consumidor ganha reforço em ações de consumo',
            summary: 'Novos mecanismos reforçam o acompanhamento de casos e facilitam a resolução de conflitos de forma mais rápida.',
            tag: 'Consumidor',
            link: 'https://www.gov.br/pt-br/servicos/denunciar-irregularidades-no-consumidor',
            image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=900&q=80'
        },
        {
            title: 'Cidades ampliam programas de mediação para reduzir litígios',
            summary: 'A mediação se destaca como alternativa mais rápida e menos custosa para resolver conflitos cotidianos.',
            tag: 'Mediação',
            link: 'https://www.cnj.jus.br/',
            image: 'https://images.unsplash.com/photo-1516266090996-6a4f8b2d6f52?auto=format&fit=crop&w=900&q=80'
        },
        {
            title: 'Novas diretrizes orientam acesso à justiça para pessoas com deficiência',
            summary: 'A iniciativa amplia a inclusão e garante mais acessibilidade em atendimentos e procedimentos jurídicos.',
            tag: 'Acesso à Justiça',
            link: 'https://www.gov.br/',
            image: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=900&q=80'
        }
    ];

    const NEWS_CYCLE_DAYS = 3;
    const NEWS_START_DATE = new Date('2026-01-01T00:00:00');

    const getRotatedNews = () => {
        const offset = Math.floor((Date.now() - NEWS_START_DATE.getTime()) / (1000 * 60 * 60 * 24 * NEWS_CYCLE_DAYS)) % fallbackNews.length;
        return [
            fallbackNews[offset],
            fallbackNews[(offset + 1) % fallbackNews.length],
            fallbackNews[(offset + 2) % fallbackNews.length]
        ];
    };

    const renderNews = (news) => {
        feedContainer.innerHTML = news.map((item) => `
            <article class="card">
                ${item.image ? `<img src="${item.image}" alt="${item.title}" class="card-img">` : ''}
                <div class="card-tag">${item.tag}</div>
                <h3>${item.title}</h3>
                <p>${item.summary}</p>
                <a href="${item.link}" target="_blank" rel="noopener noreferrer" class="btn-leitura">Saiba mais →</a>
            </article>
        `).join('');
    };

    const updateFeed = () => renderNews(getRotatedNews());
    updateFeed();

    setInterval(updateFeed, 1000 * 60 * 60 * 6);
}

function initMenuTabs() {
    const items = document.querySelectorAll('.nav-principal li[data-tab]');
    if (!items.length) {
        return;
    }

    items.forEach(item => {
        item.addEventListener('mouseenter', () => {
            const tabId = item.getAttribute('data-tab');
            mostrarAba(tabId);
        });
    });
}

function mostrarAba(id) {
    const conteudos = document.querySelectorAll('.aba-conteudo');
    conteudos.forEach(content => content.classList.remove('ativa'));

    const target = document.getElementById(id);
    if (target) {
        target.classList.add('ativa');
    }
}

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.animation = 'slideInUp 0.8s ease-out forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.secao-ferramentas, .secao-educativa, .container-noticias, .secao-grafica').forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
}

function initTradutor() {
    console.log('Tradutor inicializado');
}

function initCustos() {
    console.log('Custos inicializado');
}

function initProcesso() {
    console.log('Processo judicial inicializado');
}

// Global event handlers were removed in favor of event listeners initialized on DOMContentLoaded.
