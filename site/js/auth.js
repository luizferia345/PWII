(function () {
    const STORAGE_USERS = 'gtcursos_usuarios_v1';
    const STORAGE_SESSION = 'gtcursos_sessao_v1';

    const CURSOS_TITULOS = {
        'php-mvc': { titulo: 'Curso de PHP 7 em MVC', carga: '40 horas', categoria: 'Web Design' },
        'aspnet-mvc': { titulo: 'Curso de ASP.NET MVC', carga: '56 horas', categoria: 'Web Design' },
        'prog-web': { titulo: 'Programação Web Completa', carga: '36 horas', categoria: 'Web Design' },
        'ui-css': { titulo: 'Web Design Responsivo e CSS Moderno', carga: '28 horas', categoria: 'Web Design' },
        'unity-3d': { titulo: 'Desenvolvimento de Jogos 3D com Unity', carga: '48 horas', categoria: 'Programação de Jogos' },
        'jogos-2d': { titulo: 'Criação de Jogos 2D Multiplataforma', carga: '32 horas', categoria: 'Programação de Jogos' },
        'android-studio': { titulo: 'Aplicativos Android com Android Studio', carga: '44 horas', categoria: 'Aplicativos Mobile' },
        'xamarin-mobile': { titulo: 'Apps Multiplataforma com Xamarin', carga: '38 horas', categoria: 'Aplicativos Mobile' },
        'redes-servidores': { titulo: 'Administração de Redes e Servidores Linux', carga: '42 horas', categoria: 'Redes e Servidores' },
        'seguranca-redes': { titulo: 'Segurança e Infraestrutura de Redes', carga: '34 horas', categoria: 'Redes e Servidores' }
    };

    function codificarSenha(senha) {
        return btoa(unescape(encodeURIComponent(`gt::${senha}::2026`)));
    }

    function obterUsuarios() {
        try {
            const raw = localStorage.getItem(STORAGE_USERS);
            if (raw) {
                return JSON.parse(raw);
            }
        } catch (e) {
            // Fallback para dados padrão
        }

        const padrao = [
            {
                id: 'demo-1',
                nome: 'Aluno Demonstração',
                email: 'aluno@gtcursos.com.br',
                senhaHash: codificarSenha('123456'),
                matriculas: {
                    'php-mvc': 40
                },
                favoritos: ['prog-web', 'unity-3d']
            }
        ];
        salvarUsuarios(padrao);
        return padrao;
    }

    function salvarUsuarios(usuarios) {
        localStorage.setItem(STORAGE_USERS, JSON.stringify(usuarios));
    }

    function obterEmailSessao() {
        return localStorage.getItem(STORAGE_SESSION) || sessionStorage.getItem(STORAGE_SESSION);
    }

    function definirSessao(email, lembrar) {
        localStorage.removeItem(STORAGE_SESSION);
        sessionStorage.removeItem(STORAGE_SESSION);
        if (lembrar) {
            localStorage.setItem(STORAGE_SESSION, email);
        } else {
            sessionStorage.setItem(STORAGE_SESSION, email);
        }
    }

    function limparSessao() {
        localStorage.removeItem(STORAGE_SESSION);
        sessionStorage.removeItem(STORAGE_SESSION);
    }

    function getUsuarioAtual() {
        const email = obterEmailSessao();
        if (!email) return null;
        return obterUsuarios().find((u) => u.email.toLowerCase() === email.toLowerCase()) || null;
    }

    function atualizarUsuario(modificador) {
        const atual = getUsuarioAtual();
        if (!atual) return null;
        const usuarios = obterUsuarios();
        const idx = usuarios.findIndex((u) => u.email.toLowerCase() === atual.email.toLowerCase());
        if (idx === -1) return null;
        modificador(usuarios[idx]);
        salvarUsuarios(usuarios);
        return usuarios[idx];
    }

    function gerarIniciais(nome) {
        const partes = (nome || 'AL').trim().split(/\s+/);
        if (partes.length === 1) return partes[0].slice(0, 2).toUpperCase();
        return (partes[0][0] + partes[partes.length - 1][0]).toUpperCase();
    }

    function atualizarNavbarAuth() {
        const slot = document.getElementById('nav-auth-slot');
        const heroCta = document.getElementById('hero-cta-conta');
        const user = getUsuarioAtual();

        if (slot) {
            if (user) {
                const primeiroNome = user.nome.split(' ')[0];
                slot.innerHTML = `
                    <a href="login.html" class="user-nav-pill" title="Ir para Área do Aluno">
                        <span class="user-nav-avatar">${gerarIniciais(user.nome)}</span>
                        <span>${primeiroNome}</span>
                    </a>
                `;
            } else {
                const isLoginPage = window.location.pathname.endsWith('login.html');
                slot.innerHTML = `<a href="login.html" class="menu_link menu_link--login ${isLoginPage ? 'select' : ''}">Entrar</a>`;
            }
        }

        if (heroCta && user) {
            heroCta.textContent = 'Acessar Área do Aluno';
        }
    }

    // API Global de Autenticação e Progresso
    window.GTAuth = {
        getUsuarioAtual,
        estaLogado() {
            return Boolean(getUsuarioAtual());
        },
        estaMatriculado(cursoId) {
            const user = getUsuarioAtual();
            return Boolean(user && user.matriculas && typeof user.matriculas[cursoId] === 'number');
        },
        getProgresso(cursoId) {
            const user = getUsuarioAtual();
            if (!user || !user.matriculas) return 0;
            return user.matriculas[cursoId] || 0;
        },
        ehFavorito(cursoId) {
            const user = getUsuarioAtual();
            return Boolean(user && Array.isArray(user.favoritos) && user.favoritos.includes(cursoId));
        },
        matricular(cursoId) {
            if (!this.estaLogado()) {
                window.mostrarToast?.('Faça login para realizar sua matrícula.', 'aviso');
                setTimeout(() => {
                    window.location.href = `login.html?retorno=${encodeURIComponent(window.location.pathname.split('/').pop() || 'cursos.html')}`;
                }, 900);
                return false;
            }
            if (this.estaMatriculado(cursoId)) {
                window.mostrarToast?.('Você já está matriculado neste curso!', 'info');
                return true;
            }
            atualizarUsuario((u) => {
                if (!u.matriculas) u.matriculas = {};
                u.matriculas[cursoId] = 0;
            });
            window.mostrarToast?.('Matrícula realizada com sucesso! Bons estudos.', 'sucesso');
            return true;
        },
        cancelarMatricula(cursoId) {
            atualizarUsuario((u) => {
                if (u.matriculas) delete u.matriculas[cursoId];
            });
            window.mostrarToast?.('Matrícula removida da sua área.', 'info');
        },
        avancarProgresso(cursoId) {
            let novoValor = 0;
            atualizarUsuario((u) => {
                if (!u.matriculas) u.matriculas = {};
                const atual = u.matriculas[cursoId] || 0;
                novoValor = Math.min(100, atual + 20);
                u.matriculas[cursoId] = novoValor;
            });
            if (novoValor === 100) {
                window.mostrarToast?.('Parabéns! Você concluiu 100% do curso e liberou seu certificado!', 'sucesso');
            } else {
                window.mostrarToast?.(`Progresso atualizado para ${novoValor}%!`, 'sucesso');
            }
            return novoValor;
        },
        toggleFavorito(cursoId) {
            if (!this.estaLogado()) {
                window.mostrarToast?.('Entre na sua conta para salvar cursos favoritos.', 'aviso');
                return false;
            }
            let adicionado = false;
            atualizarUsuario((u) => {
                if (!Array.isArray(u.favoritos)) u.favoritos = [];
                const idx = u.favoritos.indexOf(cursoId);
                if (idx >= 0) {
                    u.favoritos.splice(idx, 1);
                    adicionado = false;
                } else {
                    u.favoritos.push(cursoId);
                    adicionado = true;
                }
            });
            window.mostrarToast?.(adicionado ? 'Curso salvo nos favoritos!' : 'Curso removido dos favoritos.', 'info');
            return adicionado;
        },
        logout() {
            limparSessao();
            atualizarNavbarAuth();
            window.mostrarToast?.('Você saiu da sua conta com segurança.', 'info');
        }
    };

    // ================= LÓGICA DA PÁGINA LOGIN.HTML =================
    function inicializarPaginaLogin() {
        const secaoAuth = document.getElementById('secao-auth');
        const secaoDashboard = document.getElementById('secao-dashboard');
        if (!secaoAuth || !secaoDashboard) return;

        const tabLogin = document.getElementById('tab-login');
        const tabCadastro = document.getElementById('tab-cadastro');
        const formLogin = document.getElementById('form-login');
        const formCadastro = document.getElementById('form-cadastro');
        const heroTitulo = document.getElementById('auth-hero-titulo');
        const heroSubtitulo = document.getElementById('auth-hero-subtitulo');
        const modalAuth = document.getElementById('modal-auth');
        const modalConteudo = document.getElementById('modal-auth-conteudo');

        function abrirModalAuth(html) {
            if (!modalAuth || !modalConteudo) return;
            modalConteudo.innerHTML = html;
            modalAuth.classList.add('aberto');
            modalAuth.setAttribute('aria-hidden', 'false');
        }

        function alternarAba(aba) {
            const mostrarLogin = aba === 'login';
            tabLogin.classList.toggle('ativo', mostrarLogin);
            tabLogin.setAttribute('aria-selected', String(mostrarLogin));
            tabCadastro.classList.toggle('ativo', !mostrarLogin);
            tabCadastro.setAttribute('aria-selected', String(!mostrarLogin));
            formLogin.classList.toggle('hidden', !mostrarLogin);
            formCadastro.classList.toggle('hidden', mostrarLogin);
        }

        tabLogin?.addEventListener('click', () => alternarAba('login'));
        tabCadastro?.addEventListener('click', () => alternarAba('cadastro'));

        // Mostrar/ocultar senha
        document.querySelectorAll('[data-toggle-senha]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const input = document.getElementById(btn.dataset.toggleSenha);
                if (!input) return;
                const oculto = input.type === 'password';
                input.type = oculto ? 'text' : 'password';
                btn.textContent = oculto ? 'Ocultar' : 'Ver';
            });
        });

        // Medidor de força da senha
        const cadSenha = document.getElementById('cad-senha');
        const forcaFill = document.getElementById('forca-barra-fill');
        const forcaTexto = document.getElementById('forca-texto');

        cadSenha?.addEventListener('input', () => {
            const valor = cadSenha.value;
            let pontos = 0;
            if (valor.length >= 6) pontos++;
            if (valor.length >= 10) pontos++;
            if (/[A-Z]/.test(valor) && /[a-z]/.test(valor)) pontos++;
            if (/\d/.test(valor)) pontos++;
            if (/[^A-Za-z0-9]/.test(valor)) pontos++;

            const niveis = [
                { largura: '0%', cor: '#eadede', label: 'Digite uma senha para avaliar a segurança' },
                { largura: '25%', cor: '#c0392b', label: 'Senha fraca — adicione números ou letras maiúsculas' },
                { largura: '50%', cor: '#e67e22', label: 'Senha razoável — pode ficar mais segura' },
                { largura: '75%', cor: '#2e8b57', label: 'Senha boa!' },
                { largura: '100%', cor: '#1e7e4f', label: 'Senha forte e segura!' }
            ];

            const idx = valor.length === 0 ? 0 : Math.min(4, Math.max(1, pontos));
            forcaFill.style.width = niveis[idx].largura;
            forcaFill.style.backgroundColor = niveis[idx].cor;
            forcaTexto.textContent = niveis[idx].label;
        });

        // Preencher conta demo
        document.getElementById('btn-preencher-demo')?.addEventListener('click', () => {
            document.getElementById('login-email').value = 'aluno@gtcursos.com.br';
            document.getElementById('login-senha').value = '123456';
            window.mostrarToast?.('Dados de demonstração preenchidos!', 'info');
        });

        // Recuperar senha
        document.getElementById('btn-recuperar-senha')?.addEventListener('click', () => {
            abrirModalAuth(`
                <h3 style="margin-bottom: 8px;">Recuperar Senha</h3>
                <p style="color: var(--text-muted); font-size: 0.92rem; margin-bottom: 16px;">
                    Informe o e-mail cadastrado para enviarmos as instruções de redefinição.
                </p>
                <form id="form-recuperar">
                    <div class="form-grupo">
                        <label for="rec-email">E-mail cadastrado</label>
                        <input type="email" id="rec-email" class="input-campo" placeholder="seuemail@exemplo.com" required>
                    </div>
                    <button type="submit" class="btn btn-primary" style="width: 100%;">Enviar link de recuperação</button>
                </form>
            `);

            document.getElementById('form-recuperar')?.addEventListener('submit', (e) => {
                e.preventDefault();
                const emailRec = document.getElementById('rec-email').value.trim();
                if (!emailRec || !emailRec.includes('@')) {
                    window.mostrarToast?.('Informe um e-mail válido.', 'erro');
                    return;
                }
                modalAuth.classList.remove('aberto');
                modalAuth.setAttribute('aria-hidden', 'true');
                window.mostrarToast?.(`Se o e-mail ${emailRec} existir, enviamos as instruções!`, 'sucesso');
            });
        });

        // Submeter Login
        formLogin?.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('login-email').value.trim();
            const senha = document.getElementById('login-senha').value;
            const lembrar = document.getElementById('login-lembrar').checked;
            const erroEmail = document.getElementById('erro-login-email');
            const erroSenha = document.getElementById('erro-login-senha');
            erroEmail.textContent = '';
            erroSenha.textContent = '';

            if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                erroEmail.textContent = 'Informe um endereço de e-mail válido.';
                return;
            }
            if (!senha) {
                erroSenha.textContent = 'Digite sua senha para continuar.';
                return;
            }

            const usuarios = obterUsuarios();
            const usuario = usuarios.find(
                (u) => u.email.toLowerCase() === email.toLowerCase() && u.senhaHash === codificarSenha(senha)
            );

            if (!usuario) {
                erroSenha.textContent = 'E-mail ou senha incorretos. Tente novamente ou use a conta demo.';
                window.mostrarToast?.('Credenciais inválidas.', 'erro');
                return;
            }

            definirSessao(usuario.email, lembrar);
            atualizarNavbarAuth();
            window.mostrarToast?.(`Bem-vindo(a) de volta, ${usuario.nome.split(' ')[0]}!`, 'sucesso');

            const params = new URLSearchParams(window.location.search);
            const retorno = params.get('retorno');
            if (retorno && /^[a-z0-9_-]+\.html$/i.test(retorno) && retorno !== 'login.html') {
                setTimeout(() => {
                    window.location.href = retorno;
                }, 700);
            } else {
                renderizarEstado();
            }
        });

        // Submeter Cadastro
        formCadastro?.addEventListener('submit', (e) => {
            e.preventDefault();
            const nome = document.getElementById('cad-nome').value.trim();
            const email = document.getElementById('cad-email').value.trim();
            const senha = document.getElementById('cad-senha').value;
            const confirmar = document.getElementById('cad-confirmar').value;

            const erros = {
                nome: document.getElementById('erro-cad-nome'),
                email: document.getElementById('erro-cad-email'),
                senha: document.getElementById('erro-cad-senha'),
                confirmar: document.getElementById('erro-cad-confirmar')
            };
            Object.values(erros).forEach((el) => (el.textContent = ''));

            let valido = true;
            if (nome.length < 3) {
                erros.nome.textContent = 'Digite seu nome completo (mínimo 3 caracteres).';
                valido = false;
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                erros.email.textContent = 'Informe um e-mail válido.';
                valido = false;
            }
            if (senha.length < 6) {
                erros.senha.textContent = 'A senha deve conter pelo menos 6 caracteres.';
                valido = false;
            }
            if (senha !== confirmar) {
                erros.confirmar.textContent = 'As senhas não coincidem.';
                valido = false;
            }
            if (!valido) return;

            const usuarios = obterUsuarios();
            if (usuarios.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
                erros.email.textContent = 'Este e-mail já está cadastrado. Faça login.';
                return;
            }

            const novoUsuario = {
                id: `usr-${Date.now()}`,
                nome,
                email,
                senhaHash: codificarSenha(senha),
                matriculas: {},
                favoritos: []
            };
            usuarios.push(novoUsuario);
            salvarUsuarios(usuarios);
            definirSessao(email, true);
            atualizarNavbarAuth();
            formCadastro.reset();
            window.mostrarToast?.('Conta criada com sucesso! Bem-vindo(a) à G.T - Cursos.', 'sucesso');
            renderizarEstado();
        });

        // Botão Sair
        document.getElementById('btn-sair')?.addEventListener('click', () => {
            window.GTAuth.logout();
            renderizarEstado();
        });

        // Renderizar Dashboard do Aluno
        function renderizarDashboard(user) {
            document.getElementById('dash-avatar').textContent = gerarIniciais(user.nome);
            document.getElementById('dash-nome').textContent = `Olá, ${user.nome}!`;
            document.getElementById('dash-email').textContent = user.email;

            const listaMat = document.getElementById('lista-matriculados');
            const listaFav = document.getElementById('lista-favoritos');
            const matriculas = Object.entries(user.matriculas || {});

            if (matriculas.length === 0) {
                listaMat.innerHTML = `
                    <p style="color: var(--text-muted); font-size: 0.92rem;">
                        Você ainda não está matriculado em nenhum curso.
                        <a href="cursos.html" class="link-acao">Explorar catálogo &rarr;</a>
                    </p>
                `;
            } else {
                listaMat.innerHTML = matriculas
                    .map(([cursoId, progresso]) => {
                        const info = CURSOS_TITULOS[cursoId] || { titulo: cursoId, carga: '30 horas', categoria: 'Curso' };
                        const concluido = progresso >= 100;
                        return `
                            <div class="curso-matriculado-item">
                                <div class="curso-matriculado-topo">
                                    <div>
                                        <strong style="color: var(--primary-deep);">${info.titulo}</strong>
                                        <div style="font-size: 0.8rem; color: var(--text-muted);">${info.categoria} &bull; ${info.carga}</div>
                                    </div>
                                    <span class="badge-matriculado">${progresso}%</span>
                                </div>
                                <div class="barra-progresso">
                                    <div class="barra-progresso-fill" style="width: ${progresso}%;"></div>
                                </div>
                                <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                                    ${
                                        concluido
                                            ? `<button type="button" class="btn btn-primary btn-sm" data-certificado="${cursoId}">Emitir Certificado</button>`
                                            : `<button type="button" class="btn btn-primary btn-sm" data-avancar="${cursoId}">Concluir próxima aula (+20%)</button>`
                                    }
                                    <button type="button" class="btn btn-outline btn-sm" data-cancelar="${cursoId}">Remover</button>
                                </div>
                            </div>
                        `;
                    })
                    .join('');
            }

            const favoritos = user.favoritos || [];
            if (favoritos.length === 0) {
                listaFav.innerHTML = `
                    <p style="color: var(--text-muted); font-size: 0.92rem;">
                        Nenhum curso favoritado ainda. Clique no coração no catálogo para salvar cursos aqui.
                    </p>
                `;
            } else {
                listaFav.innerHTML = favoritos
                    .map((cursoId) => {
                        const info = CURSOS_TITULOS[cursoId] || { titulo: cursoId, carga: '30 horas', categoria: 'Curso' };
                        const jaMat = window.GTAuth.estaMatriculado(cursoId);
                        return `
                            <div class="curso-matriculado-item">
                                <div class="curso-matriculado-topo" style="margin-bottom: 6px;">
                                    <strong style="color: var(--primary-deep);">${info.titulo}</strong>
                                    <span style="font-size: 0.78rem; color: var(--text-muted);">${info.carga}</span>
                                </div>
                                <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                                    ${
                                        jaMat
                                            ? `<span class="badge-matriculado">Matriculado</span>`
                                            : `<button type="button" class="btn btn-primary btn-sm" data-matricular-fav="${cursoId}">Matricular-se</button>`
                                    }
                                    <button type="button" class="btn btn-outline btn-sm" data-remover-fav="${cursoId}">Desfavoritar</button>
                                </div>
                            </div>
                        `;
                    })
                    .join('');
            }
        }

        // Delegação de eventos no dashboard
        secaoDashboard.addEventListener('click', (e) => {
            const btnAvancar = e.target.closest('[data-avancar]');
            const btnCancelar = e.target.closest('[data-cancelar]');
            const btnCert = e.target.closest('[data-certificado]');
            const btnMatFav = e.target.closest('[data-matricular-fav]');
            const btnRemFav = e.target.closest('[data-remover-fav]');

            if (btnAvancar) {
                window.GTAuth.avancarProgresso(btnAvancar.dataset.avancar);
                renderizarEstado();
            } else if (btnCancelar) {
                window.GTAuth.cancelarMatricula(btnCancelar.dataset.cancelar);
                renderizarEstado();
            } else if (btnMatFav) {
                window.GTAuth.matricular(btnMatFav.dataset.matricularFav);
                renderizarEstado();
            } else if (btnRemFav) {
                window.GTAuth.toggleFavorito(btnRemFav.dataset.removerFav);
                renderizarEstado();
            } else if (btnCert) {
                const user = getUsuarioAtual();
                const info = CURSOS_TITULOS[btnCert.dataset.certificado] || { titulo: 'Curso G.T - Cursos', carga: '40 horas' };
                const dataHoje = new Date().toLocaleDateString('pt-BR');
                abrirModalAuth(`
                    <div style="text-align: center; padding: 14px; border: 3px double var(--primary); border-radius: 14px; background: var(--bg-surface);">
                        <span class="secao-tag" style="margin-bottom: 12px;">Certificado Digital Verificado</span>
                        <h3 style="font-size: 1.5rem; margin-bottom: 10px;">G.T - Cursos</h3>
                        <p style="font-size: 0.92rem; color: var(--text-muted);">Certificamos que</p>
                        <p style="font-size: 1.35rem; font-weight: 800; color: var(--primary-dark); margin: 8px 0;">${user.nome}</p>
                        <p style="font-size: 0.92rem; color: var(--text-muted);">
                            concluiu com êxito o curso <strong>${info.titulo}</strong> com carga horária de <strong>${info.carga}</strong>.
                        </p>
                        <p style="font-size: 0.82rem; color: var(--text-muted); margin-top: 16px;">
                            Emitido em ${dataHoje} &bull; Código: GT-${Math.floor(100000 + Math.random() * 900000)}
                        </p>
                    </div>
                `);
            }
        });

        function renderizarEstado() {
            const user = getUsuarioAtual();
            if (user) {
                secaoAuth.classList.add('hidden');
                secaoDashboard.classList.remove('hidden');
                heroTitulo.textContent = 'Painel do Aluno';
                heroSubtitulo.textContent = 'Acompanhe seu progresso, gerencie favoritos e emita seus certificados digitais.';
                renderizarDashboard(user);
            } else {
                secaoAuth.classList.remove('hidden');
                secaoDashboard.classList.add('hidden');
                heroTitulo.textContent = 'Área do Aluno';
                heroSubtitulo.textContent = 'Entre com sua conta ou cadastre-se gratuitamente para acompanhar seus cursos e certificados.';
            }
        }

        renderizarEstado();
    }

    atualizarNavbarAuth();
    inicializarPaginaLogin();
})();
