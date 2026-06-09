document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================
    // 1. MENU RESPONSIVO MOBILE
    // ==========================================
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");
    const navLinks = document.querySelectorAll(".nav-menu a");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", () => {
            menuToggle.classList.toggle("active");
            navMenu.classList.toggle("active");
        });

        navLinks.forEach(link => {
            link.addEventListener("click", () => {
                menuToggle.classList.remove("active");
                navMenu.classList.remove("active");
            });
        });
    }

    // ==========================================
    // 2. EFEITOS DE SCROLL (NAVBAR & BOTÃO TOPO)
    // ==========================================
    const navbar = document.getElementById("navbar");
    const backToTop = document.getElementById("backToTop");

    window.addEventListener("scroll", () => {
        const scrollPos = window.scrollY;

        // Navbar compacta/opaca
        if (scrollPos > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }

        // Visibilidade do botão voltar ao topo
        if (scrollPos > 400) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }
    });

    if (backToTop) {
        backToTop.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    // ==========================================
    // 3. ANIMAÇÃO DE ELEMENTOS (REVEAL ON SCROLL)
    // ==========================================
    const revealElements = document.querySelectorAll(".reveal");

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                
                // Se for uma categoria de habilidades, anima as barras internas
                if (entry.target.classList.contains("skills-category")) {
                    const progressBars = entry.target.querySelectorAll(".progress");
                    progressBars.forEach(bar => {
                        const targetWidth = bar.getAttribute("data-width");
                        bar.style.width = targetWidth;
                    });
                }
            }
        });
    }, { threshold: 0.15 });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // ==========================================
    // 4. VALIDAÇÃO DO FORMULÁRIO DE CONTACTO
    // ==========================================
    const form = document.getElementById("contactForm");
    const successAlert = document.getElementById("successAlert");

    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            
            let isValid = true;
            const nome = document.getElementById("nome");
            const email = document.getElementById("email");
            const mensagem = document.getElementById("mensagem");

            // Reset de mensagens de erro
            document.querySelectorAll(".error-message").forEach(msg => msg.style.display = "none");

            // Validação Nome
            if (!nome.value.trim()) {
                document.getElementById("errorNome").style.display = "block";
                isValid = false;
            }

            // Validação Email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email.value.trim())) {
                document.getElementById("errorEmail").style.display = "block";
                isValid = false;
            }

            // Validação Mensagem
            if (!mensagem.value.trim()) {
                document.getElementById("errorMensagem").style.display = "block";
                isValid = false;
            }

            // Se for válido, simula o sucesso do envio
            if (isValid) {
                successAlert.style.display = "block";
                form.reset();
                
                setTimeout(() => {
                    successAlert.style.display = "none";
                }, 5000);
            }
        });
    }

    // ==========================================
    // 5. FONDO DE PARTÍCULAS INTERATIVO (CANVAS)
    // ==========================================
    const canvas = document.getElementById("particleCanvas");
    if (canvas) {
        const ctx = canvas.getContext("2d");
        let particles = [];
        const particleCount = 60;

        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        window.addEventListener("resize", resizeCanvas);
        resizeCanvas();

        class Particle {
            constructor() {
                this.reset();
            }

            reset() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 1;
                this.speedX = (Math.random() - 0.5) * 0.4;
                this.speedY = (Math.random() - 0.5) * 0.4;
                this.alpha = Math.random() * 0.5 + 0.2;
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
                    this.reset();
                }
            }

            draw() {
                ctx.save();
                ctx.globalAlpha = this.alpha;
                ctx.fillStyle = "#A78BFA"; // Roxo Claro do tema
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            }
        }

        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Desenhar conexões de rede discretas entre partículas próximas
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < 100) {
                        ctx.beginPath();
                        ctx.strokeStyle = "rgba(124, 58, 237, " + (0.15 - distance / 700) + ")";
                        ctx.lineWidth = 0.8;
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }

            particles.forEach(p => {
                p.update();
                p.draw();
            });

            requestAnimationFrame(animate);
        };

        animate();
    }
});