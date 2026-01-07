const counterElement = document.querySelector('.counter');
const startBtn = document.getElementById('start-btn');
let count = 0;

// Reset counter on load (already 0 by default, just ensuring we don't load from storage)
counterElement.textContent = count;

// Class to handle each Kuru instance independently
class Kuru {
    constructor() {
        this.container = document.createElement('div');
        this.container.className = 'kuru-container';
        this.container.style.display = 'block'; // Make visible immediately
        
        // Create IMG
        this.img = document.createElement('img');
        this.img.src = 'https://media1.tenor.com/m/gNgtEpVk_fUAAAAd/prabowo-wowo.gif';
        this.img.alt = 'Prabowo Kuru';
        this.img.id = 'kuru-img'; // ID might be duplicate but we rely on instance ref. Better: unique ID or no ID. 
        // Actually ID should be unique. Let's remove ID or make it unique if strict. 
        // The CSS uses #kuru-img, let's change that to class in CSS later or add style directly.
        // For now, let's use the ID for styling compatibility but it's bad practice for duplicates.
        // We will fix CSS to use class .kuru-img instead of #kuru-img.
        this.img.className = 'kuru-img'; 
        
        this.container.appendChild(this.img);
        document.body.appendChild(this.container); // Append to body to float freely

        // Random Spawn Position logic
        // Start completely off-screen for smoother entry
        const spawnLocation = Math.random() < 0.5 ? 'top-left' : 'bottom-right';
        const imgWidth = 300; 

        // Add vertical velocity for diagonal movement
        this.velocityY = (Math.random() * 6 + 1) * (Math.random() < 0.5 ? 1 : -1);

        if (spawnLocation === 'top-left') {
            this.positionX = -imgWidth; 
            this.container.style.top = (Math.random() * 200) + 'px'; 
            this.positionY = parseFloat(this.container.style.top);
            this.velocityX = Math.abs(Math.random() * 10 + 5); // Ensure positive speed to enter screen
        } else {
            this.positionX = window.innerWidth;
            this.container.style.top = (window.innerHeight - 300 - (Math.random() * 200)) + 'px';
            this.positionY = parseFloat(this.container.style.top);
            this.velocityX = -Math.abs(Math.random() * 10 + 5); // Ensure negative speed to enter screen
        }

        this.container.style.left = this.positionX + 'px';
        
        // Add minimal scale in animation
        this.img.style.transform = 'scale(0)';
        setTimeout(() => {
            this.img.style.transform = 'scale(1)';
        }, 50);
        
        // Interaction
        this.img.addEventListener('click', () => this.kuruAction());

        // Start Animation Loop
        this.move();
    }

    move() {
        this.positionX += this.velocityX;
        this.positionY += this.velocityY;
        
        const imgWidth = this.img.offsetWidth || 300; 
        const imgHeight = this.img.offsetHeight || 300;
        const windowWidth = window.innerWidth;
        const windowHeight = window.innerHeight;

        // Bounce off Left/Right walls
        // Allow it to go fully offscreen before bouncing back effectively? 
        // No, user probably wants it to stay on screen after entering.
        // Let's change logic: once it enters screen, keep it inside.
        // Or just standard bounce.
        
        // Standard bounce
        if (this.positionX + imgWidth > windowWidth) {
             this.velocityX = -Math.abs(this.velocityX);
        } else if (this.positionX < 0) {
             this.velocityX = Math.abs(this.velocityX);
        }

        // Bounce off Top/Bottom walls
        if (this.positionY + imgHeight > windowHeight) {
            this.velocityY = -Math.abs(this.velocityY);
        } else if (this.positionY < 0) {
            this.velocityY = Math.abs(this.velocityY);
        }

        this.container.style.left = this.positionX + 'px';
        this.container.style.top = this.positionY + 'px';

        requestAnimationFrame(() => this.move());
    }

    kuruAction() {
        count++;
        counterElement.textContent = count;

        // Randomize rotation direction
        const direction = Math.random() < 0.5 ? 'rotate-right' : 'rotate-left';
        
        // Reset animation
        this.img.classList.remove('rotate-right', 'rotate-left', 'squish');
        
        // Force reflow
        void this.img.offsetWidth;
        
        // Apply new animation
        this.img.classList.add(direction);
        
        // Counter pop effect
        counterElement.style.transform = 'scale(1.2)';
        setTimeout(() => {
            counterElement.style.transform = 'scale(1)';
        }, 100);
    }
}

// Track active Kurus for global events
const activeKurus = [];

// Button Click Event - Single clean listener
startBtn.addEventListener('click', () => {
    // Increment counter
    count++;
    counterElement.textContent = count;

    // Play Sound
    const audio = new Audio('https://www.myinstants.com/media/sounds/hidup-jokowi.mp3');
    audio.play();

    // Spawn a new Kuru
    const newKuru = new Kuru();
    activeKurus.push(newKuru);
});

// Also trigger on spacebar
document.addEventListener('keydown', (event) => {
    if (event.code === 'Space') {
        activeKurus.forEach(k => k.kuruAction());
    }
});
