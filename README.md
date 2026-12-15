# Parfémový poradce ESSENS

Interaktivní komponenta, která zákazníkovi pomůže vybrat parfém podle jeho preferencí. Zákazník odpoví na 4 krátké otázky a dostane 1–3 doporučené produkty s fotografií, názvem, popisem a cenou.

**Živé demo:** https://essens-task.vercel.app/

## Spuštění

Vyžaduje Node.js 20.19+ nebo 22.12+ (vyvíjeno na Node 22).

```bash
npm install
npm run dev      # vývojový server na http://localhost:5173
npm test         # testy 
```

## Technologie

- **React 19 + TypeScript**
- **Vite**
- **Tailwind CSS v4**
- **Vitest**
- **@fontsource/roboto**

## Struktura

```
src/
  components/
    PerfumeAdvisor.tsx   kořenová komponenta
    IntroScreen.tsx      úvodní obrazovka
    QuizStep.tsx         jedna otázka (radio / checkbox), validace
    ProgressBar.tsx      průběh kvízu
    ResultList.tsx       obrazovka s doporučením
    ProductCard.tsx      karta produktu
  hooks/useQuiz.ts       stav kvízu (useReducer)
  lib/
    recommend.ts         doporučovací algoritmus 
    recommend.test.ts    testy
    answers.ts           převod odpovědí z UI na typované Answers
    labels.ts            české popisky a formátování ceny
  data/
    products.json        produkty
    questions.json       otázky a možnosti
  types.ts               sdílené typy
```

`PerfumeAdvisor` dostává produkty i otázky přes props a nezávisí na okolní stránce. Texty otázek a možností jsou v JSONu, takže je lze upravit nebo přeřadit bez zásahu do kódu komponent. Přidání nového kritéria (např. roční období) vyžaduje úpravu typů a doporučovací logiky.

## Jak funguje doporučení

Logika je v `src/lib/recommend.ts` a je oddělená od UI:

1. **Pohlaví** je tvrdý filtr. Dámské nebo pánské parfémy + unisex, případně vše.
2. Každý produkt dostane body:
   - **+3** za každý shodný typ vůně,
   - **+2** za shodnou příležitost,
   - **+2** za přesnou intenzitu, **+1** za sousední (např. „střední“ místo „jemné“).
3. Produkty se seřadí podle skóre. Vrátí se nejlepší a až dva další, pokud mají alespoň 60 % jeho skóre. Proto zákazník vidí 1–3 produkty a žádné slabé shody jen kvůli doplnění počtu.
4. Pokud nejlepší výsledek nemá žádný ze zvolených typů vůně (např. sladká vůně pro muže v datech není), zobrazí se hláška, že jde o nejbližší shodu.

Váhy lze ladit na jednom místě.

## Přístupnost

- Celý kvíz lze ovládat pouze klávesnicí (Tab, šipky, mezerník, Enter).
- Po přechodu na další otázku nebo výsledky se fokus přesune na nadpis.
- Validace: bez výběru nelze pokračovat. Chyba se zobrazí jako text s `role="alert"` a je propojená přes `aria-describedby`.

## Data

Fotografie produktů pochází z e-shopu ESSENS a jsou použity pouze pro účely tohoto úkolu. Intenzita, příležitosti a většina popisů jsou ukázková data doplněná pro účely úkolu.

Pokud se fotka produktu nenačte, zobrazí se zástupná ikona.

## Použití AI

Při vývoji jsem jako pomocníka používal AI asistenta na návrh struktury, návrh stylů v Tailwind CSS, psaní části kódu a jeho revizi. Rozhodnutí o řešení jsem dělal sám a celému kódu rozumím.

## Co bych dělal s více časem

- Otestovat komponenty nejen logiku.
- Jemné animace mezi kroky.
- Vyladit váhy doporučení podle reálných dat o nákupech.