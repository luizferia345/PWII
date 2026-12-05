(function () {
    // ================= PREVIEW DE CURSOS NA HOME =================
    const PREVIEW_HOME = {
        'php-mvc': {
            titulo: 'Curso de PHP 7 em MVC',
            categoria: 'Web Design • Intermediário • 40 horas',
            professor: 'Prof. Gabriel Teixeira',
            descricao: 'Aprenda a criar sistemas completos em PHP 7 com arquitetura MVC, PDO, segurança e autenticação de usuários.',
            modulos: [
                'Fundamentos e orientação a objetos no PHP 7',
                'Estruturação profissional em MVC',
                'Conexão segura com MySQL utilizando PDO',
                'Projeto final completo com painel administrativo'
            ]
        },
        'aspnet-mvc': {
            titulo: 'Curso de ASP.NET MVC',
            categoria: 'Web Design • Avançado • 56 horas',
            professor: 'Profa. Renata Mendes',
            descricao: 'Uma trilha completa com 14 módulos voltados para aplicações corporativas robustas com C# e ASP.NET MVC.',
            modulos: [
                'Arquitetura MVC com C# e Views Razor',
                'Persistência com Entity Framework e Migrations',
                'Validação de dados e controle de permissões',
                'Publicação em nuvem e boas práticas de mercado'
            ]
        },
        'prog-web': {
            titulo: 'Programação Web Completa',
            categoria: 'Web Design • Iniciante • 36 horas',
            professor: 'Profa. Beatriz Prado',
            descricao: 'Ideal para quem quer começar do zero em HTML5, CSS3, JavaScript moderno e PHP com projetos práticos.',
            modulos: [
                'HTML5 semântico e boas práticas de estrutura',
                'CSS3 responsivo com Flexbox, Grid e animações',
                'JavaScript interativo para aplicações reais',
                'Introdução ao back-end com PHP'
            ]
        }
    };

    const modalCurso = document.getElementById('modal-curso');
    const modalConteudo = document.getElementById('modal-curso-conteudo');

    document.querySelectorAll('[data-preview-curso]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const id = btn.dataset.previewCurso;
            const curso = PREVIEW_HOME[id];
            if (!curso || !modalCurso || !modalConteudo) return;
            const matriculado = window.GTAuth?.estaMatriculado(id);

            modalConteudo.innerHTML = `
                <span class="secao-tag" style="margin-bottom: 10px;">${curso.categoria}</span>
                <h3 style="font-size: 1.48rem; margin-bottom: 6px;">${curso.titulo}</h3>
                <p style="font-size: 0.88rem; color: var(--primary-deep); font-weight: 700; margin-bottom: 12px;">${curso.professor}</p>
                <p style="color: var(--text-muted); font-size: 0.94rem; margin-bottom: 14px;">${curso.descricao}</p>
                <h4 style="font-size: 0.98rem; margin-bottom: 6px;">Conteúdo programático:</h4>
                <ul class="modal-lista">
                    ${curso.modulos.map((m) => `<li>${m}</li>`).join('')}
                </ul>
                <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                    ${
                        matriculado
                            ? `<a href="login.html" class="btn btn-primary">Continuar na Área do Aluno</a>`
                            : `<button type="button" class="btn btn-primary" id="btn-home-matricular" data-id="${id}">Matricular-se agora</button>`
                    }
                    <a href="cursos.html" class="btn btn-outline">Ver catálogo completo</a>
                </div>
            `;

            modalCurso.classList.add('aberto');
            modalCurso.setAttribute('aria-hidden', 'false');

            document.getElementById('btn-home-matricular')?.addEventListener('click', (e) => {
                const cursoId = e.currentTarget.dataset.id;
                if (window.GTAuth?.matricular(cursoId)) {
                    modalCurso.classList.remove('aberto');
                    modalCurso.setAttribute('aria-hidden', 'true');
                }
            });
        });
    });

    // ================= NEWSLETTER (INDEX) =================
    const formNewsletter = document.getElementById('form-newsletter');
    formNewsletter?.addEventListener('submit', (e) => {
        e.preventDefault();
        const inputEmail = document.getElementById('newsletter-email');
        const email = inputEmail.value.trim();

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            window.mostrarToast?.('Por favor, digite um e-mail válido.', 'erro');
            inputEmail.focus();
            return;
        }

        const inscritos = JSON.parse(localStorage.getItem('gtcursos_newsletter_v1') || '[]');
        if (!inscritos.includes(email.toLowerCase())) {
            inscritos.push(email.toLowerCase());
            localStorage.setItem('gtcursos_newsletter_v1', JSON.stringify(inscritos));
        }

        inputEmail.value = '';
        window.mostrarToast?.('Inscrição confirmada! Você receberá nossas novidades por e-mail.', 'sucesso');
    });

    // ================= FILTRO DE PROFESSORES =================
    const filtroProf = document.getElementById('filtro-professores');
    const gridProf = document.getElementById('grid-professores');
    if (filtroProf && gridProf) {
        filtroProf.addEventListener('click', (e) => {
            const btn = e.target.closest('.pill-btn');
            if (!btn) return;
            const area = btn.dataset.area;

            filtroProf.querySelectorAll('.pill-btn').forEach((p) => p.classList.remove('ativo'));
            btn.classList.add('ativo');

            gridProf.querySelectorAll('.prof-card').forEach((card) => {
                const visivel = area === 'todos' || card.dataset.area === area;
                card.classList.toggle('hidden', !visivel);
                if (visivel) {
                    card.classList.add('is-visible');
                }
            });
        });
    }

    // ================= FORMULÁRIO DE CONTATO & FAQ =================
    const formContato = document.getElementById('form-contato');
    if (formContato) {
        const nomeEl = document.getElementById('contato-nome');
        const emailEl = document.getElementById('contato-email');
        const telEl = document.getElementById('contato-telefone');
        const assuntoEl = document.getElementById('contato-assunto');
        const msgEl = document.getElementById('contato-mensagem');
        const contadorChars = document.getElementById('contador-caracteres');
        const btnEnviar = document.getElementById('btn-enviar-contato');

        // Preencher automaticamente se o aluno estiver logado
        const usuario = window.GTAuth?.getUsuarioAtual();
        if (usuario) {
            if (!nomeEl.value) nomeEl.value = usuario.nome;
            if (!emailEl.value) emailEl.value = usuario.email;
        }

        // Máscara de telefone brasileiro
        telEl?.addEventListener('input', () => {
            let digitos = telEl.value.replace(/\D/g, '').slice(0, 11);
            if (digitos.length > 6) {
                telEl.value = `(${digitos.slice(0, 2)}) ${digitos.slice(2, digitos.length === 11 ? 7 : 6)}-${digitos.slice(digitos.length === 11 ? 7 : 6)}`;
            } else if (digitos.length > 2) {
                telEl.value = `(${digitos.slice(0, 2)}) ${digitos.slice(2)}`;
            } else if (digitos.length > 0) {
                telEl.value = `(${digitos}`;
            }
        });

        // Contador de caracteres da mensagem
        msgEl?.addEventListener('input', () => {
            if (contadorChars) contadorChars.textContent = String(msgEl.value.length);
        });

        formContato.addEventListener('submit', (e) => {
            e.preventDefault();
            const erros = {
                nome: document.getElementById('erro-nome'),
                email: document.getElementById('erro-email'),
                telefone: document.getElementById('erro-telefone'),
                assunto: document.getElementById('erro-assunto'),
                mensagem: document.getElementById('erro-mensagem')
            };
            Object.values(erros).forEach((el) => {
                if (el) el.textContent = '';
            });

            let valido = true;
            if (nomeEl.value.trim().length < 3) {
                erros.nome.textContent = 'Informe seu nome completo.';
                valido = false;
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value.trim())) {
                erros.email.textContent = 'Informe um e-mail válido.';
                valido = false;
            }
            if (!assuntoEl.value) {
                erros.assunto.textContent = 'Escolha o assunto da mensagem.';
                valido = false;
            }
            if (msgEl.value.trim().length < 10) {
                erros.mensagem.textContent = 'Escreva uma mensagem com pelo menos 10 caracteres.';
                valido = false;
            }
            if (!valido) return;

            btnEnviar.disabled = true;
            btnEnviar.textContent = 'Enviando...';

            setTimeout(() => {
                const historico = JSON.parse(localStorage.getItem('gtcursos_mensagens_v1') || '[]');
                historico.push({
                    nome: nomeEl.value.trim(),
                    email: emailEl.value.trim(),
                    telefone: telEl.value.trim(),
                    assunto: assuntoEl.value,
                    mensagem: msgEl.value.trim(),
                    data: new Date().toISOString()
                });
                localStorage.setItem('gtcursos_mensagens_v1', JSON.stringify(historico));

                formContato.reset();
                if (contadorChars) contadorChars.textContent = '0';
                btnEnviar.disabled = false;
                btnEnviar.textContent = 'Enviar mensagem';
                window.mostrarToast?.('Mensagem enviada com sucesso! Retornaremos em breve.', 'sucesso');
            }, 600);
        });
    }

    // FAQ Accordion
    const faqList = document.getElementById('faq-list');
    faqList?.addEventListener('click', (e) => {
        const botao = e.target.closest('.faq-pergunta');
        if (!botao) return;
        const item = botao.closest('.faq-item');
        const resposta = item.querySelector('.faq-resposta');
        const jaAberto = item.classList.contains('aberto');

        faqList.querySelectorAll('.faq-item').forEach((outro) => {
            outro.classList.remove('aberto');
            outro.querySelector('.faq-pergunta')?.setAttribute('aria-expanded', 'false');
            const resp = outro.querySelector('.faq-resposta');
            if (resp) resp.style.maxHeight = null;
        });

        if (!jaAberto) {
            item.classList.add('aberto');
            botao.setAttribute('aria-expanded', 'true');
            resposta.style.maxHeight = `${resposta.scrollHeight}px`;
        }
    });
})();
