# 🌱 Green Sol — AI Crop Diagnosis MVP

> **Agricultural Intelligence for Africa**
> Helping smallholder farmers diagnose crop problems using AI — no agronomist required.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-52b788?style=for-the-badge)](https://YOUR-USERNAME.github.io/green-sol-mvp)
[![Status](https://img.shields.io/badge/Status-MVP%20v0.1-d4a017?style=for-the-badge)]()
[![Region](https://img.shields.io/badge/Region-East%20Africa-2d6a4f?style=for-the-badge)]()

---

## 🎯 What It Does

A farmer types a description of their crop problem in plain language. Green Sol analyses the input against an African agricultural knowledge base and returns:

- ✅ **Likely diagnosis** with crop condition name
- 📊 **AI confidence score** (percentage match)
- 🚦 **Severity rating** (Low / Moderate / High / Critical)
- 💊 **Recommended treatment** tailored to African farming conditions
- 🔬 **Condition category** (Fungal / Bacterial / Viral / Pest / Nutrient / Abiotic)

**Example:**

> *"My maize leaves have yellow stripes and the plants are not growing well"*

→ **Diagnosis:** Nitrogen Deficiency · **Confidence:** 84% · **Severity:** Moderate

---

## 🚀 Live Demo

👉 **[View Live on GitHub Pages](https://YOUR-USERNAME.github.io/green-sol-mvp)**

---

## 🗂 Project Structure

```
green-sol-mvp/
├── index.html          # Main application interface
├── style.css           # Full stylesheet (dark organic theme)
├── app.js              # Diagnosis engine + UI logic
├── data/
│   └── crop-database.json   # Agricultural knowledge base (24 conditions)
└── README.md
```

---

## 🌍 Knowledge Base Coverage

| Crop | Conditions Covered |
|------|-------------------|
| Maize | Nitrogen Deficiency, Streak Virus, Grey Leaf Spot, Stem Borer, Fall Armyworm |
| Tomato | Early Blight, Leaf Curl Virus, Bacterial Wilt, Blossom End Rot |
| Beans | Insect Damage, Bean Rust, Angular Leaf Spot |
| Potato | Late Blight, Common Scab |
| Kale (Sukuma Wiki) | Diamondback Moth, Nitrogen Deficiency |
| Coffee | Coffee Berry Disease, Leaf Rust |
| Rice | Blast Disease |
| Groundnut | Rosette Virus |
| Watermelon | Powdery Mildew |
| Onion | Purple Blotch |
| Sweet Potato | Weevil Infestation |
| General | Drought Stress, Waterlogging / Root Rot |

---

## 🧠 How the Diagnosis Engine Works

```
User Input (natural language)
        ↓
Tokenization & keyword extraction
        ↓
Symptom matching against knowledge base
        ↓
Confidence scoring algorithm:
  - Symptom keyword matches     (+30 pts each)
  - Partial word matches        (+10 pts)
  - Crop name / alias match     (+20 pts bonus)
  - Confidence boost keywords   (+15 pts each)
        ↓
Top-ranked match returned with confidence %
        ↓
Diagnosis, severity & treatment rendered
```

No backend, no ML model, no API costs. Pure JavaScript — runs entirely in the browser.

---

## 📦 Running Locally

1. Clone the repo:
   ```bash
   git clone https://github.com/YOUR-USERNAME/green-sol-mvp.git
   cd green-sol-mvp
   ```

2. Serve locally (required for JSON fetch):
   ```bash
   # Python 3
   python -m http.server 8000

   # Node.js
   npx serve .
   ```

3. Open `http://localhost:8000` in your browser.

> ⚠️ **Note:** Opening `index.html` directly as a file will not work due to browser CORS restrictions on local file fetches. Always use a local server.

---

## 🌐 Deploying to GitHub Pages

1. Push this repo to GitHub
2. Go to **Settings → Pages**
3. Set source to `main` branch, `/ (root)` folder
4. Your site will be live at `https://YOUR-USERNAME.github.io/green-sol-mvp`

---

## 🗺 Roadmap

| Phase | Feature | Status |
|-------|---------|--------|
| MVP v0.1 | Text-based crop diagnosis | ✅ Live |
| v0.2 | Image upload + visual analysis | 🔜 Planned |
| v0.3 | Weather & flood risk alerts | 🔜 Planned |
| v1.0 | Full web app + farmer profiles | 🔜 Planned |
| v2.0 | Mobile app (PWA) | 🔜 Planned |
| v3.0 | Drone integration dashboard | 🔜 Planned |

---

## 👤 About Green Sol

Green Sol is an AI-powered precision agriculture platform being built to address food insecurity across Sub-Saharan Africa. By giving farmers intelligent crop diagnosis tools, we aim to:

- Reduce crop losses through early problem detection
- Eliminate the knowledge gap between smallholder farmers and agronomists
- Build the largest African crop disease dataset

**Based in Nairobi, Kenya · Founded 2024**

---

## 📄 License

MIT License · See [LICENSE](LICENSE)

---

*Built with purpose. One field, one farm, one harvest at a time.* 🌍
