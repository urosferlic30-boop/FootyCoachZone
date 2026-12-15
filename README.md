# FootyCoachZone
⚽ FootyCoachZone

Mobilna aplikacija za organizacijo nogometne ekipe, sestavljanje postav in načrtovanje taktik.

FootyCoachZone je mobilna aplikacija, namenjena nogometnim trenerjem, ki želijo na enem mestu organizirati svojo ekipo, upravljati igralce, sestavljati nogometne postave, načrtovati taktike in spremljati rezultate tekem skozi sezono.

Aplikacija bo razvita z uporabo tehnologij React Native, Expo, TypeScript in SQLite.

📱 Glavne funkcionalnosti

Upravljanje igralcev – dodajanje, urejanje, pregledovanje in brisanje igralcev.

Nogometne formacije – sestavljanje postav s formacijami 4-4-2, 4-3-3 in 3-5-2.

Načrtovanje taktik – ustvarjanje, urejanje in shranjevanje različnih taktičnih zamisli.

Upravljanje tekem – beleženje datumov tekem, nasprotnikov in rezultatov.

Zgodovina tekem – pregled preteklih tekem in uspešnosti ekipe.

Nogometni API – pridobivanje podatkov o nogometnih tekmovanjih in tekmah.

Vremenski API – prikaz vremenske napovedi za lokacijo tekme.

AI-pomočnik za taktiko – priprava predlogov taktik na podlagi podatkov in želja trenerja.

Delovanje brez povezave – dostop do lokalno shranjenih podatkov tudi brez internetne povezave.

🛠️ Uporabljene tehnologije

Tehnologija

Namen

React Native

Razvoj mobilne aplikacije

Expo

Razvojno okolje in izdelava mobilne aplikacije

TypeScript

Bolj varno in pregledno programiranje

SQLite

Lokalna podatkovna baza

Jest

Unit testiranje

React Native Testing Library

Komponentno testiranje

ESLint

Preverjanje kakovosti kode

Prettier

Oblikovanje kode

Git in GitHub

Upravljanje izvorne kode

GitHub Actions

Samodejno preverjanje projekta (CI)

🗄️ Podatkovna baza

Aplikacija uporablja lokalno podatkovno bazo SQLite za shranjevanje podatkov.

Glavne tabele podatkovne baze:

players – podatki o igralcih.

lineups – shranjene nogometne postave.

lineup_players – povezava med igralci in postavami.

tactics – shranjene taktike.

matches – podatki o tekmah in rezultatih.

api_cache – predpomnjeni podatki nogometnega API-ja.

weather_cache – predpomnjeni vremenski podatki.

Tabele so povezane s primarnimi in tujimi ključi, kar omogoča urejeno shranjevanje in povezovanje podatkov.

🌐 Zunanji API-ji

1. football-data.org

API bo uporabljen za pridobivanje:

Nogometnih tekmovanj.

Razporedov tekem.

Podatkov o ekipah.

Rezultatov tekem.

Spletna stran: https://www.football-data.org/

2. Open-Meteo

API bo uporabljen za pridobivanje:

Vremenske napovedi.

Temperature.

Verjetnosti padavin.

Hitrosti vetra.

Spletna stran: https://open-meteo.com/

Podatki obeh API-jev se bodo predpomnili v lokalni podatkovni bazi SQLite. Tako bo aplikacija lahko prikazala zadnje shranjene podatke tudi v primeru nedelovanja internetne povezave.

📂 Struktura projekta

FootyCoachZone/
│
├── app/
│   ├── screens/
│   └── navigation/
│
├── src/
│   ├── components/
│   ├── features/
│   │   ├── players/
│   │   ├── lineups/
│   │   ├── tactics/
│   │   ├── matches/
│   │   ├── competitions/
│   │   ├── weather/
│   │   └── ai-assistant/
│   │
│   ├── database/
│   ├── repositories/
│   ├── services/
│   ├── types/
│   └── utils/
│
├── __tests__/
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── ARCHITECTURE.md
├── README.md
├── package.json
├── app.json
└── tsconfig.json

🚀 Namestitev projekta

Potrebne komponente

Za razvoj projekta potrebuješ:

Node.js

npm

Expo

Android telefon ali emulator

Expo Go (samo za razvoj)

Postopek namestitve

Prenesi projekt iz GitHub repozitorija:

git clone NASLOV_TVOJEGA_GITHUB_REPOZITORIJA

Odpri projektno mapo:

cd FootyCoachZone

Namesti potrebne odvisnosti:

npm install

Zaženi razvojni strežnik:

npx expo start

S telefonom skeniraj QR-kodo v aplikaciji Expo Go.

📦 Izdelava Android aplikacije

Expo Go se uporablja samo med razvojem.

Za izdelavo samostojne Android aplikacije se uporablja EAS Build.

Namestitev EAS CLI:

npm install -g eas-cli

Prijava:

eas login

Izdelava Android APK:

eas build --platform android --profile preview

Po končani izdelavi je mogoče datoteko APK namestiti na fizični Android telefon in preveriti delovanje aplikacije.

🧪 Testiranje

Za testiranje projekta se uporabljata Jest in React Native Testing Library.

Zagon testov:

npm test

Preverjanje kode z ESLint:

npm run lint

Preverjanje oblikovanja kode:

npm run format:check

Preverjanje TypeScript:

npm run typecheck

Testiranje vključuje preverjanje pravilnosti podatkov, shranjevanja v SQLite, delovanja formacij, obravnave napak API-jev in prikaza komponent.

🔄 Upravljanje izvorne kode (Git)

Za upravljanje projekta se uporablja Git in GitHub.

Uporabljene veje:

main – stabilna različica projekta.

develop – razvojna veja.

feature/* – razvoj novih funkcionalnosti.

fix/* – popravljanje napak.

Spremembe se razvijajo v ločenih vejah in se v glavno razvojno vejo združujejo prek zahtev za združitev (Pull Requests).

⚙️ Samodejno preverjanje projekta (CI)

Za samodejno preverjanje projekta se uporablja GitHub Actions.

Ob vsaki spremembi ali zahtevi za združitev se samodejno preverijo:

Napake TypeScript.

Pravila ESLint.

Oblikovanje kode s Prettier.

Unit testi z Jest.

S tem se zagotavlja boljša kakovost in zanesljivost izvorne kode.

🏗️ Arhitektura aplikacije

Aplikacija uporablja večplastno arhitekturo:

Uporabniški vmesnik (UI) – zasloni in komponente aplikacije.

Funkcionalna plast – logika posameznih funkcionalnosti.

Repository plast – komunikacija z lokalno podatkovno bazo SQLite.

Service plast – komunikacija z zunanjimi API-ji.

Podatkovna plast – lokalno shranjevanje podatkov in migracije baze.

Več informacij o arhitekturi je na voljo v datoteki ARCHITECTURE.md.

🔒 Varnost

API-ključi in gesla ne smejo biti objavljeni v GitHub repozitoriju.

Podatki ekipe se shranjujejo lokalno na napravi.

Odgovori zunanjih API-jev se preverijo pred shranjevanjem.

Predloge, ki jih ustvari AI, mora pregledati trener.

Uporabniški podatki se ne pošiljajo zunanjim storitvam brez ustrezne potrebe.

🎯 Cilj projekta

Glavni cilj projekta FootyCoachZone je nogometnim trenerjem olajšati organizacijo in načrtovanje dela.

Aplikacija želi nadomestiti papirnate zapiske s preprosto digitalno rešitvijo, ki trenerjem omogoča boljši pregled nad igralci, postavami, taktikami in rezultati tekem.

👨‍💻 Avtor

Uroš

Projekt: FootyCoachZone

FootyCoachZone – Načrtuj ekipo. Pripravi taktiko. Osvoji igro.
