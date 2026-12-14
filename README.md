# RAWYOGAOLIVE

React + Vite-version av yogasidan. Design, bilder, typsnitt, intro, klassfilter och privatförfrågan följer den befintliga sidan.

## Starta i VS Code

1. Öppna `RawYoga.code-workspace` eller hela mappen `RawYoga`.
2. Välj **Terminal → New Terminal**.
3. Kör:

```sh
npm install
npm run dev
```

Öppna localhost-adressen som terminalen visar. Spara en fil för att se ändringen direkt. Låt terminalen fortsätta köra; stoppa med Ctrl+C.

Node.js 20.19+ eller 22.12+ behövs. Node 24 fungerar också.

## Var ändrar jag?

- `src/content.js`: startsidans texter och exempelklasser.
- `src/styles.css`: färger, typsnitt, storlekar och layout.
- `src/components/Logo.jsx`: logosymbol och logotyp.
- `src/components/Intro.jsx`: bildintro och timing.
- `src/components/Home.jsx`: startsida och filosofi.
- `src/components/Classes.jsx`: klasslista, filter och dialog.
- `src/components/PrivateClasses.jsx`: formulär för privatklasser.
- `src/App.jsx`: toppmeny och navigation.
- `src/assets/`: lokala bilder och typsnitt. Bild- och typsnittsreferenser i CSS går via `assets/`.

Formuläret förbereder och kopierar en text; det skickar inget. Klasserna är exempel. Koppla på riktiga tider och bokning innan lansering.

Introt visas en gång per session. För att se det igen: öppna en ny privat webbläsarsession. Besökare med minskad rörelse får inget intro.

## GitHub

Skapa ett tomt GitHub-repo. Kör följande i projektmappen, ersätt adressen med ditt repo:

```sh
git init
git add .
git commit -m "Initial RAWYOGAOLIVE React site"
git branch -M main
git remote add origin https://github.com/DITT-NAMN/DITT-REPO.git
git push -u origin main
```

`.gitignore` ser till att `node_modules`, byggfiler och lokala miljövariabler inte läggs till.

## Vercel

Importera GitHub-repot som ett nytt projekt. Välj **Vite** om det inte upptäcks automatiskt:

- Root Directory: projektmappen som innehåller `package.json`.
- Build Command: `npm run build`.
- Output Directory: `dist`.
- Install Command: `npm install`.

När du pushar ändringar till den anslutna produktionsgrenen bygger och publicerar Vercel sidan. Navigationen använder hash-länkar, så ingen rewrite behövs. GitHub och Vercel är inte anslutna eller skapade av konverteringen.

## Kontrollera produktionsversionen lokalt

```sh
npm run build
npm run preview
```

Öppna preview-adressen som skrivs ut i terminalen.
