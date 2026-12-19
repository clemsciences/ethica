# ethica-interface

Vue 3 + Vite reader for Spinoza's *Ethica*.

- **Textus** (`/textus`): the text as a tree following the geometric order —
  Pars → Definitiones / Axiomata / Postulata / Propositiones / Appendix →
  Propositio → Demonstratio, Corollarium, Scholium… Built in
  `src/logic/buildTree.js` from the flat list served by `/load/text`.
- **Glossarium** (`/glossarium`): difficult Latin words with renderings in
  English, German, Dutch, Norwegian, French, Italian, Spanish and Polish
  (`src/data/glossary.js`). Those words are also highlighted in the text.

```sh
yarn            # install
yarn dev        # dev server (API expected at VITE_SITE_API_URL, see .env.development)
yarn test       # unit tests (node --test)
yarn build      # production build in ethica-dist/
```
