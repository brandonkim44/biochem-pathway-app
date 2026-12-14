# Metabolic Magnetic Pathways

A browser game for learning biochemistry. Each pathway is a pile of fridge magnets, and your job is to rebuild it by drawing arrows between them in the right order.

**Play it:** https://brandonkim44.github.io/biochem-pathway-app/

## Pathways

- Glycolysis
- Gluconeogenesis
- Pentose phosphate pathway
- Citric acid (TCA) cycle
- Oxidative phosphorylation

## Goal

Link the magnets with arrows so they match the real order of reactions. When every arrow is correct, you win.

## How to play

1. Pick a pathway from the fridge and press **start**.
2. **Read the shapes.** Rectangles are substrates, products and carriers. Ovals are enzymes (or, in oxidative phosphorylation, the protein complexes).
3. **Drag** magnets anywhere to tidy them up.
4. **Draw an arrow** by dragging from the dot on the *bottom* of one magnet to the dot on the *top* of the next. Some molecules lead to more than one place, so one magnet can have several arrows.
5. **Stuck?** Click or tap a magnet to flip it and read its description.
6. **Fix a mistake:** double-click an arrow to delete it (tap it on a phone).
7. Use the buttons at the top:
   - **check**: tells you whether your arrows are right
   - **clear all**: removes every arrow
   - **reveal pathway**: spaces the magnets out and draws the full answer

## Best way to play

- **Use a desktop or laptop.** A wide window gives the magnets room, and the "reveal pathway" layout (including the TCA ring and the oxidative phosphorylation diagram) only fits on a wide screen.
- **Phones and tablets work**, but the screen is cramped. Magnets overlap more, and the revealed layout is harder to read. Landscape is better than portrait.
- **Use a recent Chrome, Edge, Firefox or Safari.**
- **Make the window large**, and zoom the browser out a little if the magnets feel crowded.

## Run it locally

```bash
npm ci
npm run dev
```

Then open the address it prints (it ends in `/biochem-pathway-app/`).

Other commands: `npm run build` makes a production build, and `npm run lint` checks the code.

## Built with

React, TypeScript, Vite and Tailwind CSS. The pathway content lives in `src/data/`, one file per pathway.
