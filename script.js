// 1. Particle System (Canvas)
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');

let particles = [];
const particleCount = 100;

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener('resize', resize);
resize();

class Particle {
    constructor() {
        this.init();
    }

    init() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * 1 - 0.5;
        this.opacity = Math.random() * 0.5 + 0.2;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
            this.init();
        }
    }

    draw() {
        ctx.fillStyle = `rgba(212, 163, 115, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animate);
}
animate();

// 2. Loading Sequence
window.addEventListener('load', () => {
    const tl = gsap.timeline();
    
    tl.to(".progress-fill", { width: "100%", duration: 2, ease: "power2.inOut" })
      .to(".loader-screen", { yPercent: -100, duration: 1, ease: "expo.inOut" })
      .from("#stage-1 .glass-card", { scale: 0.8, opacity: 0, duration: 1.5, ease: "back.out(1.7)" }, "-=0.5")
      .from(".hero-title span", { y: 20, opacity: 0, stagger: 0.1, duration: 1 }, "-=0.5")
      .add(() => {
          document.getElementById('main-content').classList.remove('hidden');
          gsap.set('#main-content', { opacity: 1 });
      });
});

// 3. Stage & Interaction Management
function openGift() {
    const tl = gsap.timeline();
    
    tl.to(".gift-lid", { y: -100, rotate: 30, opacity: 0, duration: 0.8, ease: "back.in(1.7)" })
      .to(".gift-box", { scale: 0, opacity: 0, duration: 0.5, ease: "power2.in" }, "-=0.3")
      .to("#gift-stage", { display: "none", duration: 0 })
      .add(() => {
          const surprise = document.getElementById('surprise-container');
          surprise.style.display = 'block';
          gsap.to(surprise, { opacity: 1, scale: 1, duration: 1, ease: "elastic.out(1, 0.75)" });
      });
}

function nextStage(stageNum) {
    const currentStage = document.querySelector('section:not(.hidden)');
    const nextStage = document.getElementById(`stage-${stageNum}`);

    gsap.to(currentStage, {
        opacity: 0,
        y: -50,
        duration: 0.8,
        ease: "power2.in",
        onComplete: () => {
            currentStage.classList.add('hidden');
            nextStage.classList.remove('hidden');
            
            gsap.fromTo(nextStage, 
                { opacity: 0, y: 50 },
                { opacity: 1, y: 0, duration: 1, ease: "power2.out" }
            );

            if (stageNum === 2) {
                initMemories();
            }
        }
    });
}

function initMemories() {
    gsap.to(".memory-card", {
        scrollTrigger: {
            trigger: ".parallax-container",
            start: "top 80%",
        },
        opacity: 1,
        y: 0,
        stagger: 0.3,
        duration: 1.2,
        ease: "power2.out"
    });
}

function restart() {
    location.reload();
}
