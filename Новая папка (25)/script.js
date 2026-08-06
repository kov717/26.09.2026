// --- 1. ЛОГИКА ОТКРЫТИЯ КОНВЕРТА ---
function openEnvelope() {
    const envelope = document.getElementById('mainEnvelope');
    const overlay = document.getElementById('envelopeOverlay');
    
    envelope.classList.add('open-active');
    
    setTimeout(() => {
        overlay.classList.add('opened');
        document.body.style.overflowY = 'auto';
        document.body.style.overflowX = 'hidden';
        
        const firstReveal = document.querySelector('section .reveal');
        if (firstReveal) firstReveal.classList.add('active');
    }, 1500); 
}

// --- 2. МЯГКИЙ АДАПТИВНЫЙ ПАРАЛЛАКС ---
window.addEventListener('scroll', () => {
    const parallaxImages = document.querySelectorAll('.parallax-img');
    const windowHeight = window.innerHeight;

    parallaxImages.forEach(img => {
        const parent = img.parentElement;
        const rect = parent.getBoundingClientRect();

        if (rect.top < windowHeight && rect.bottom > 0) {
            const relativeScroll = (rect.top + rect.height / 2) / windowHeight;
            const translateY = (relativeScroll - 0.5) * 45; 
            img.style.transform = `scale(1.15) translateY(${translateY}px)`;
        }
    });
});

// --- 3. REVEAL ЭФФЕКТЫ ---
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && document.getElementById('envelopeOverlay').classList.contains('opened')) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });

revealElements.forEach(el => revealObserver.observe(el));

// --- 4. ПАДЕНИЕ ЛЕПЕСТКОВ РОЗ ---
const container = document.getElementById('petals-container');
const petalLayers = ['petal-background', 'petal-midground', 'petal-foreground'];
let activePetals = [];
const maxPetals = 20; 

let lastScrollTop = 0;
let scrollSpeed = 0;

window.addEventListener('scroll', () => {
    let st = window.pageYOffset || document.documentElement.scrollTop;
    scrollSpeed = Math.abs(st - lastScrollTop) * 0.25;
    lastScrollTop = st <= 0 ? 0 : st;
});

function createPetal() {
    if (activePetals.length >= maxPetals) return;

    const petal = document.createElement('div');
    const layer = petalLayers[Math.floor(Math.random() * petalLayers.length)];
    
    petal.classList.add('vintage-petal', layer);

    let baseSize = 9;
    if (layer === 'petal-foreground') baseSize = 22;
    if (layer === 'petal-background') baseSize = 6;
    
    const randomScale = Math.random() * 8 + baseSize;
    petal.style.width = randomScale + 'px';
    petal.style.height = (randomScale * 1.35) + 'px';
    
    let posX = Math.random() * window.innerWidth;
    let posY = -40;
    
    petal.style.left = posX + 'px';
    petal.style.top = posY + 'px';

    let speedY = Math.random() * 0.9 + 0.5;
    if (layer === 'petal-foreground') speedY *= 1.3;
    if (layer === 'petal-background') speedY *= 0.6;

    let speedX = Math.random() * 0.6 - 0.3;
    let rotation = Math.random() * 360;
    let rotationSpeed = Math.random() * 1.6 - 0.8;

    container.appendChild(petal);

    activePetals.push({
        element: petal,
        layer: layer,
        posX: posX,
        posY: posY,
        speedY: speedY,
        speedX: speedX,
        rotation: rotation,
        rotationSpeed: rotationSpeed,
        swingWave: Math.random() * 100
    });
}

function updatePetals() {
    scrollSpeed *= 0.93;

    for (let i = activePetals.length - 1; i >= 0; i--) {
        const p = activePetals[i];
        
        p.posY += p.speedY + scrollSpeed;
        p.posX += p.speedX + Math.sin(p.posY / 50 + p.swingWave) * 0.35;
        p.rotation += p.rotationSpeed;

        p.element.style.top = p.posY + 'px';
        p.element.style.left = p.posX + 'px';
        p.element.style.transform = `rotateX(${p.rotation * 0.4}deg) rotateY(${p.rotation * 0.3}deg) rotateZ(${p.rotation}deg)`;

        if (p.posY > window.innerHeight + 40 || p.posX < -40 || p.posX > window.innerWidth + 40) {
            p.element.remove();
            activePetals.splice(i, 1);
        }
    }

    if (activePetals.length < maxPetals && Math.random() < 0.06) {
        createPetal();
    }

    requestAnimationFrame(updatePetals);
}

updatePetals();

// --- 5. ТАЙМЕР ОБРАТНОГО ОТСЧЕТА (Рисунок 1) ---
const weddingDate = new Date("September 26, 2026 17:00:00").getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    if (distance < 0) {
        document.getElementById("countdownTimer").innerHTML = "Праздник начался!";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = days.toString().padStart(2, '0');
    document.getElementById("hours").innerText = hours.toString().padStart(2, '0');
    document.getElementById("minutes").innerText = minutes.toString().padStart(2, '0');
    document.getElementById("seconds").innerText = seconds.toString().padStart(2, '0');
}

setInterval(updateCountdown, 1000);
updateCountdown();

// --- 6. RSVP ИНТЕГРАЦИЯ С WHATSAPP (Рисунок 4) ---
document.getElementById('rsvpForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const attendance = document.querySelector('input[name="attendance"]:checked').value;
    const name = document.getElementById('name').value;
    const guestsCount = document.getElementById('guestsCount').value;
    const wishes = document.getElementById('wishes').value;
    const phone = "77475513527"; // Ваше имя/номер
    
    let message = `Дорогие Дмитрий и Полина!\nОтвет на приглашение:\n\n`;
    message += `• Статус: ${attendance}\n`;
    message += `• Имя: ${name}\n`;
    message += `• Количество гостей: ${guestsCount}\n`;
    if (wishes.trim()) {
        message += `• Пожелания: ${wishes}\n`;
    }
    
    window.open(`https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(message)}`, '_blank');
});