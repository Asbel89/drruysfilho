document.addEventListener('DOMContentLoaded', function() {
    // Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav');

    if (menuToggle && nav) {
        menuToggle.addEventListener('click', () => {
            nav.classList.toggle('active');
        });

        // Close menu when clicking a link
        nav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('active');
            });
        });
    }

    // Before/After Slider
    const container = document.getElementById('before-after-container');
    if (container) {
        let isDragging = false;

        const updateSlider = (x) => {
            const rect = container.getBoundingClientRect();
            let position = ((x - rect.left) / rect.width) * 100;
            position = Math.max(0, Math.min(100, position));

            const before = container.querySelector('.before');
            const slider = container.querySelector('.ba-slider');

            if (before && slider) {
                before.style.clipPath = `inset(0 ${100 - position}% 0 0)`;
                slider.style.left = `${position}%`;
            }
        };

        container.addEventListener('mousedown', (e) => {
            isDragging = true;
            updateSlider(e.clientX);
        });

        container.addEventListener('touchstart', (e) => {
            isDragging = true;
            updateSlider(e.touches[0].clientX);
        });

        document.addEventListener('mousemove', (e) => {
            if (isDragging) {
                updateSlider(e.clientX);
            }
        });

        document.addEventListener('touchmove', (e) => {
            if (isDragging) {
                updateSlider(e.touches[0].clientX);
            }
        });

        document.addEventListener('mouseup', () => isDragging = false);
        document.addEventListener('touchend', () => isDragging = false);
    }

    // Tabs
    const tabs = document.querySelectorAll('.tab-btn');
    const procedureTitle = document.getElementById('procedure-title');
    const procedureDescription = document.getElementById('procedure-description');
    const benefitsList = document.getElementById('benefits-list');

    const procedures = {
        catarata: {
            title: 'Cirurgia de Catarata com Lentes Premium',
            description: 'A cirurgia de catarata moderna utiliza técnicas de facoemulsificação com implante de lentes intraoculares premium. O procedimento é rápido, seguro e permite a recuperação visual em poucos dias.',
            benefits: [
                'Recuperação visual rápida',
                'Correção de grau simultânea',
                'Procedimento seguro e eficaz',
                'Resultado natural e duradouro'
            ],
            beforeClass: 'catarata-before',
            beforeDesc: 'Visão embaçada',
            beforeSymptoms: 'Dificuldade para enxergar\nVisão turva e opaca'
        },
        refrativa: {
            title: 'Cirurgia Refrativa (LASIK)',
            description: 'Procedimento avançado para correção definitiva do grau, utilizando tecnologia de laser de última geração. Liberdade total dos óculos.',
            benefits: [
                'Correção definitiva do grau',
                'Resultado imediato',
                'Procedimento ambulatorial',
                'Retorno rápido às atividades'
            ],
            beforeClass: 'refrativa-before',
            beforeDesc: 'Dependência de óculos',
            beforeSymptoms: 'Grau elevado\nDependência total de correção'
        },
        ceratocone: {
            title: 'Tratamento de Ceratocone',
            description: 'Tratamento personalizado para controle do ceratocone, desde lentes de contato especiais até crosslink e implante de anel de Ferrara.',
            benefits: [
                'Controle da progressão',
                'Melhora da acuidade visual',
                'Diversas opções de tratamento',
                'Preservação da saúde ocular'
            ],
            beforeClass: 'ceratocone-before',
            beforeDesc: 'Visão distorcida',
            beforeSymptoms: 'Astigmatismo irregular\nVisão deformada'
        }
    };

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const procedure = procedures[tab.dataset.tab];
            if (procedure && procedureTitle && procedureDescription && benefitsList) {
                procedureTitle.textContent = procedure.title;
                procedureDescription.textContent = procedure.description;

                const beforeDesc = container.querySelector('.ba-vision p:first-of-type');
                const beforeSymptoms = container.querySelector('.ba-symptoms');

                benefitsList.innerHTML = procedure.benefits.map(b =>
                    `<li><i class="fas fa-check"></i> ${b}</li>`
                ).join('');
            }
        });
    });

    // Smooth Scroll for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Header scroll effect
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.15)';
        } else {
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.08)';
        }
    });

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.service-card, .factor, .contact-method, .gallery-item, .vision-btn').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });

    // Vision Simulator
    const visionBtns = document.querySelectorAll('.vision-btn');
    const visionOverlay = document.getElementById('visionOverlay');
    const conditionTitle = document.getElementById('conditionTitle');
    const conditionDescription = document.getElementById('conditionDescription');
    const conditionCause = document.getElementById('conditionCause');
    const conditionSymptoms = document.getElementById('conditionSymptoms');
    const conditionTreatment = document.getElementById('conditionTreatment');
    const infoBadge = document.querySelector('.info-badge');

    const visionConditions = {
        normal: {
            title: 'Visão Normal (Emmetropia)',
            description: 'A visão normal permite enxergar objetos de perto e de longe com clareza, sem necessidade de correção óptica. A córnea e o cristalino focam a luz corretamente na retina.',
            cause: 'Foco correto na retina',
            symptoms: 'Nenhum - visão clara',
            treatment: 'Não necessário',
            overlayClass: '',
            badgeClass: 'normal',
            badgeIcon: 'fas fa-check-circle',
            badgeText: 'Visão Normal'
        },
        miopia: {
            title: 'Miopia',
            description: 'A miopia é um erro refrativo onde objetos próximos são vistos com clareza, mas objetos distantes aparecem embaçados. Ocorre quando o olho é muito longo ou a córnea é muito curvada.',
            cause: 'Olho muito longo ou córnea curvada',
            symptoms: 'Dificuldade para enxergar de longe, necessidade de apertar os olhos, dores de cabeça',
            treatment: 'Óculos, lentes de contato, cirurgia refrativa (LASIK)',
            overlayClass: 'miopia',
            badgeClass: 'miopia',
            badgeIcon: 'fas fa-eye-slash',
            badgeText: 'Miopia'
        },
        hipermetropia: {
            title: 'Hipermetropia',
            description: 'A hipermetropia é um erro refrativo onde objetos próximos são difíceis de enxergar com clareza. Pessoas com hipermetropia leve podem enxergar bem de longe, mas sentem dificuldade para ler ou usar o celular.',
            cause: 'Olho muito curto ou córnea plana',
            symptoms: 'Dificuldade para enxergar de perto, fadiga visual, dores de cabeça após leitura prolongada',
            treatment: 'Óculos, lentes de contato, cirurgia refrativa',
            overlayClass: 'hipermetropia',
            badgeClass: 'hipermetropia',
            badgeIcon: 'fas fa-low-vision',
            badgeText: 'Hipermetropia'
        },
        astigmatismo: {
            title: 'Astigmatismo',
            description: 'O astigmatismo é um erro refrativo causado por irregularidades na curvatura da córnea ou cristalino. Pode causar visão distorcida tanto de perto quanto de longe.',
            cause: 'Córnea ou cristalino com formato irregular',
            symptoms: 'Visão embaçada ou distorcida, fadiga visual, dores de cabeça, dificuldade para dirigir à noite',
            treatment: 'Óculos tóricos, lentes de contato tóricas, cirurgia refrativa',
            overlayClass: 'astigmatismo',
            badgeClass: 'astigmatismo',
            badgeIcon: 'fas fa-expand-arrows-alt',
            badgeText: 'Astigmatismo'
        },
        presbiopia: {
            title: 'Presbiopia (Visão da Terceira Idade)',
            description: 'A presbiopia é a dificuldade natural de enxergar de perto que ocorre com o envelhecimento, geralmente a partir dos 40 anos. O cristalino perde elasticidade e flexibilidade.',
            cause: 'Perda de elasticidade do cristalino com a idade',
            symptoms: 'Necessidade de afastar textos para ler, dificuldade para ler letras pequenas, fadiga visual',
            treatment: 'Óculos de leitura, lentes multifocais, cirurgia refrativa',
            overlayClass: 'presbiopia',
            badgeClass: 'presbiopia',
            badgeIcon: 'fas fa-glasses',
            badgeText: 'Presbiopia'
        }
    };

    visionBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            visionBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const condition = visionConditions[btn.dataset.vision];
            if (condition && visionOverlay) {
                visionOverlay.className = 'vision-overlay ' + condition.overlayClass;
                conditionTitle.textContent = condition.title;
                conditionDescription.textContent = condition.description;
                conditionCause.textContent = condition.cause;
                conditionSymptoms.textContent = condition.symptoms;
                conditionTreatment.textContent = condition.treatment;

                infoBadge.className = 'info-badge ' + condition.badgeClass;
                infoBadge.innerHTML = `<i class="${condition.badgeIcon}"></i><span>${condition.badgeText}</span>`;
            }
        });
    });

    // Form handling
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            const name = document.getElementById('name').value;
            const phone = document.getElementById('phone').value;
            const service = document.getElementById('service').value;
            const message = document.getElementById('message').value;

            let whatsappMessage = `Olá! Gostaria de agendar uma consulta.\n\n`;
            whatsappMessage += `*Nome:* ${name}\n`;
            whatsappMessage += `*Telefone:* ${phone}\n`;
            whatsappMessage += `*Serviço:* ${service}\n`;
            if (message) {
                whatsappMessage += `*Mensagem:* ${message}\n`;
            }

            const encodedMessage = encodeURIComponent(whatsappMessage);
            window.open(`https://wa.me/5512982098960?text=${encodedMessage}`, '_blank');
        });
    }
});
