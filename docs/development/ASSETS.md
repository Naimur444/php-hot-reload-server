# Assets Guide - PHP Hot Reload Server Extension

This guide explains what visual assets are needed for publishing the extension and where to place them.

## Directory Structure

```
php-hot-reload-server/
├── images/
│   └── icon.png                 # Extension icon (required)
├── screenshots/
│   ├── demo.gif                 # Main demo animation
│   ├── features.png             # Features overview
│   ├── quickstart.gif           # Quick start demo
│   ├── settings.png             # Settings screenshot (optional)
│   ├── context-menu.png         # Context menu (optional)
│   └── status-bar.png           # Status bar (optional)
└── package.json                 # References icon.png
```

## Required Assets

### 1. Extension Icon (`images/icon.png`)

**Purpose**: Represents the extension in VSCode marketplace and extension list

**Specifications**:
- **Size**: Exactly 128x128 pixels
- **Format**: PNG with transparency support
- **Style**: Clean, professional, recognizable at small sizes
- **Colors**: Should work on both light and dark backgrounds

**Design Suggestions**:
- Combine PHP logo elements with hot reload/refresh symbols
- Use vibrant colors that stand out (orange/red for "hot", blue for PHP)
- Include visual elements like arrows, refresh symbols, or flame icons
- Keep it simple - avoid complex details that won't be visible when small

**Tools for Creation**:
- Adobe Illustrator/Photoshop
- Figma (free)
- GIMP (free)
- Canva (free templates)
- Online icon generators

### 2. Main Demo (`screenshots/demo.gif`)

**Purpose**: Primary visual demonstration of the extension's core functionality

**Content to Show**:
1. Starting the PHP server (command palette or status bar)
2. Opening browser with the PHP application
3. Making changes to a PHP file in VSCode
4. Browser automatically refreshing to show changes
5. Status bar showing server status

**Specifications**:
- **Format**: Animated GIF
- **Duration**: 10-15 seconds
- **Size**: 800x600 pixels or similar 4:3 ratio
- **Quality**: High quality, smooth animation
- **Frame Rate**: 10-15 FPS for good quality/size balance

**Recording Tips**:
- Use screen recording software (OBS, ScreenToGif, LICEcap)
- Record at 2x size and scale down for better quality
- Keep cursor movements smooth and purposeful
- Add brief pauses to let viewers absorb each step
- Ensure text is readable at the final size

## Optional but Recommended Assets

### 3. Features Overview (`screenshots/features.png`)

**Purpose**: Showcase key features and interface elements

**Content to Show**:
- VSCode interface with extension active
- Status bar with server controls
- Command palette showing available commands
- Settings panel with configuration options
- Context menu integration

**Specifications**:
- **Format**: PNG
- **Size**: 800x600 or 1200x800 pixels
- **Quality**: High resolution, crisp text

### 4. Quick Start Demo (`screenshots/quickstart.gif`)

**Purpose**: Show how easy it is to get started

**Content to Show**:
1. Opening a PHP project
2. Running the start server command
3. Browser opening automatically
4. Ready to develop!

**Specifications**:
- **Duration**: 8-10 seconds
- **Focus**: Simplicity and ease of use
- **Size**: 800x600 pixels

### 5. Settings Screenshot (`screenshots/settings.png`)

**Purpose**: Show configuration options available

**Content to Show**:
- VSCode settings panel
- PHP Hot Reload configuration section
- Key settings highlighted or annotated

### 6. Context Menu (`screenshots/context-menu.png`)

**Purpose**: Show right-click integration

**Content to Show**:
- Right-clicking on a PHP file
- Context menu with PHP Hot Reload options
- Clean, focused screenshot

### 7. Status Bar (`screenshots/status-bar.png`)

**Purpose**: Show status bar integration

**Content to Show**:
- VSCode status bar with extension status
- Different states (stopped, running, error)
- Tooltip or menu if applicable

## Asset Creation Workflow

### 1. Planning Phase
- List all features to showcase
- Plan the narrative flow for demos
- Identify key UI elements to highlight

### 2. Preparation
- Set up a clean development environment
- Prepare sample PHP files for demonstration
- Configure VSCode with appropriate themes/settings
- Clear browser cache and bookmarks for clean screenshots

### 3. Recording/Creation
- Record in high resolution (scale down later)
- Use consistent browser and VSCode themes
- Keep recordings focused and concise
- Ensure good contrast and readability

### 4. Post-Processing
- Optimize file sizes without losing quality
- Add annotations or highlights if needed
- Test visibility at different sizes
- Compress GIFs appropriately

## Technical Requirements

### File Size Limits
- **Icon**: Keep under 50KB
- **Screenshots**: Keep under 500KB each
- **GIFs**: Keep under 2MB each (marketplace limit)

### Optimization Tools
- **PNG**: TinyPNG, ImageOptim
- **GIF**: GIFsicle, EZGIF.com
- **General**: Squoosh.app

### Quality Checklist
- [ ] All text is readable at intended display size
- [ ] Colors have good contrast
- [ ] Animations are smooth and not too fast
- [ ] File sizes are optimized
- [ ] Assets work on both light and dark themes

## Marketplace Display

### Where Assets Appear
- **Icon**: Extension list, marketplace page, status bar
- **Screenshots**: Marketplace gallery, README display
- **GIFs**: Auto-play in marketplace gallery

### Best Practices
- **First impression matters**: Icon and first screenshot are crucial
- **Tell a story**: Arrange screenshots to show progression
- **Highlight benefits**: Focus on what users gain
- **Professional appearance**: Clean, consistent styling

## Asset Maintenance

### Version Updates
- Update screenshots when UI changes significantly
- Refresh demos when new features are added
- Maintain consistency across all assets

### Feedback Integration
- Monitor user feedback about clarity
- Update based on common questions
- A/B test different approaches if possible

## Tools and Resources

### Free Design Tools
- **Figma**: Professional design tool
- **GIMP**: Advanced image editing
- **Canva**: Template-based design
- **Inkscape**: Vector graphics

### Screen Recording
- **OBS Studio**: Professional recording (free)
- **ScreenToGif**: Simple GIF creation (Windows)
- **LICEcap**: Lightweight GIF recorder
- **Kap**: Modern recorder (macOS)

### Optimization
- **TinyPNG**: PNG compression
- **EZGIF**: GIF optimization
- **Squoosh**: Google's image optimizer
- **ImageOptim**: Mac optimization tool

## Getting Help

If you need assistance creating assets:
1. Check existing VSCode extensions for inspiration
2. Use online design communities (Dribbble, Behance)
3. Consider hiring a designer for professional results
4. Ask for feedback in developer communities

Remember: Good assets significantly impact extension adoption and user satisfaction. Invest time in creating quality visuals that effectively communicate the extension's value!
