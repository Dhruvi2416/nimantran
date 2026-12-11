# Nimantran

**Digital invitations for every celebration — made with care in India.**

Nimantran is a React 19 + Webpack 5 web application for browsing, customizing, previewing, and sharing digital invitations (HD Video, Save the Date teasers, Interactive Web Invites, and Printable PDFs) across Indian celebrations.

---

## Key Features

- **Interactive Hero Envelope**: 3D tilt envelope with animated wax seal, live name preview, and instant occasion switching (*Wedding*, *Birthday*, *Griha Pravesh*, *Anniversary*).
- **Festive Micro-Interactions**: Responsive swaying marigold toran garland, celebratory confetti bursts, and falling flower-petal showers (all respecting `prefers-reduced-motion`).
- **5 Complete Celebration Catalogs**:
  - **Wedding**: *All*, *Video invitation*, *Save the date video*, *Website invitation*, *Reception video*, *PDF invitation*
  - **Engagement**: *All*, *Video invitation*, *PDF invitation*
  - **Anniversary**: *All*, *Video invitation*, *PDF invitation*
  - **Birthday**: *All*, *Video invitation*, *1st birthday*, *Babies*, *Kids*, *Boys*, *Teens*, *Adults*, *PDF invitation*
  - **House Warming**: *All*, *Video invitation*, *PDF invitation*
- **Live Preview & Quick Customization**: Edit names, dates, and venues in real time, simulate video playback, switch multi-page PDF layouts, test interactive website RSVP tabs, and toggle **English** vs. **English + Hindi** bilingual card previews across every line.
- **Firebase Google Authentication**: Passwordless, verified Google Sign-In powered by Firebase Auth with persistent sessions and account profile menu.
- **Global Color & Theme System**: Centralized CSS custom properties and JS theme constants supporting both light and dark modes.
- **Cart & Demo Checkout**: Add/remove templates from the header cart and preview the checkout celebration flow.

---

## Tech Stack

- **Frontend**: React `19.3.1`, React DOM `19.3.1`
- **Bundler & Transpiler**: Webpack `5.113.0` (with built-in `DotenvPlugin` and `HtmlWebpackPlugin`), Babel (`@babel/preset-env`, `@babel/preset-react`), `style-loader`, `css-loader`
- **Authentication**: Firebase Web SDK (`firebase` `13.x`)
- **Typography**: Google Fonts (`Rozha One` + `Hind` with Devanagari and Latin support)

---

## Getting Started

### 1. Clone & Install

```bash
git clone https://github.com/Dhruvi2416/nimantran.git
cd nimantran
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and fill in your values (only `REACT_APP_*` and `WEBPACK_*` prefixed variables are injected into the client bundle):

```env
REACT_APP_API_BASE_URL=http://localhost:5000/api
REACT_APP_WHATSAPP_NUMBER=

REACT_APP_FIREBASE_API_KEY=your_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
REACT_APP_FIREBASE_APP_ID=your_app_id
```

> **Note:** `.env` is listed in `.gitignore` so credentials stay out of version control. Never store private server secrets in frontend `REACT_APP_*` variables.

### 3. Run Locally

```bash
npm start
```

Opens the development server at `http://localhost:3000`.

### 4. Production Build

```bash
npm run build
```

Outputs the optimized production bundle into `dist/`.

---

## Firebase Google Auth Setup

1. Open [Firebase Console](https://console.firebase.google.com/) and create or select your project.
2. Go to **Authentication → Get started → Sign-in method**, enable **Google**, pick a support email, and save.
3. Under **Authentication → Settings → Authorized domains**, ensure `localhost` (and your deployment domain) is listed.
4. Go to **Settings → General → Your apps → Web (`</>`)**, register a web app, copy the `firebaseConfig` values into `.env`, and restart `npm start`.

---

## Routes & Catalog Structure

Client-side hash routing supports direct links and browser navigation without extra server configuration:

| Category | Base Route | Subcategories |
| --- | --- | --- |
| Home | `#top` | Hero Envelope, Categories, Popular Designs, How It Works, Formats, FAQ |
| Wedding | `#/wedding` | `video-invitation`, `save-the-date-video`, `website-invitation`, `reception-video`, `pdf-invitation` |
| Engagement | `#/engagement` | `video-invitation`, `pdf-invitation` |
| Anniversary | `#/anniversary` | `video-invitation`, `pdf-invitation` |
| Birthday | `#/birthday` | `video-invitation`, `1st-birthday`, `babies`, `kids`, `boys`, `teens`, `adults`, `pdf-invitation` |
| House Warming | `#/house-warming` | `video-invitation`, `pdf-invitation` |

---

## Global Color & Theme Architecture

All colors are centralized in two files so stylesheets and JavaScript components share one source of truth:

- `src/styles/colors.css` — Global `:root` CSS custom properties (including `prefers-color-scheme: dark` and `[data-theme="dark"]` overrides).
- `src/styles/colors.js` — Exports `COLORS` for programmatic access (card gradients, SVG illustrations, confetti bursts, petal showers, and Google brand accents).

---

## Project Structure

```text
nimantran/
├── public/
│   └── index.html                  # App shell and Google Fonts (Rozha One, Hind)
├── src/
│   ├── components/
│   │   ├── CategoriesSection.jsx   # Animated SVG category cards
│   │   ├── CategoryPage.jsx        # Shared catalog, filters, search, and sorting
│   │   ├── Header.jsx              # Sticky nav, single-active dropdowns, drawer, avatar
│   │   ├── HeroEnvelope.jsx        # Interactive 3D envelope & occasion switcher
│   │   ├── InfoSections.jsx        # Ribbon, steps, format tabs, features, FAQ, footer
│   │   ├── Modals.jsx              # Intent picker, Firebase Google Auth, Cart, Toast
│   │   ├── PopularDesigns.jsx      # Scrollable/draggable horizontal design rail
│   │   ├── TemplatePreviewModal.jsx# Live card customizer, video/PDF/RSVP preview
│   │   └── ToranGarland.jsx        # Responsive swaying marigold toran SVG
│   ├── data/
│   │   ├── celebrationCatalogData.js # Engagement, Anniversary, Birthday, House Warming & routing
│   │   ├── homeData.js             # Navigation, home categories, popular cards, FAQs
│   │   ├── languageData.js         # Complete Hindi + English card translations
│   │   └── weddingData.js          # Wedding subcategories & templates
│   ├── services/
│   │   └── firebaseAuth.js         # Firebase initialization, Google Sign-In & auth listener
│   ├── styles/
│   │   ├── colors.css              # Global CSS color tokens (light & dark themes)
│   │   └── colors.js               # Global JS COLORS palette
│   ├── utils/
│   │   └── celebrations.js         # Confetti burst & petal shower effects
│   ├── App.css                     # Application layout, animations, and responsive styles
│   ├── App.js                      # Root state, hash routing, cart, and modals
│   └── index.js                    # Entry point
├── .env.example                    # Environment variable template
├── .gitignore                      # Git ignore rules for env files
├── babel.config.json               # Babel presets
├── package.json                    # Scripts and dependencies
└── webpack.config.js               # Webpack 5 & DotenvPlugin configuration
```

---

## License

ISC
