# Ethica

A reader for Spinoza's *Ethica*: the Latin text shown as a tree that follows
its geometric order (definitions, axioms, propositions, demonstrations…),
with a glossary of difficult words in eight languages.

## Project layout

| Folder | Content |
|---|---|
| `ethica_model/` | The Latin text (`text/ethica-1.txt` … `ethica-5.txt`) and the parser that splits it into typed entities (`model.py`) |
| `ethica_server/` | Flask API serving the parsed text |
| `ethica-interface/` | Vue 3 + Vite interface (see its own [README](ethica-interface/README.md)) |

## Running the project locally

You need **Python 3.10** and **Node.js 20.19+ or 22.12+** with **Yarn 1**
(`npm install -g yarn`). The interface reads the text from the API, so start
both, each in its own terminal.

### 1. API (Flask)

From the repository root:

```sh
python3 -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
python -m ethica_server.app
```

The API runs at <http://127.0.0.1:5010>, in debug mode (it reloads when the
code changes). Its endpoints:

- `GET /load/text`: the five parts, each as a list of typed entities
  (`Propositio`, `Demonstratio`, `Scholium`…), used by the interface;
- `GET /load/raw-text`: the five parts as raw text.

### 2. Interface (Vue 3 + Vite)

```sh
cd ethica-interface
yarn install
yarn dev
```

Open <http://localhost:8080>. If that port is taken, Vite picks the next free
one and prints it. The address of the API comes from `VITE_SITE_API_URL` in
`.env.development`; put your own values in `.env.development.local`, which git
ignores.

### Tests and production build

```sh
cd ethica-interface
yarn test     # unit tests of the tree and the glossary (node --test)
yarn build    # production build in ethica-interface/ethica-dist/
```

The production build calls the API address set in `.env.production`. On the
server side, `ethica_server/server_app.py` exposes the Flask `app` to hand to
a WSGI server. On every push to `master`, the GitHub Actions workflow runs the
tests, builds the interface and uploads `ethica-dist` as an artifact.

### Fetching the text again

The text files are already in `ethica_model/text/`. `retrieve_texts()` in
`ethica_model/data.py` downloads them again from the CLTK copy of the Latin
Library. It writes into `text/` relative to the current folder, so run it from
`ethica_model/`.

## Sources
[PARS PRIMA](http://thelatinlibrary.com/spinoza.ethica1.html),
[SECUNDA](http://thelatinlibrary.com/spinoza.ethica2.html),
[TERTIA](http://thelatinlibrary.com/spinoza.ethica3.html),
[QUARTA](http://thelatinlibrary.com/spinoza.ethica4.html) and 
[QUINTA](http://thelatinlibrary.com/spinoza.ethica5.html).
