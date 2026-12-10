document.addEventListener("DOMContentLoaded", () => {
    initScrollReveal();
    initFilters();
    initServerRotation();
    initSpotlightEffect();
    initExtensionDrawer();

    // Partículas diferenciadas por servidor
    initCobblemonParticles("particles-cobblemon");
    initDarkSoulsParticles("particles-embers");
    initJardinParticles("particles-jardin");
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

        if (btnSpan) btnSpan.textContent = "¡Copiada!";
        if (icon) icon.className = "ph-bold ph-check";

        setTimeout(() => {
            if (btnSpan) btnSpan.textContent = "Copiar";
            if (icon) icon.className = "ph-bold ph-copy";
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
5. PARTÍCULAS DIFERENCIADAS POR SERVIDOR
   ========================================= */

// A) Jardín Pokémon: esporas/hojas esmeralda y celestes ondulantes
function initCobblemonParticles(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let width, height;
    const count = 34;
    const palette = ["#34d399", "#6ee7b7", "#38bdf8"];

    function resize() {
        width = canvas.width = canvas.parentElement.offsetWidth;
        height = canvas.height = canvas.parentElement.offsetHeight;
    }
    window.addEventListener("resize", resize);
    resize();

    const items = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 4 + 2.5,
        vy: -(Math.random() * 0.55 + 0.25),
        swaySpeed: Math.random() * 0.02 + 0.01,
        swayAmp: Math.random() * 0.9 + 0.4,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.03,
        alpha: Math.random() * 0.55 + 0.25,
        color: palette[i % palette.length]
    }));

    function animate() {
        ctx.clearRect(0, 0, width, height);
        items.forEach(p => {
            p.phase += p.swaySpeed;
            p.x += Math.cos(p.phase) * p.swayAmp;
            p.y += p.vy;
            p.rot += p.vRot;

            if (p.y < -15) p.y = height + 15;
            if (p.x < -15) p.x = width + 15;
            if (p.x > width + 15) p.x = -15;

            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.globalAlpha = p.alpha;
            ctx.fillStyle = p.color;

            // Forma de pequeña hoja/espora ovalada
            ctx.beginPath();
            ctx.ellipse(0, 0, p.size * 1.35, p.size * 0.65, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        });
        requestAnimationFrame(animate);
    }
    animate();
}

// B) Dark Souls: brasas incandescentes rojizas y doradas que ascienden
function initDarkSoulsParticles(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let width, height;
    const count = 42;
    const palette = ["#fb7185", "#e11d48", "#f59e0b"];

    function resize() {
        width = canvas.width = canvas.parentElement.offsetWidth;
        height = canvas.height = canvas.parentElement.offsetHeight;
    }
    window.addEventListener("resize", resize);
    resize();

    const embers = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2.4 + 0.9,
        vx: (Math.random() - 0.5) * 0.7,
        vy: -(Math.random() * 1.3 + 0.5),
        flicker: Math.random() * Math.PI * 2,
        alpha: Math.random() * 0.75 + 0.2,
        color: palette[i % palette.length]
    }));

    function animate() {
        ctx.clearRect(0, 0, width, height);
        embers.forEach(p => {
            p.flicker += 0.08;
            p.x += p.vx + Math.sin(p.flicker) * 0.25;
            p.y += p.vy;

            if (p.y < -10) {
                p.y = height + 10;
                p.x = Math.random() * width;
            }
            if (p.x < 0) p.x = width;
            if (p.x > width) p.x = 0;

            const pulseAlpha = Math.max(0.08, p.alpha * (0.65 + 0.35 * Math.sin(p.flicker)));

            ctx.save();
            ctx.globalAlpha = pulseAlpha;
            ctx.shadowBlur = 10;
            ctx.shadowColor = p.color;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        });
        requestAnimationFrame(animate);
    }
    animate();
}

// C) El Jardín (Artemis / Multiplataforma): destellos de rocío cian y agua con brillo suave
function initJardinParticles(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let width, height;
    const count = 30;
    const palette = ["#67e8f9", "#22d3ee", "#bae6fd"];

    function resize() {
        width = canvas.width = canvas.parentElement.offsetWidth;
        height = canvas.height = canvas.parentElement.offsetHeight;
    }
    window.addEventListener("resize", resize);
    resize();

    const wisps = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2.8 + 1.2,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        glowPhase: Math.random() * Math.PI * 2,
        color: palette[i % palette.length]
    }));

    function animate() {
        ctx.clearRect(0, 0, width, height);
        wisps.forEach(p => {
            p.glowPhase += 0.035;
            p.x += p.vx;
            p.y += p.vy;

            if (p.y < 0) p.y = height;
            if (p.y > height) p.y = 0;
            if (p.x < 0) p.x = width;
            if (p.x > width) p.x = 0;

            const alpha = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(p.glowPhase));

            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fill();

            // Halo suave alrededor del destello
            ctx.globalAlpha = alpha * 0.25;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r * 2.6, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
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

    const day = new Date().getDay();
    const isCobbleDay = day >= 1 && day <= 3;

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

/* =========================================
8. TOGGLE DE EXTENSIÓN (SI SE USA)
   ========================================= */
function initExtensionDrawer() {
    const ext = document.getElementById("crossplayExt");
    const toggle = document.getElementById("extensionToggle");
    if (!ext || !toggle) return;

    toggle.addEventListener("click", (e) => {
        e.stopPropagation();
        ext.classList.toggle("is-open");
    });

    document.addEventListener("click", (e) => {
        if (!ext.contains(e.target)) {
            ext.classList.remove("is-open");
        }
    });
}
