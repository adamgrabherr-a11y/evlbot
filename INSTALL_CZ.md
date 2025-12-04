# 🚀 Rychlý průvodce instalací (TypeScript)

## Krok 1: Stažení a extrakce

Rozbalte složku `slack-bot-ts` s všemi soubory.

## Krok 2: Otevření terminálu

Přejděte do složky bota:
```bash
cd slack-bot-ts
```

## Krok 3: Instalace

### Možnost A: Automatická instalace (doporučeno)
```bash
./setup.sh
```

### Možnost B: Manuální instalace
```bash
# Nainstalovat Yarn (pokud nemáte)
npm install -g yarn

# Nainstalovat závislosti
yarn install

# Zkompilovat TypeScript
yarn build

# Vytvořit konfigurační soubor
cp .env.example .env
```

## Krok 4: Konfigurace Slack

1. **Vytvořit Slack aplikaci:**
   - Jděte na: https://api.slack.com/apps
   - Klikněte "Create New App" → "From scratch"
   - Pojmenujte ji a vyberte workspace

2. **Přidat oprávnění:**
   - Jděte na "OAuth & Permissions"
   - Přidejte Bot Token Scopes: `chat:write`
   - Klikněte "Install to Workspace"
   - Zkopírujte "Bot User OAuth Token" (začíná `xoxb-`)

3. **Získat ID kanálu:**
   - Pravé tlačítko na kanál → "View channel details"
   - Zkopírujte Channel ID

## Krok 5: Upravit konfiguraci

Upravte soubor `.env`:
```bash
nano .env
```

Přidejte své údaje:
```env
SLACK_BOT_TOKEN=xoxb-vas-token-zde
SLACK_CHANNEL_ID=C1234567890
SLACK_MESSAGE=Dobré ráno týme! 🌅
TIMEZONE=Europe/Prague
```

Uložte: `Ctrl+O`, zavřete: `Ctrl+X`

## Krok 6: Test

```bash
yarn test
```

Měli byste vidět: ✅ Test message sent successfully!

## Krok 7: Spuštění

```bash
# Produkční režim (zkompilovaný JavaScript)
yarn build
yarn start

# Vývojový režim (bez kompilace, s ts-node)
yarn dev
```

Bot je nyní spuštěný! Zprávy budou posílány v 10:30 každý pracovní den.

## 📂 Struktura projektu

```
slack-bot-ts/
├── src/
│   ├── index.ts       # Hlavní aplikace
│   ├── test.ts        # Testovací skript
│   ├── config.ts      # Načítání konfigurace
│   └── types.ts       # TypeScript typy
├── dist/              # Zkompilovaný JavaScript
├── package.json       # Závislosti
└── tsconfig.json      # TypeScript konfigurace
```

## 🔧 Příkazy

```bash
yarn install    # Nainstalovat závislosti
yarn build      # Zkompilovat TypeScript
yarn start      # Spustit bota (produkční)
yarn dev        # Spustit bota (vývojový režim)
yarn test       # Otestovat připojení
yarn watch      # Sledovat změny a automaticky kompilovat
```

## 🌐 Nasazení na DigitalOcean

Viz kompletní README.md pro instrukce k nasazení.

## 🔷 Výhody TypeScript verze

- ✅ Typová bezpečnost
- ✅ Lepší podpora IDE
- ✅ Dokumentace v kódu
- ✅ Detekce chyb při kompilaci
- ✅ Moderní JavaScript funkce

## 🆘 Řešení problémů

**Bot neposílá zprávy?**
→ Spusťte `yarn test` pro kontrolu konfigurace

**Chyby při kompilaci TypeScript?**
→ Spusťte `rm -rf dist && yarn build`

**Špatná časová zóna?**
→ Upravte `TIMEZONE` v souboru `.env`

**Chybí oprávnění?**
→ Zkontrolujte, že bot má scope `chat:write`
→ Pozvěte bota do kanálu: `/invite @BotName`

---

Potřebujete pomoc? Podívejte se do README.md pro kompletní dokumentaci.
