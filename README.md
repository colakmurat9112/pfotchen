# Pfötchen – Ausgaben, Belege & Budget

Statische PWA: keine Server, keine Datenbank. Daten liegen in `localStorage`, Beleg-Fotos in `IndexedDB` – nur auf dem Gerät.

## Veröffentlichen (GitHub Pages)
1. Neues Repository (z. B. `pfoetchen`) anlegen, alle Dateien dieses Ordners hochladen.
2. Settings → Pages → `main` / `(root)` → Save.
3. Öffnen unter `https://<nutzername>.github.io/pfoetchen/` und zum Home-Bildschirm hinzufügen.

## Update ausrollen
In `sw.js` die Konstante `CACHE` hochzählen (z. B. `pfoetchen-v1.0.1`).

## Dateien
- `index.html` – Gerüst (Kopfzeile, Tabs, Datei-Eingaben)
- `style.css` – Pastell-Orange-Design, 100dvh-Layout, Katzen-Animationen
- `app.js` – Logik: Rad, Kalender, Rechner, Belege, IndexedDB, Analyse, Backup, DE/TR
- `icons.js` – 50 eigene SVG-Symbole in 6 Gruppen
- `manifest.json`, `sw.js` – PWA & Offline
- `icons/` – App-Icons
