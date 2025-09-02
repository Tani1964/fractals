# Smooth Fractal Generator

A dynamic, interactive fractal art generator built with HTML5 Canvas and JavaScript featuring smooth parameter transitions and real-time controls.

## Features

- **Interactive Fractal Generation**: Create beautiful branching fractals with customizable parameters
- **Smooth Transitions**: All parameter changes animate smoothly instead of jumping instantly
- **Real-time Controls**: Adjust fractal properties with responsive sliders
- **Randomization**: Generate random fractal configurations with the click of a button
- **Responsive Design**: Automatically adapts to window size changes
- **Visual Effects**: Drop shadows and glowing effects for enhanced aesthetics

## Controls

### Buttons
- **Randomize**: Generates a new random fractal with animated transitions
- **Reset**: Returns all parameters to default values with smooth animation

### Sliders
- **Spread**: Controls the angle between branches (-3.1 to 3.1 radians)
- **Sides**: Number of main branches radiating from center (2 to 25)

## Technical Details

### Core Parameters
- **Sides**: Number of symmetrical branches around the center
- **Scale**: How much each branch level shrinks (0.4 - 0.6)
- **Spread**: Angle between sub-branches in radians
- **Line Width**: Thickness of drawn lines (10 - 50px)
- **Color**: HSL color with random hue, full saturation and brightness

### Animation System
- **Interpolation**: Uses linear interpolation (lerp) for smooth value transitions
- **Color Animation**: Special handling for hue transitions across the color wheel
- **Performance**: Uses `requestAnimationFrame()` for smooth 60fps animations
- **Auto-stop**: Animation automatically stops when target values are reached

### Drawing Algorithm
1. Creates a recursive branching pattern using Canvas 2D context
2. Each branch spawns two sub-branches at positive and negative spread angles
3. Branches scale down with each level (maximum 4 levels deep)
4. Adds circular nodes at branch endpoints
5. Applies rotation to create symmetrical patterns

## File Structure

```
fractal-generator/
│
├── index.html          # Main HTML structure
├── styles.css          # Styling (or embedded in HTML)
├── script.js           # JavaScript logic (or embedded in HTML)
└── README.md           # This file
```

## Usage

1. Open `index.html` in a web browser
2. Use the sliders to adjust fractal parameters in real-time
3. Click "Randomize" to generate new random configurations
4. Click "Reset" to return to default settings
5. Resize the window to see the fractal adapt to new dimensions

## Browser Compatibility

- **Modern Browsers**: Chrome, Firefox, Safari, Edge (latest versions)
- **Requirements**: HTML5 Canvas support, ES6 JavaScript features
- **Mobile**: Responsive design works on touch devices

## Code Highlights

### Smooth Animation
```javascript
const lerp = (start, end, factor) => {
    return start + (end - start) * factor;
};
```

### Recursive Fractal Drawing
```javascript
const drawBranch = (level) => {
    if (level > maxLevel) return;
    // Draw main branch
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(size, 0);
    ctx.stroke();
    // Recursively draw sub-branches
    // ...
};
```

### Color Interpolation
```javascript
const lerpColor = (currentHue, targetHue) => {
    let diff = targetHue - currentHue;
    if (Math.abs(diff) > 180) {
        // Handle hue wrap-around for smooth color transitions
    }
    return lerp(currentHue, targetHue, animationSpeed * 2);
};
```

## Customization

### Animation Speed
Modify `animationSpeed` (default: 0.05) for faster/slower transitions:
- Lower values = smoother but slower
- Higher values = faster but less smooth

### Fractal Complexity
Adjust these constants for different visual complexity:
- `maxLevel`: Maximum recursion depth
- `branches`: Number of sub-branches per branch
- `size`: Base size of fractal elements

### Visual Effects
Customize the shadow and styling in the canvas settings:
```javascript
ctx.shadowColor = "rgba(0,0,0,0.7)";
ctx.shadowOffsetX = 10;
ctx.shadowOffsetY = 5;
ctx.shadowBlur = 10;
```

## Performance Notes

- Uses `requestAnimationFrame()` for optimal performance
- Animation automatically stops when transitions complete
- Canvas is cleared and redrawn only when necessary
- Efficient recursive drawing algorithm

## License

Open source - feel free to modify and distribute.

## Contributing

This is a self-contained demo project. Feel free to fork and enhance with additional features like:
- More fractal types
- Color gradients
- Particle effects
- Export functionality
- Preset configurations