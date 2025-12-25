# Olympus OM-D E-M1 Mark II Camera Guide 📷

A beginner-friendly interactive guide for the Olympus OM-D E-M1 Mark II camera, featuring:

- **4 Shooting Modes** with step-by-step setup instructions
- **Theme Switching** (Christmas 🎄, Light ☀️, Dark 🌙)
- **Interactive Learning** with accordions, quizzes, and tip boxes
- **Printable Cheat Sheet** for quick reference in the field
- **Accessibility-First** design for users of all ages

## 🌐 Live Site

Visit: **https://[your-username].github.io/olympus-camera-guide/**

## 📸 Shooting Modes

| Mode | Best For | Key Settings |
|------|----------|--------------|
| 👤 Portrait | People, headshots | A mode, f/1.8-2.8, Face/Eye AF |
| 🏞️ Landscape | Scenery, travel | A mode, f/5.6-8, low ISO |
| 🏃 Action | Sports, wildlife | S mode, 1/1000s+, C-AF |
| 🌙 Low-Light | Indoor, evening | Wide aperture, high ISO, IBIS |

## 🎄 Theme System

The site defaults to a festive Christmas theme in December. Users can toggle between:

- **Christmas** - Festive red/green with decorative elements
- **Light** - Clean white theme for everyday use
- **Dark** - Easy on the eyes for low-light viewing

Theme preference is saved in localStorage and persists across sessions.

## 🛠️ Technical Details

- **Pure HTML/CSS/JS** - No build tools required
- **Progressive Enhancement** - Works without JavaScript
- **Mobile Responsive** - Down to 320px width
- **Print Optimized** - Cheat sheet formatted for printing
- **Accessible** - WCAG AA compliant, 18px+ fonts, high contrast

## 📁 Project Structure

```
olympus-camera-guide/
├── index.html              # Landing page
├── cheatsheet.html         # Printable quick reference
├── modes/
│   ├── portrait.html       # Portrait mode guide
│   ├── landscape.html      # Landscape mode guide
│   ├── action.html         # Action mode guide
│   └── lowlight.html       # Low-light mode guide
├── tutorials/
│   └── getting-started.html # First-time setup guide
└── src/
    ├── css/
    │   └── styles.css      # All styles + theme system
    └── js/
        ├── theme.js        # Theme switcher
        ├── accordion.js    # Expandable sections
        └── quiz.js         # Interactive quizzes
```

## 🚀 Deployment

This site is designed for GitHub Pages:

1. Push to GitHub repository
2. Go to Settings → Pages
3. Set Source to "Deploy from branch" → `main`
4. Site will be live at `https://[username].github.io/olympus-camera-guide/`

## 📝 License

MIT License - Feel free to adapt for other cameras!

---

*Made with ❤️ for camera beginners*
