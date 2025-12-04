# 🤖 Slack Bot (TypeScript) - Rychlá reference

## 📦 Co je zahrnuto

✅ Kompletní Slack bot v TypeScriptu
✅ Yarn package manager  
✅ Typová bezpečnost a IDE podpora
✅ Automatický setup skript
✅ Testovací skript
✅ Docker podpora
✅ PM2 konfigurace
✅ Kompletní dokumentace v češtině

## 🚀 Rychlý start (3 kroky)

1. **Setup**
   ```bash
   cd slack-bot-ts
   ./setup.sh
   ```

2. **Konfigurace**
   - Získejte Slack token: https://api.slack.com/apps
   - Upravte `.env` soubor s vašimi údaji

3. **Spuštění**
   ```bash
   yarn test    # Test připojení
   yarn dev     # Spustit (vývojový režim)
   # nebo
   yarn build   # Zkompilovat
   yarn start   # Spustit (produkční režim)
   ```

## 📂 Přehled souborů

| Soubor | Účel |
|--------|------|
| `src/index.ts` | Hlavní aplikace bota |
| `src/test.ts` | Test Slack připojení |
| `src/config.ts` | Načítání konfigurace |
| `src/types.ts` | TypeScript typy |
| `package.json` | Závislosti (Yarn) |
| `tsconfig.json` | TypeScript konfigurace |
| `.env.example` | Šablona konfigurace |
| `setup.sh` | Automatický setup |
| `README.md` | Kompletní dokumentace (EN) |
| `INSTALL_CZ.md` | Instalační průvodce (CZ) |

## ⚙️ Konfigurace (.env soubor)

```env
SLACK_BOT_TOKEN=xoxb-vas-token      # Povinné
SLACK_CHANNEL_ID=C1234567890        # Povinné  
SLACK_MESSAGE=Vaše zpráva           # Volitelné
CRON_TIME=30 10 * * 1-5            # 10:30 pracovní dny
TIMEZONE=Europe/Prague              # Vaše časová zóna
```

## 🔧 Příkazy

```bash
yarn install    # Nainstalovat závislosti
yarn build      # Zkompilovat TypeScript
yarn start      # Spustit bota (produkční)
yarn dev        # Spustit bota (vývojový)
yarn test       # Otestovat připojení
yarn watch      # Automatická kompilace při změnách
```

## 🔷 TypeScript vs JavaScript

**Výhody TypeScript:**
- ✅ Typová kontrola při kompilaci
- ✅ Lepší IntelliSense a autocomplete
- ✅ Chyby odhalené před spuštěním
- ✅ Refaktoring s jistotou
- ✅ Dokumentace v kódu

**Kompromisy:**
- ⚠️ Vyžaduje kompilaci (`yarn build`)
- ⚠️ Trochu složitější setup
- ⚠️ Další závislosti (@types balíčky)

## 🌐 Nasazení

### DigitalOcean App Platform (~$5/měsíc)
1. Push na GitHub
2. Připojit repo k App Platform
3. Nastavit jako "Worker"
4. Build: `yarn install && yarn build`
5. Run: `yarn start`
6. Přidat env proměnné
7. Nasadit!

### DigitalOcean Droplet (~$4-6/měsíc)
```bash
ssh root@your_droplet
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt install -y nodejs
npm install -g yarn pm2
cd /var/www && git clone your-repo
cd slack-bot-ts
yarn install && yarn build
pm2 start dist/index.js --name slack-bot
pm2 startup && pm2 save
```

### Docker
```bash
docker-compose up -d
```

## 📅 Příklady rozvrhu (cron)

| Rozvrh | Cron | Popis |
|--------|------|-------|
| 10:30 pracovní dny | `30 10 * * 1-5` | Výchozí |
| 9:00 pracovní dny | `0 9 * * 1-5` | Ráno |
| 14:30 každý den | `30 14 * * *` | Odpoledne |
| 8:00 Po/St/Pá | `0 8 * * 1,3,5` | Konkrétní dny |

## 🆘 Řešení problémů

**Bot se nespouští?**
→ Spusťte `yarn test` pro kontrolu konfigurace

**Chyby TypeScript kompilace?**
→ Spusťte `rm -rf dist && yarn build`

**Špatná časová zóna?**
→ Upravte `TIMEZONE` v `.env`

**Zprávy se neposílají?**
→ Zkontrolujte oprávnění `chat:write`
→ Pozvěte bota: `/invite @BotName`

## 📝 Podpora

- Kompletní docs: Viz `README.md`
- Instalace (CZ): Viz `INSTALL_CZ.md`  
- Slack API: https://api.slack.com/
- Časové zóny: https://en.wikipedia.org/wiki/List_of_tz_database_time_zones

## 🎯 Vývojový vs Produkční režim

**Vývojový režim (`yarn dev`):**
- Používá `ts-node` - spouští TypeScript přímo
- Není potřeba kompilace
- Rychlejší iterace během vývoje
- Pomalejší start

**Produkční režim (`yarn start`):**
- Spouští zkompilovaný JavaScript z `dist/`
- Vyžaduje `yarn build` nejdřív
- Rychlejší běh
- Optimalizovaný pro produkci

## 💡 Tipy

- Používejte `yarn dev` během vývoje
- Používejte `yarn start` v produkci
- VS Code doporučeno pro nejlepší TS zkušenost
- Kontrolujte `src/types.ts` pro všechny typy
- PM2 automaticky restartuje při pádu

---

Vytvořeno s ❤️ a TypeScript | Připraveno k nasazení
