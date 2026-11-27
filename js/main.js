document.addEventListener("DOMContentLoaded", () => {
    initScrollReveal();
    initFilters();
    initParticles("particles-cobblemon", "#34d399", "float");
    initParticles("particles-embers", "#fb7185", "rise");
});

/* =========================================
   1. ANIMACIÓN AL HACER SCROLL (REVEAL)
   ========================================= */
function initScrollReveal() {
    const reveals = document.querySelectorAll(".reveal");
    if (!reveals.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    }, { threshold: 0.12 });

    reveals.forEach(el => observer.observe(el));
}

/* =========================================
   2. COPIAR IP DEL SERVIDOR
   ========================================= */
function copyIP(ipText, boxElement) {
    navigator.clipboard.writeText(ipText).then(() => {
        const btnSpan = boxElement.querySelector(".copy-btn span");
        const icon = boxElement.querySelector(".copy-btn i");
        
        btnSpan.textContent = "¡Copiada!";
        icon.className = "ph-bold ph-check";

        setTimeout(() => {
            btnSpan.textContent = "Copiar";
            icon.className = "ph-bold ph-copy";
        }, 2200);
    });
}

/* =========================================
   3. FILTROS INTERACTIVOS (COBBLEMON)
   ========================================= */
function initFilters() {
    const tabContainers = document.querySelectorAll(".filter-tabs");
    tabContainers.forEach(container => {
        const buttons = container.querySelectorAll(".tab-btn");
        const targetGrid = document.getElementById(container.dataset.target);
        if (!targetGrid) return;

        const cards = targetGrid.querySelectorAll(".info-card");

        buttons.forEach(btn => {
            btn.addEventListener("click", () => {
                buttons.forEach(b => b.classList.remove("active"));
                btn.classList.add("active");

                const filter = btn.dataset.filter;
                cards.forEach(card => {
                    if (filter === "all" || card.dataset.category === filter) {
                        card.style.display = "block";
                    } else {
                        card.style.display = "none";
                    }
                });
            });
        });
    });
}

/* =========================================
   4. PESTAÑAS DE LORE (DARK SOULS / DREHMAL)
   ========================================= */
function openLore(evt, chapterId) {
    const contents = document.querySelectorAll(".lore-content");
    const tabs = document.querySelectorAll(".lore-tab");

    contents.forEach(c => c.classList.remove("active"));
    tabs.forEach(t => t.classList.remove("active"));

    document.getElementById(chapterId).classList.add("active");
    evt.currentTarget.classList.add("active");
}

/* =========================================
   5. SISTEMA DE PARTÍCULAS EN PORTADA
   ========================================= */
function initParticles(canvasId, color, mode) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let width, height;
    const particles = [];
    const count = 35;

    function resize() {
        width = canvas.width = canvas.parentElement.offsetWidth;
        height = canvas.height = canvas.parentElement.offsetHeight;
    }

    window.addEventListener("resize", resize);
    resize();

    for (let i = 0; i < count; i++) {
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            r: Math.random() * 2.5 + 1,
            vx: (Math.random() - 0.5) * 0.6,
            vy: mode === "rise" ? -(Math.random() * 0.9 + 0.3) : (Math.random() - 0.5) * 0.5,
            alpha: Math.random() * 0.6 + 0.2
        });
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;

            if (p.y < 0) p.y = height;
            if (p.y > height) p.y = 0;
            if (p.x < 0) p.x = width;
            if (p.x > width) p.x = 0;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = color;
            ctx.globalAlpha = p.alpha;
            ctx.fill();
        });
        requestAnimationFrame(animate);
    }

    animate();
}

/* =========================================
   6. ROTACIÓN SEMANAL Y TIMELINE INTERACTIVO
   ========================================= */
function initServerRotation() {
    const statusText = document.getElementById("rotationStatusText");
    if (!statusText) return;

    const day = new Date().getDay(); // 0 = Dom, 1 = Lun ... 6 = Sáb
    const isCobbleDay = day >= 1 && day <= 3;

    // Resaltar el día actual en la píldora de 7 días
    document.querySelectorAll(".day-node").forEach(node => {
        if (Number(node.dataset.day) === day) {
            node.classList.add("is-today");
        }
    });

    const cobbleCard = document.getElementById("rotCardCobblemon");
    const soulsCard = document.getElementById("rotCardDarkSouls");
    const cobbleTag = document.getElementById("stateTagCobblemon");
    const soulsTag = document.getElementById("stateTagDarkSouls");
    const cobbleChip = document.getElementById("badge-schedule-cobble");
    const soulsChip = document.getElementById("badge-schedule-souls");

    const dayNames = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
    const todayName = dayNames[day];

    if (isCobbleDay) {
        statusText.innerHTML = `Hoy es <strong>${todayName}</strong> — Turno Multiplayer activo en <strong>Jardín Pokémon</strong>.`;
        cobbleCard?.classList.add("active-turn");
        if (cobbleTag) {
            cobbleTag.textContent = "EN TURNO HOY";
            cobbleTag.classList.add("open-now");
        }
        if (soulsTag) soulsTag.textContent = "ABRE EL JUEVES";
        cobbleChip?.classList.add("is-active-day");
    } else {
        statusText.innerHTML = `Hoy es <strong>${todayName}</strong> — Turno Multiplayer activo en <strong>Dark Souls</strong>.`;
        soulsCard?.classList.add("active-turn");
        if (soulsTag) {
            soulsTag.textContent = "EN TURNO HOY";
            soulsTag.classList.add("open-now");
        }
        if (cobbleTag) cobbleTag.textContent = "ABRE EL LUNES";
        soulsChip?.classList.add("is-active-day");
    }
}

/* =========================================
   7. EFECTO SPOTLIGHT AL MOVER EL CURSOR
   ========================================= */
function initSpotlightEffect() {
    const surfaces = document.querySelectorAll(".spotlight-surface");
    surfaces.forEach(surface => {
        surface.addEventListener("mousemove", (e) => {
            const rect = surface.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            surface.style.setProperty("--mouse-x", `${x}px`);
            surface.style.setProperty("--mouse-y", `${y}px`);
        });
    });
}