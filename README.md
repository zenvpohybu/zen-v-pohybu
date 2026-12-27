# Zen v pohybu

Minimalistický dvojjazyčný (CZ/EN) web postavený na [Astro](https://astro.build) s redakčním systémem [Decap CMS](https://decapcms.org) a formuláři přes [Netlify Forms](https://docs.netlify.com/forms/setup/).

## Lokální vývoj

```bash
npm install
npm run dev        # http://localhost:4321  (přesměruje na /cs/)
npm run build      # produkční build do složky dist/
```

### Úprava akcí lokálně přes CMS
V druhém terminálu spusťte `npx decap-server` a otevřete http://localhost:4321/admin/ – změny se ukládají přímo do souborů v `src/content/events/`.

## Kde co upravit

| Co | Kde |
|---|---|
| Texty úvodní stránky a FAQ (CZ/EN) | přes `/admin/` → **Nastavení webu** (`src/data/home-cs.json`, `src/data/home-en.json`) |
| Kontaktní údaje (e-mail, telefon, adresa, sociální sítě, mapa, IČO/DIČ) | přes `/admin/` → **Nastavení webu** (`src/data/contact.json`) |
| Zbývající statické popisky rozhraní (menu, tlačítka formulářů) | `src/i18n/ui.ts` |
| Akce (články) | přes `/admin/` → **Akce** (`src/content/events/cs|en/*.md`) |
| Barvy, písma | `src/styles/global.css` (proměnné v `:root`) |
| Fotky | `public/images/` (nahraďte `placeholder*.svg`) |

> Akce musí mít v obou jazycích **stejný název souboru** (slug), aby přepínání vlaječkou na detailu akce fungovalo. CMS to zajišťuje automaticky.

## Nasazení na Netlify

1. Nahrajte projekt na GitHub a v Netlify zvolte **Add new site → Import from Git** (build nastavení se načte z `netlify.toml`).
2. **Formuláře:** v *Site configuration → Forms* povolte detekci formulářů. Odeslané dotazy (`dotaz`) a přihlášky (`prihlaska-akce`) uvidíte v administraci Netlify; v *Form notifications* nastavte zasílání na e-mail.
3. **CMS:** v *Site configuration → Identity* povolte Identity, registraci nastavte na *Invite only* a zapněte **Git Gateway**. Pozvěte se e-mailem a přihlaste se na `https://vase-domena/admin/`.
4. V `astro.config.mjs` nastavte `site` na skutečnou doménu.
