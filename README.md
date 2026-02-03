# IRON & ARCH — empConstrucciones

> Corporate site for steel engineering and metal structures. Bilingual (EN/ES), dark/light theme, no build step.

---

## English

### About

**IRON & ARCH** (empConstrucciones) is a single-page website for a construction/steel-engineering company. It showcases services, portfolio (works), process (forge), systems, and contact.

### Features

- **i18n**: English and Spanish via `locales/en` and `locales/es`
- **Theme**: Dark/light mode with system preference and manual toggle
- **Sections**: Hero, Systems, Works, Forge, Contact, Footer, Navbar
- **UI**: Tailwind CSS, Inter + Syncopate, Font Awesome, Anime.js spark animation
- **Static**: Vanilla JS (ES modules), no bundler required

### Tech stack

- HTML5, CSS (Tailwind via CDN), JavaScript (ES modules)
- [Tailwind CSS](https://tailwindcss.com), [Anime.js](https://animejs.com), [Font Awesome](https://fontawesome.com)
- Fonts: Google Fonts (Inter, Syncopate)

### Project structure

```
empConstrucciones/
├── index.html          # Entry HTML
├── main.js             # App bootstrap, renders components
├── style.css           # Custom styles
├── components/         # Navbar, Hero, Systems, Works, Forge, Contact, Footer, SparkAnimation
├── locales/
│   ├── en/             # English JSON (navbar, hero, systems, works, forge, contact, footer)
│   └── es/             # Spanish JSON
├── utils/
│   └── i18n.js         # Language loading and t()
└── assets/img/         # Images (works, systems, forge)
```

### Run locally

No build step. Use any static server, for example:

```bash
# Python 3
python3 -m http.server 8000

# Node (npx)
npx serve .
```

Then open `http://localhost:8000`. Language and theme are stored in `localStorage`.

### License

MIT — see [LICENSE](LICENSE). Changelog: [CHANGELOG.md](CHANGELOG.md).

---

## Español

### Acerca de

**IRON & ARCH** (empConstrucciones) es un sitio corporativo de una página para una empresa de construcción e ingeniería en acero. Muestra servicios, portafolio (obras), proceso (forja), sistemas y contacto.

### Características

- **i18n**: Inglés y español en `locales/en` y `locales/es`
- **Tema**: Modo claro/oscuro con preferencia del sistema y cambio manual
- **Secciones**: Hero, Sistemas, Obras, Forja, Contacto, Pie, Barra de navegación
- **UI**: Tailwind CSS, Inter + Syncopate, Font Awesome, animación de chispas con Anime.js
- **Estático**: JS vanilla (módulos ES), sin bundler

### Stack técnico

- HTML5, CSS (Tailwind vía CDN), JavaScript (módulos ES)
- [Tailwind CSS](https://tailwindcss.com), [Anime.js](https://animejs.com), [Font Awesome](https://fontawesome.com)
- Fuentes: Google Fonts (Inter, Syncopate)

### Estructura del proyecto

```
empConstrucciones/
├── index.html          # HTML de entrada
├── main.js             # Arranque de la app, renderiza componentes
├── style.css           # Estilos propios
├── components/         # Navbar, Hero, Systems, Works, Forge, Contact, Footer, SparkAnimation
├── locales/
│   ├── en/             # JSON en inglés
│   └── es/             # JSON en español
├── utils/
│   └── i18n.js         # Carga de idioma y t()
└── assets/img/         # Imágenes (obras, sistemas, forja)
```

### Ejecutar en local

No hay paso de build. Usa cualquier servidor estático, por ejemplo:

```bash
# Python 3
python3 -m http.server 8000

# Node (npx)
npx serve .
```

Luego abre `http://localhost:8000`. El idioma y el tema se guardan en `localStorage`.

### Licencia

MIT — ver [LICENSE](LICENSE). Historial de cambios: [CHANGELOG.md](CHANGELOG.md).
