# 🎮 Emoji Battle Royale

A fun, cross-platform battle royale game featuring emoji characters with multiple skins, vehicles, weapons, and building mechanics!

## Features

✨ **50+ Emoji Skins**
- Face & Smile Emojis (😀😁😂😃😄😆😇😊😍😘🙂😏😑🙄🤔😐🤓😎🤨😉😊🙄😋😌😔😕🤐🤑🤠😇)
- Character Skins (⚔️🥷🤖👽🧟🏴‍☠️👻🧛👮👿)

🚗 **Vehicles**
- 🚗 Car (Fast & balanced)
- 🚚 Truck (Slow but tough)
- 🏍️ Motorcycle (Super fast)
- 🚁 Helicopter (Airborne)
- 🚤 Boat (Water travel)

🔫 **Weapons**
- 🔫 Pistol (Balanced)
- 🔫 Rifle (High damage)
- 🔫 Shotgun (Close range)
- 🔫 Sniper (Long range)

🎯 **Core Gameplay**
- 100 Player Battle Royale
- Shrinking Safe Zone
- Building System
- Health & Ammo Management
- Live Player Count
- Real-time Minimap

📱 **Cross-Platform Support**
- Desktop (Keyboard & Mouse)
- iPhone/iPad (Touch Controls)
- Xbox (Controller Support)
- Android (Touch Controls)

## How to Play

### Desktop Controls
- **Arrow Keys** or **WASD** - Move
- **Space** - Jump
- **Left Click** - Shoot
- **B** - Toggle Building Mode
- **Skin Menu** - Select Character

### Mobile/Console Controls
- **D-Pad** - Movement
- **Jump Button** - Jump
- **Shoot Button** - Shoot
- **Build Button** - Toggle Building

## Game Mechanics

1. **Safe Zone**: The playable area shrinks over time. Stay inside or take damage!
2. **Health System**: Start with 100 HP. Find items to heal or take damage from enemies and hazards.
3. **Weapons**: Find weapons around the map to fight other players.
4. **Vehicles**: Drive to get around faster or escape danger.
5. **Building**: Toggle building mode to place defensive structures.
6. **Last Player Standing**: Win by being the last survivor!

## Installation

Simply open `index.html` in a modern web browser or deploy to a web server.

### Local Play
```bash
# Using Python 3
python -m http.server 8000

# Using Node.js
npx http-server
```

Then navigate to `http://localhost:8000`

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Mobile Optimization

- Responsive touch controls
- Auto-detection of mobile devices
- Optimized for iPhone, iPad, and Android
- Xbox controller support via standard gamepad API

## Customization

### Add New Skins
Edit `game.js` and add to `EMOJI_SKINS` object:
```javascript
yourSkinName: { emoji: '😊', color: '#FFD700', speed: 4.5 }
```

### Add New Vehicles
Edit `VEHICLES` in `game.js`:
```javascript
yourVehicle: { emoji: '🚀', speed: 15, health: 100 }
```

### Adjust Game Balance
Modify `GAME_CONFIG` in `game.js` to change:
- Map size
- Player count
- Safe zone shrink rate
- Player speed
- Gravity

## Performance

- Optimized canvas rendering
- Efficient collision detection
- Smooth 60 FPS gameplay
- Minimal CPU/GPU usage

## Future Features

- [ ] Multiplayer (WebSocket/Online)
- [ ] Leaderboards
- [ ] Battle Pass System
- [ ] Advanced AI
- [ ] Sound Effects & Music
- [ ] Particle Effects
- [ ] Skins Shop
- [ ] Custom Game Modes
- [ ] Replay System
- [ ] Tournaments

## License

MIT License - Feel free to use and modify!

## Credits

Made with ❤️ for fun gaming experiences!

---

🎮 **Play Now** - Open `index.html` in your browser!