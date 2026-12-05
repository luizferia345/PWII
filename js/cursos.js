(function () {
    const CURSOS = [
        {
            id: 'php-mvc',
            titulo: 'Curso de PHP 7 em MVC',
            categoria: 'web',
            categoriaNome: 'Web Design',
            nivel: 'Intermediário',
            horas: 40,
            alunos: 2450,
            professor: 'Prof. Gabriel Teixeira',
            imagem: 'img/php.jpg',
            descricao: 'Aprenda a criar sistemas completos em PHP 7 usando arquitetura MVC, orientação a objetos e banco de dados MySQL.',
            modulos: [
                'Configuração do ambiente e fundamentos do PHP 7',
                'Programação Orientada a Objetos na prática',
                'Arquitetura MVC do zero com rotas amigáveis',
                'CRUD completo com PDO e segurança contra SQL Injection',
                'Autenticação de usuários e projeto final'
            ]
        },
        {
            id: 'aspnet-mvc',
            titulo: 'Curso de ASP.NET MVC',
            categoria: 'web',
            categoriaNome: 'Web Design',
            nivel: 'Avançado',
            horas: 56,
            alunos: 1890,
            professor: 'Profa. Renata Mendes',
            imagem: 'img/asp.jpg',
            descricao: 'Sequência completa com 14 módulos práticos de ASP.NET MVC, Entity Framework, autenticação e deploy profissional.',
            modulos: [
                'Introdução ao ecossistema .NET e padrão MVC',
                'Models, Views Razor e Controllers dinâmicos',
                'Entity Framework e migrações de banco de dados',
                'Validação de formulários e controle de acesso',
                'Publicação em produção e boas práticas'
            ]
        },
        {
            id: 'prog-web',
            titulo: 'Programação Web Completa',
            categoria: 'web',
            categoriaNome: 'Web Design',
            nivel: 'Iniciante',
            horas: 36,
            alunos: 3920,
            professor: 'Profa. Beatriz Prado',
            imagem: 'img/web.jpg',
            descricao: 'Domine HTML5, CSS3, JavaScript moderno e introdução ao PHP criando sites responsivos do zero.',
            modulos: [
                'Estrutura semântica com HTML5',
                'Estilização responsiva com Flexbox e CSS Grid',
                'JavaScript interativo e manipulação do DOM',
                'Formulários dinâmicos e consumo de APIs',
                'Publicação do portfólio online'
            ]
        },
        {
            id: 'ui-css',
            titulo: 'Web Design Responsivo e CSS Moderno',
            categoria: 'web',
            categoriaNome: 'Web Design',
            nivel: 'Iniciante',
            horas: 28,
            alunos: 2110,
            professor: 'Profa. Beatriz Prado',
            imagem: 'img/catweb.jpg',
            descricao: 'Crie interfaces elegantes, fluidas e acessíveis com animações CSS, variáveis e design centrado no usuário.',
            modulos: [
                'Teoria das cores, tipografia e hierarquia visual',
                'Layouts fluidos mobile-first',
                'Animações e microinterações com CSS3',
                'Acessibilidade e performance visual'
            ]
        },
        {
            id: 'unity-3d',
            titulo: 'Desenvolvimento de Jogos 3D com Unity',
            categoria: 'jogos',
            categoriaNome: 'Programação de Jogos',
            nivel: 'Intermediário',
            horas: 48,
            alunos: 1740,
            professor: 'Prof. Diego Carvalho',
            imagem: 'img/catjogos.jpg',
            descricao: 'Desenvolva jogos 3D completos utilizando Unity e C#, incluindo física, iluminação, câmeras e inteligência artificial.',
            modulos: [
                'Interface da Unity e cenários 3D',
                'Scripts em C# para movimentação e câmera',
                'Colisões, física e sistema de pontuação',
                'Áudio, menus interativos e exportação multiplataforma'
            ]
        },
        {
            id: 'jogos-2d',
            titulo: 'Criação de Jogos 2D Multiplataforma',
            categoria: 'jogos',
            categoriaNome: 'Programação de Jogos',
            nivel: 'Iniciante',
            horas: 32,
            alunos: 1580,
            professor: 'Prof. Diego Carvalho',
            imagem: 'img/catjogos.jpg',
            descricao: 'Aprenda lógica de jogos 2D, sprites, animações de personagens e publicação para web, PC e dispositivos móveis.',
            modulos: [
                'Fundamentos de Game Design e sprites 2D',
                'Tilemaps, fases e movimentação de plataforma',
                'Inimigos, vidas e telas de transição',
                'Empacotamento e publicação do jogo'
            ]
        },
        {
            id: 'android-studio',
            titulo: 'Aplicativos Android com Android Studio',
            categoria: 'mobile',
            categoriaNome: 'Aplicativos Mobile',
            nivel: 'Intermediário',
            horas: 44,
            alunos: 2030,
            professor: 'Profa. Amanda Lima',
            imagem: 'img/catapp.jpg',
            descricao: 'Construa aplicativos nativos para Android com telas fluidas, banco local SQLite e integração com APIs.',
            modulos: [
                'Configuração do Android Studio e emuladores',
                'Layouts modernos e navegação entre telas',
                'Persistência de dados com SQLite',
                'Integração com serviços web e publicação na Play Store'
            ]
        },
        {
            id: 'xamarin-mobile',
            titulo: 'Apps Multiplataforma com Xamarin',
            categoria: 'mobile',
            categoriaNome: 'Aplicativos Mobile',
            nivel: 'Avançado',
            horas: 38,
            alunos: 1320,
            professor: 'Profa. Amanda Lima',
            imagem: 'img/catapp.jpg',
            descricao: 'Crie aplicativos para Android e iOS compartilhando código em C# com desempenho nativo e design consistente.',
            modulos: [
                'Arquitetura MVVM no Xamarin.Forms',
                'Componentes visuais e estilização multiplataforma',
                'Consumo de APIs REST e armazenamento local',
                'Testes e distribuição de aplicativos'
            ]
        },
        {
            id: 'redes-servidores',
            titulo: 'Administração de Redes e Servidores Linux',
            categoria: 'redes',
            categoriaNome: 'Redes e Servidores',
            nivel: 'Intermediário',
            horas: 42,
            alunos: 1650,
            professor: 'Prof. Henrique Oliveira',
            imagem: 'img/catredes.jpg',
            descricao: 'Aprenda a configurar, monitorar e gerenciar servidores Linux, DNS, DHCP, Apache e Nginx em ambientes corporativos.',
            modulos: [
                'Fundamentos de redes TCP/IP e endereçamento',
                'Administração de servidores Linux via terminal',
                'Serviços de rede: SSH, DNS, DHCP e Proxy',
                'Monitoramento e rotinas de backup automatizado'
            ]
        },
        {
            id: 'seguranca-redes',
            titulo: 'Segurança e Infraestrutura de Redes',
            categoria: 'redes',
            categoriaNome: 'Redes e Servidores',
            nivel: 'Avançado',
            horas: 34,
            alunos: 1190,
            professor: 'Prof. Henrique Oliveira',
            imagem: 'img/catredes.jpg',
            descricao: 'Proteja servidores e redes empresariais com firewalls, VPNs, controle de acesso e análise de vulnerabilidades.',
            modulos: [
                'Princípios de segurança da informação',
                'Configuração de firewalls e políticas de acesso',
                'VPNs seguras e criptografia de tráfego',
                'Auditoria de logs e resposta a incidentes'
            ]
        }
    ];

    const grid = document.getElementById('grid-cursos');
    if (!grid) return;

    const inputBusca = document.getElementById('busca-curso');
    const selectNivel = document.getElementById('filtro-nivel');
    const selectOrdem = document.getElementById('ordenar-cursos');
    const pillsContainer = document.getElementById('filtro-categorias');
    const contadorEl = document.getElementById('contador-cursos');
    const btnLimpar = document.getElementById('btn-limpar-filtros');
    const modal = document.getElementById('modal-curso');
    const modalConteudo = document.getElementById('modal-curso-conteudo');

    const estado = {
        busca: '',
        categoria: 'todos',
        nivel: 'todos',
        ordem: 'populares'
    };

    // Ler categoria inicial pela URL (?categoria=web)
    const params = new URLSearchParams(window.location.search);
    const catUrl = params.get('categoria');
    if (catUrl && ['web', 'jogos', 'mobile', 'redes', 'favoritos'].includes(catUrl)) {
        estado.categoria = catUrl;
        pillsContainer?.querySelectorAll('.pill-btn').forEach((btn) => {
            btn.classList.toggle('ativo', btn.dataset.categoria === catUrl);
        });
    }

    function filtrarEOrdenar() {
        const termo = estado.busca.trim().toLowerCase();

        let lista = CURSOS.filter((curso) => {
            if (estado.categoria === 'favoritos') {
                if (!window.GTAuth?.ehFavorito(curso.id)) return false;
            } else if (estado.categoria !== 'todos' && curso.categoria !== estado.categoria) {
                return false;
            }

            if (estado.nivel !== 'todos' && curso.nivel !== estado.nivel) {
                return false;
            }

            if (termo) {
                const texto = `${curso.titulo} ${curso.descricao} ${curso.professor} ${curso.categoriaNome}`.toLowerCase();
                if (!texto.includes(termo)) return false;
            }

            return true;
        });

        switch (estado.ordem) {
            case 'menor-carga':
                lista.sort((a, b) => a.horas - b.horas);
                break;
            case 'maior-carga':
                lista.sort((a, b) => b.horas - a.horas);
                break;
            case 'az':
                lista.sort((a, b) => a.titulo.localeCompare(b.titulo, 'pt-BR'));
                break;
            default:
                lista.sort((a, b) => b.alunos - a.alunos);
                break;
        }

        return lista;
    }

    function renderizar() {
        const lista = filtrarEOrdenar();
        const temFiltroAtivo = estado.busca !== '' || estado.categoria !== 'todos' || estado.nivel !== 'todos';

        if (contadorEl) {
            contadorEl.textContent =
                lista.length === 1
                    ? '1 curso encontrado'
                    : `${lista.length} cursos encontrados`;
        }
        btnLimpar?.classList.toggle('hidden', !temFiltroAtivo);

        if (lista.length === 0) {
            grid.innerHTML = `
                <div class="empty-state">
                    <h3>Nenhum curso encontrado</h3>
                    <p style="color: var(--text-muted); margin-bottom: 16px;">
                        ${
                            estado.categoria === 'favoritos'
                                ? 'Você ainda não salvou nenhum curso nos favoritos ou não está conectado.'
                                : 'Tente ajustar sua busca ou limpar os filtros aplicados.'
                        }
                    </p>
                    <button type="button" class="btn btn-primary btn-sm" id="btn-reset-empty">Mostrar todos os cursos</button>
                </div>
            `;
            document.getElementById('btn-reset-empty')?.addEventListener('click', limparFiltros);
            return;
        }

        grid.innerHTML = lista
            .map((curso, idx) => {
                const favoritado = window.GTAuth?.ehFavorito(curso.id);
                const matriculado = window.GTAuth?.estaMatriculado(curso.id);
                const progresso = window.GTAuth?.getProgresso(curso.id) || 0;

                return `
                    <article class="info_coluna" style="animation: fadeUp 0.45s var(--ease-fluid) ${idx * 0.04}s both;">
                        <div class="card-media">
                            <img src="${curso.imagem}" alt="${curso.titulo}" class="info_img" />
                            <span class="card-badge">${curso.nivel}</span>
                            <button type="button" class="btn-fav ${favoritado ? 'favoritado' : ''}"
                                data-fav="${curso.id}"
                                aria-label="${favoritado ? 'Remover dos favoritos' : 'Salvar nos favoritos'}"
                                title="${favoritado ? 'Remover dos favoritos' : 'Salvar nos favoritos'}">
                                ${favoritado ? '&#9829;' : '&#9825;'}
                            </button>
                        </div>
                        <div class="card-body">
                            <div class="card-meta">
                                <span>${curso.categoriaNome}</span>
                                <span>${curso.horas} horas</span>
                            </div>
                            <h3 class="info_titulo">${curso.titulo}</h3>
                            <p style="font-size: 0.82rem; color: var(--primary-deep); font-weight: 700; margin-bottom: 8px;">${curso.professor}</p>
                            <p class="info_txt">${curso.descricao}</p>
                            <div class="card-footer-acoes">
                                <button type="button" class="btn btn-outline btn-sm" data-detalhes="${curso.id}">Detalhes</button>
                                ${
                                    matriculado
                                        ? `<a href="login.html" class="badge-matriculado" style="text-decoration: none;">Matriculado (${progresso}%)</a>`
                                        : `<button type="button" class="btn btn-primary btn-sm" data-matricular="${curso.id}">Matricular-se</button>`
                                }
                            </div>
                        </div>
                    </article>
                `;
            })
            .join('');
    }

    function abrirModalDetalhes(cursoId) {
        const curso = CURSOS.find((c) => c.id === cursoId);
        if (!curso || !modal || !modalConteudo) return;
        const matriculado = window.GTAuth?.estaMatriculado(curso.id);

        modalConteudo.innerHTML = `
            <span class="secao-tag" style="margin-bottom: 10px;">${curso.categoriaNome} &bull; ${curso.nivel}</span>
            <h3 style="font-size: 1.5rem; margin-bottom: 6px;">${curso.titulo}</h3>
            <p style="font-size: 0.88rem; color: var(--primary-deep); font-weight: 700; margin-bottom: 12px;">
                ${curso.professor} &bull; ${curso.horas} horas &bull; ${curso.alunos.toLocaleString('pt-BR')} alunos
            </p>
            <p style="color: var(--text-muted); font-size: 0.94rem; margin-bottom: 16px;">${curso.descricao}</p>
            <h4 style="font-size: 1rem; margin-bottom: 6px;">O que você vai aprender:</h4>
            <ul class="modal-lista">
                ${curso.modulos.map((m) => `<li>${m}</li>`).join('')}
            </ul>
            <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                ${
                    matriculado
                        ? `<a href="login.html" class="btn btn-primary">Continuar na Área do Aluno</a>`
                        : `<button type="button" class="btn btn-primary" data-modal-matricular="${curso.id}">Matricular-se gratuitamente</button>`
                }
                <button type="button" class="btn btn-outline" data-fechar-modal>Fechar</button>
            </div>
        `;

        modal.classList.add('aberto');
        modal.setAttribute('aria-hidden', 'false');
    }

    function limparFiltros() {
        estado.busca = '';
        estado.categoria = 'todos';
        estado.nivel = 'todos';
        estado.ordem = 'populares';
        if (inputBusca) inputBusca.value = '';
        if (selectNivel) selectNivel.value = 'todos';
        if (selectOrdem) selectOrdem.value = 'populares';
        pillsContainer?.querySelectorAll('.pill-btn').forEach((btn) => {
            btn.classList.toggle('ativo', btn.dataset.categoria === 'todos');
        });
        renderizar();
    }

    inputBusca?.addEventListener('input', (e) => {
        estado.busca = e.target.value;
        renderizar();
    });

    selectNivel?.addEventListener('change', (e) => {
        estado.nivel = e.target.value;
        renderizar();
    });

    selectOrdem?.addEventListener('change', (e) => {
        estado.ordem = e.target.value;
        renderizar();
    });

    pillsContainer?.addEventListener('click', (e) => {
        const btn = e.target.closest('.pill-btn');
        if (!btn) return;
        estado.categoria = btn.dataset.categoria;
        pillsContainer.querySelectorAll('.pill-btn').forEach((p) => p.classList.remove('ativo'));
        btn.classList.add('ativo');
        renderizar();
    });

    btnLimpar?.addEventListener('click', limparFiltros);

    grid.addEventListener('click', (e) => {
        const btnFav = e.target.closest('[data-fav]');
        const btnMat = e.target.closest('[data-matricular]');
        const btnDet = e.target.closest('[data-detalhes]');

        if (btnFav) {
            window.GTAuth?.toggleFavorito(btnFav.dataset.fav);
            renderizar();
        } else if (btnMat) {
            if (window.GTAuth?.matricular(btnMat.dataset.matricular)) {
                renderizar();
            }
        } else if (btnDet) {
            abrirModalDetalhes(btnDet.dataset.detalhes);
        }
    });

    modal?.addEventListener('click', (e) => {
        const btnMat = e.target.closest('[data-modal-matricular]');
        if (btnMat) {
            if (window.GTAuth?.matricular(btnMat.dataset.modalMatricular)) {
                modal.classList.remove('aberto');
                modal.setAttribute('aria-hidden', 'true');
                renderizar();
            }
        }
    });

    renderizar();
})();
