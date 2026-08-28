// Game Configuration
const GAME_CONFIG = {
    MAP_WIDTH: 1600,
    MAP_HEIGHT: 1600,
    GRAVITY: 0.6,
    PLAYER_SIZE: 40,
    MAX_PLAYERS: 100,
    STARTING_HEALTH: 100,
    VEHICLE_SPEED: 8,
    BUILDING_SIZE: 40,
    SAFE_ZONE_SHRINK_RATE: 0.98,
};

// Emoji Skins Database
const EMOJI_SKINS = {
    // Face & Smile Emojis
    grinning: { emoji: '😀', color: '#FFD700', speed: 4.5 },
    beaming: { emoji: '😁', color: '#FFE85C', speed: 4.5 },
    joy: { emoji: '😂', color: '#FFA500', speed: 4.3 },
    smiley: { emoji: '😃', color: '#FFD700', speed: 4.5 },
    sweatSmile: { emoji: '😄', color: '#FFE85C', speed: 4.4 },
    laughing: { emoji: '😆', color: '#FFA500', speed: 4.3 },
    innocent: { emoji: '😇', color: '#87CEEB', speed: 4.2 },
    smiling: { emoji: '😊', color: '#FFD700', speed: 4.4 },
    heartEyes: { emoji: '😍', color: '#FF1493', speed: 4.3 },
    kissing: { emoji: '😘', color: '#FF69B4', speed: 4.2 },
    smile: { emoji: '🙂', color: '#FFD700', speed: 4.4 },
    smirk: { emoji: '😏', color: '#FFA500', speed: 4.6 },
    unamused: { emoji: '😑', color: '#A9A9A9', speed: 4.2 },
    rolling: { emoji: '🙄', color: '#FFE85C', speed: 4.5 },
    thinking: { emoji: '🤔', color: '#DEB887', speed: 4.3 },
    neutral: { emoji: '😐', color: '#A9A9A9', speed: 4.3 },
    nerd: { emoji: '🤓', color: '#FFD700', speed: 4.7 },
    sunglasses: { emoji: '😎', color: '#000000', speed: 4.8 },
    cool: { emoji: '🤨', color: '#808080', speed: 4.5 },
    wink: { emoji: '😉', color: '#FFD700', speed: 4.4 },
    blush: { emoji: '😊', color: '#FFB6C1', speed: 4.3 },
    relaxed: { emoji: '☺️', color: '#FFD700', speed: 4.4 },
    yum: { emoji: '😋', color: '#FF6347', speed: 4.2 },
    relieved: { emoji: '😌', color: '#87CEEB', speed: 4.2 },
    pensive: { emoji: '😔', color: '#4169E1', speed: 4.1 },
    confused: { emoji: '😕', color: '#DAA520', speed: 4.2 },
    stuck: { emoji: '🤐', color: '#808080', speed: 4.3 },
    money: { emoji: '🤑', color: '#00FF00', speed: 5.0 },
    cowboy: { emoji: '🤠', color: '#8B4513', speed: 4.6 },
    halo: { emoji: '😇', color: '#FFD700', speed: 4.3 },
    
    // Character Skins
    warrior: { emoji: '⚔️', color: '#DC143C', speed: 4.5 },
    ninja: { emoji: '🥷', color: '#000000', speed: 5.0 },
    robot: { emoji: '🤖', color: '#696969', speed: 4.2 },
    alien: { emoji: '👽', color: '#00FF00', speed: 4.6 },
    zombie: { emoji: '🧟', color: '#228B22', speed: 3.8 },
    pirate: { emoji: '🏴‍☠️', color: '#8B0000', speed: 4.4 },
    ghost: { emoji: '👻', color: '#FFFFFF', speed: 4.7 },
    vampire: { emoji: '🧛', color: '#4B0082', speed: 4.8 },
    cop: { emoji: '👮', color: '#0000CD', speed: 4.3 },
    demon: { emoji: '👿', color: '#FF4500', speed: 4.7 },
};

// Vehicles
const VEHICLES = {
    car: { emoji: '🚗', speed: 8, health: 150 },
    truck: { emoji: '🚚', speed: 6, health: 200 },
    motorcycle: { emoji: '🏍️', speed: 10, health: 80 },
    helicopter: { emoji: '🚁', speed: 12, health: 100, airborne: true },
    boat: { emoji: '🚤', speed: 7, health: 120, water: true },
};

// Weapons
const WEAPONS = {
    pistol: { emoji: '🔫', damage: 10, firerate: 150, ammo: 30 },
    rifle: { emoji: '🔫', damage: 20, firerate: 100, ammo: 60 },
    shotgun: { emoji: '🔫', damage: 50, firerate: 500, ammo: 10 },
    sniper: { emoji: '🔫', damage: 60, firerate: 1000, ammo: 5 },
};

// Game State
let gameState = {
    isRunning: false,
    gameMode: 'menu', // menu, playing, gameOver
    selectedSkin: 'smiley',
    players: [],
    localPlayer: null,
    safeZone: { x: 800, y: 800, radius: 500, shrinking: false },
    safeZonePhase: 0,
    time: 0,
    survivorCount: 100,
};

// Input States
const keys = {};
const touchControls = {
    up: false,
    down: false,
    left: false,
    right: false,
    jump: false,
    shoot: false,
    build: false,
};

// Canvas Setup
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Detect if on mobile/console
const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
const isConsole = /Xbox|PlayStation|Nintendo/i.test(navigator.userAgent);

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

// Player Class
class Player {
    constructor(x, y, skinType = 'smiley', isLocal = false) {
        this.x = x;
        this.y = y;
        this.vx = 0;
        this.vy = 0;
        this.width = GAME_CONFIG.PLAYER_SIZE;
        this.height = GAME_CONFIG.PLAYER_SIZE;
        this.health = GAME_CONFIG.STARTING_HEALTH;
        this.maxHealth = GAME_CONFIG.STARTING_HEALTH;
        this.skinType = skinType;
        this.skin = EMOJI_SKINS[skinType] || EMOJI_SKINS.smiley;
        this.isLocal = isLocal;
        this.isAlive = true;
        this.weapon = 'pistol';
        this.ammo = WEAPONS['pistol'].ammo;
        this.maxAmmo = 120;
        this.vehicle = null;
        this.isJumping = false;
        this.onGround = false;
        this.buildMode = false;
        this.kills = 0;
    }

    update() {
        if (!this.isAlive) return;

        let speed = this.skin.speed;

        // Handle input
        if (this.isLocal) {
            const inputX = (keys['ArrowRight'] || keys['d'] || touchControls.right ? 1 : 0) - 
                           (keys['ArrowLeft'] || keys['a'] || touchControls.left ? 1 : 0);
            const inputY = (keys['ArrowDown'] || keys['s'] || touchControls.down ? 1 : 0) - 
                           (keys['ArrowUp'] || keys['w'] || touchControls.up ? 1 : 0);

            this.vx = inputX * speed;

            if ((keys[' '] || touchControls.jump) && this.onGround && !this.vehicle) {
                this.vy = -15;
                this.isJumping = true;
                this.onGround = false;
            }
        }

        // Apply gravity
        this.vy += GAME_CONFIG.GRAVITY;

        // Update position
        this.x += this.vx;
        this.y += this.vy;

        // Map boundaries
        if (this.x < 0) this.x = 0;
        if (this.x + this.width > GAME_CONFIG.MAP_WIDTH) this.x = GAME_CONFIG.MAP_WIDTH - this.width;
        if (this.y + this.height >= GAME_CONFIG.MAP_HEIGHT - 50) {
            this.y = GAME_CONFIG.MAP_HEIGHT - 50 - this.height;
            this.vy = 0;
            this.onGround = true;
            this.isJumping = false;
        }

        // Safe zone damage
        const distToCenter = Math.hypot(this.x - gameState.safeZone.x, this.y - gameState.safeZone.y);
        if (distToCenter > gameState.safeZone.radius) {
            this.health -= 0.5;
        }

        if (this.health <= 0) {
            this.isAlive = false;
        }
    }

    draw(ctx, cameraX, cameraY) {
        if (!this.isAlive) return;

        const drawX = this.x - cameraX;
        const drawY = this.y - cameraY;

        // Draw player body (circle)
        ctx.fillStyle = this.skin.color;
        ctx.beginPath();
        ctx.arc(drawX + this.width / 2, drawY + this.height / 2, this.width / 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Draw emoji face
        ctx.font = `bold ${this.width}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(this.skin.emoji, drawX + this.width / 2, drawY + this.height / 2);

        // Draw health bar
        ctx.fillStyle = '#ff0000';
        ctx.fillRect(drawX, drawY - 15, this.width, 10);
        ctx.fillStyle = '#00ff00';
        ctx.fillRect(drawX, drawY - 15, (this.health / this.maxHealth) * this.width, 10);
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 1;
        ctx.strokeRect(drawX, drawY - 15, this.width, 10);
    }

    shoot() {
        if (this.ammo > 0) {
            this.ammo--;
            const weapon = WEAPONS[this.weapon];
            return {
                x: this.x + this.width / 2,
                y: this.y + this.height / 2,
                damage: weapon.damage,
            };
        }
        return null;
    }
}

// Initialize game
function init() {
    resizeCanvas();
    gameState.selectedSkin = localStorage.getItem('selectedSkin') || 'smiley';
    
    // Create local player
    gameState.localPlayer = new Player(GAME_CONFIG.MAP_WIDTH / 2, GAME_CONFIG.MAP_HEIGHT / 2, gameState.selectedSkin, true);
    gameState.players = [gameState.localPlayer];

    // Add AI players
    for (let i = 1; i < GAME_CONFIG.MAX_PLAYERS; i++) {
        const randomSkin = Object.keys(EMOJI_SKINS)[Math.floor(Math.random() * Object.keys(EMOJI_SKINS).length)];
        const player = new Player(
            Math.random() * GAME_CONFIG.MAP_WIDTH,
            Math.random() * GAME_CONFIG.MAP_HEIGHT,
            randomSkin,
            false
        );
        gameState.players.push(player);
    }

    gameState.survivorCount = gameState.players.filter(p => p.isAlive).length;
    gameState.isRunning = true;
    gameState.gameMode = 'playing';
}

// Update game state
function update() {
    if (!gameState.isRunning) return;

    // Update safe zone
    gameState.time++;
    if (gameState.time % 300 === 0) {
        gameState.safeZone.shrinking = true;
    }
    if (gameState.safeZone.shrinking) {
        gameState.safeZone.radius *= GAME_CONFIG.SAFE_ZONE_SHRINK_RATE;
    }

    // Update all players
    gameState.players.forEach(player => {
        player.update();
    });

    // AI simple movement
    gameState.players.forEach(player => {
        if (!player.isLocal && player.isAlive) {
            if (Math.random() < 0.02) {
                player.vx = (Math.random() - 0.5) * 8;
            }
            if (Math.random() < 0.01 && player.onGround) {
                player.vy = -15;
            }
        }
    });

    // Simple collision detection
    for (let i = 0; i < gameState.players.length; i++) {
        for (let j = i + 1; j < gameState.players.length; j++) {
            if (checkCollision(gameState.players[i], gameState.players[j])) {
                resolveCollision(gameState.players[i], gameState.players[j]);
            }
        }
    }

    // Count survivors
    gameState.survivorCount = gameState.players.filter(p => p.isAlive).length;

    // Check win condition
    if (gameState.survivorCount === 1 && gameState.localPlayer.isAlive) {
        endGame(true);
    } else if (gameState.survivorCount === 1) {
        endGame(false);
    }

    updateUI();
}

// Collision detection
function checkCollision(p1, p2) {
    return (
        p1.x < p2.x + p2.width &&
        p1.x + p1.width > p2.x &&
        p1.y < p2.y + p2.height &&
        p1.y + p1.height > p2.y
    );
}

function resolveCollision(p1, p2) {
    // Simple separation
    const dx = (p2.x + p2.width / 2) - (p1.x + p1.width / 2);
    const dy = (p2.y + p2.height / 2) - (p1.y + p1.height / 2);
    const dist = Math.hypot(dx, dy);
    
    if (dist > 0) {
        const minDist = p1.width / 2 + p2.width / 2;
        const overlap = minDist - dist;
        const moveX = (overlap / 2) * (dx / dist);
        const moveY = (overlap / 2) * (dy / dist);
        
        p1.x -= moveX;
        p1.y -= moveY;
        p2.x += moveX;
        p2.y += moveY;
    }
}

// Rendering
function draw() {
    // Clear canvas
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (gameState.gameMode !== 'playing') return;

    // Camera follows local player
    const cameraX = gameState.localPlayer.x - canvas.width / 2;
    const cameraY = gameState.localPlayer.y - canvas.height / 2;

    // Draw game world (with offset)
    drawBackground(cameraX, cameraY);
    drawSafeZone(cameraX, cameraY);
    
    // Draw all players
    gameState.players.forEach(player => {
        player.draw(ctx, cameraX, cameraY);
    });

    // Draw minimap
    drawMinimap();
}

function drawBackground(cameraX, cameraY) {
    ctx.fillStyle = '#667eea';
    ctx.fillRect(-cameraX, -cameraY, GAME_CONFIG.MAP_WIDTH, GAME_CONFIG.MAP_HEIGHT);

    // Grid pattern
    ctx.strokeStyle = 'rgba(255,255,255,0.1)';
    ctx.lineWidth = 1;
    for (let i = 0; i < GAME_CONFIG.MAP_WIDTH; i += 100) {
        ctx.beginPath();
        ctx.moveTo(i - cameraX, -cameraY);
        ctx.lineTo(i - cameraX, GAME_CONFIG.MAP_HEIGHT - cameraY);
        ctx.stroke();
    }
    for (let i = 0; i < GAME_CONFIG.MAP_HEIGHT; i += 100) {
        ctx.beginPath();
        ctx.moveTo(-cameraX, i - cameraY);
        ctx.lineTo(GAME_CONFIG.MAP_WIDTH - cameraX, i - cameraY);
        ctx.stroke();
    }
}

function drawSafeZone(cameraX, cameraY) {
    ctx.fillStyle = 'rgba(0, 255, 0, 0.1)';
    ctx.beginPath();
    ctx.arc(gameState.safeZone.x - cameraX, gameState.safeZone.y - cameraY, gameState.safeZone.radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#00ff00';
    ctx.lineWidth = 2;
    ctx.stroke();
}

function drawMinimap() {
    const minimapSize = 150;
    const minimapX = canvas.width - minimapSize - 10;
    const minimapY = 10;
    const scale = minimapSize / GAME_CONFIG.MAP_WIDTH;

    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.fillRect(minimapX, minimapY, minimapSize, minimapSize);
    ctx.strokeStyle = '#00d4ff';
    ctx.lineWidth = 2;
    ctx.strokeRect(minimapX, minimapY, minimapSize, minimapSize);

    // Draw safe zone
    ctx.fillStyle = 'rgba(0, 255, 0, 0.3)';
    ctx.beginPath();
    ctx.arc(minimapX + gameState.safeZone.x * scale, minimapY + gameState.safeZone.y * scale, gameState.safeZone.radius * scale, 0, Math.PI * 2);
    ctx.fill();

    // Draw players
    gameState.players.forEach(player => {
        if (player.isAlive) {
            ctx.fillStyle = player.isLocal ? '#ff00ff' : '#00ff00';
            ctx.fillRect(minimapX + player.x * scale - 2, minimapY + player.y * scale - 2, 4, 4);
        }
    });
}

function updateUI() {
    if (!gameState.localPlayer) return;

    const health = gameState.localPlayer.health;
    const maxHealth = gameState.localPlayer.maxHealth;
    const healthPercent = (health / maxHealth) * 100;

    document.getElementById('healthFill').style.width = healthPercent + '%';
    document.getElementById('healthText').textContent = Math.ceil(health) + '/' + maxHealth;
    document.getElementById('ammoCount').textContent = gameState.localPlayer.ammo;
    document.getElementById('playerCount').textContent = gameState.survivorCount;
    document.getElementById('vehicleIndicator').textContent = gameState.localPlayer.vehicle ? 
        'Vehicle: ' + VEHICLES[gameState.localPlayer.vehicle].emoji : 'Vehicle: None';
}

// Menu functions
function showMenu() {
    gameState.gameMode = 'menu';
    document.getElementById('mainMenu').classList.remove('hidden');
    document.getElementById('gameCanvas').style.display = 'none';
    document.getElementById('ui').style.display = 'none';
}

function hideMenu() {
    document.getElementById('mainMenu').classList.add('hidden');
    document.getElementById('gameCanvas').style.display = 'block';
    document.getElementById('ui').style.display = 'flex';
}

function startGame() {
    hideMenu();
    init();
    if (isMobile || isConsole) {
        document.getElementById('mobileControls').classList.remove('hidden');
    }
    gameLoop();
}

function endGame(won) {
    gameState.isRunning = false;
    gameState.gameMode = 'gameOver';
    const gameOverScreen = document.getElementById('gameOverScreen');
    document.getElementById('gameOverText').textContent = won ? '🎉 YOU WIN! 🎉' : '💀 GAME OVER 💀';
    document.getElementById('gameOverStats').textContent = 
        `Kills: ${gameState.localPlayer.kills} | Survivors: ${gameState.survivorCount}`;
    gameOverScreen.classList.remove('hidden');
}

function resetGame() {
    gameState = {
        isRunning: false,
        gameMode: 'menu',
        selectedSkin: gameState.selectedSkin,
        players: [],
        localPlayer: null,
        safeZone: { x: 800, y: 800, radius: 500, shrinking: false },
        safeZonePhase: 0,
        time: 0,
        survivorCount: 100,
    };
    document.getElementById('gameOverScreen').classList.add('hidden');
    showMenu();
}

// Game loop
function gameLoop() {
    if (gameState.gameMode === 'playing') {
        update();
        draw();
        requestAnimationFrame(gameLoop);
    }
}

// Event listeners
document.addEventListener('keydown', (e) => {
    keys[e.key] = true;
    if (e.key === 'b' || e.key === 'B') {
        if (gameState.localPlayer) {
            gameState.localPlayer.buildMode = !gameState.localPlayer.buildMode;
            document.getElementById('buildMode').textContent = gameState.localPlayer.buildMode ? 'ON' : 'OFF';
        }
    }
});

document.addEventListener('keyup', (e) => {
    keys[e.key] = false;
});

document.getElementById('playBtn').addEventListener('click', startGame);
document.getElementById('restartBtn').addEventListener('click', resetGame);

// Skin selection
document.getElementById('skinBtn').addEventListener('click', () => {
    const skinMenu = document.getElementById('skinMenu');
    skinMenu.classList.toggle('hidden');
});

document.querySelectorAll('.skinOption').forEach(option => {
    option.addEventListener('click', () => {
        gameState.selectedSkin = option.dataset.skin;
        localStorage.setItem('selectedSkin', gameState.selectedSkin);
        document.getElementById('skinMenu').classList.add('hidden');
        
        if (gameState.localPlayer) {
            gameState.localPlayer.skinType = gameState.selectedSkin;
            gameState.localPlayer.skin = EMOJI_SKINS[gameState.selectedSkin];
        }
    });
});

// Mobile/Console controls
if (isMobile || isConsole) {
    document.getElementById('upBtn').addEventListener('touchstart', () => { touchControls.up = true; });
    document.getElementById('upBtn').addEventListener('touchend', () => { touchControls.up = false; });
    document.getElementById('downBtn').addEventListener('touchstart', () => { touchControls.down = true; });
    document.getElementById('downBtn').addEventListener('touchend', () => { touchControls.down = false; });
    document.getElementById('leftBtn').addEventListener('touchstart', () => { touchControls.left = true; });
    document.getElementById('leftBtn').addEventListener('touchend', () => { touchControls.left = false; });
    document.getElementById('rightBtn').addEventListener('touchstart', () => { touchControls.right = true; });
    document.getElementById('rightBtn').addEventListener('touchend', () => { touchControls.right = false; });

    document.getElementById('jumpBtn').addEventListener('touchstart', () => { touchControls.jump = true; });
    document.getElementById('jumpBtn').addEventListener('touchend', () => { touchControls.jump = false; });
    document.getElementById('shootBtn').addEventListener('touchstart', () => { touchControls.shoot = true; });
    document.getElementById('shootBtn').addEventListener('touchend', () => { touchControls.shoot = false; });
    document.getElementById('buildBtn').addEventListener('touchstart', () => { 
        if (gameState.localPlayer) {
            gameState.localPlayer.buildMode = !gameState.localPlayer.buildMode;
            document.getElementById('buildMode').textContent = gameState.localPlayer.buildMode ? 'ON' : 'OFF';
        }
    });
}

// Initialize UI and show menu
window.addEventListener('load', () => {
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    showMenu();
});