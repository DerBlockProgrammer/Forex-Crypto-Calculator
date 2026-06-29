# Crypto & Forex Rechner — Angular 17

Professioneller Währungsrechner mit Live-Daten für Krypto und Forex.

## Features

**Forex:**
- Positionsgröße berechnen (Lots)
- Risiko % vom Konto
- Stop-Loss & Take-Profit in Pips
- Spread-Kosten abziehen
- Risk/Reward Visualisierung

**Krypto:**
- Live-Kurse via CoinGecko API (kostenlos, kein Key nötig)
- Krypto → Fiat Konverter
- Portfolio Tracker mit P&L
- Gewinn/Verlust Simulator

## Start

```bash
npm install
npm start
# → http://localhost:4200
```

## Live-Daten

Die App nutzt die **CoinGecko API** (https://www.coingecko.com/api) — kostenlos,
kein API-Key nötig. Bei Nichtverfügbarkeit werden automatisch Fallback-Kurse angezeigt.

## Eigene Kurse (Forex)

Forex-Kurse sind als Referenzwerte hinterlegt (`crypto.service.ts → getForexRates()`).
Für Echtzeit-Forex kannst du einen kostenlosen Key bei https://exchangerate-api.com
holen und dort eintragen.

## Build

```bash
npm run build:prod
# → dist/calculator/browser/  auf Webserver hochladen
```
