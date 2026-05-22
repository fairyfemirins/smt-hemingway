# Open Hemingway (Static Prototype)

An open-source alternative to Hemingway Editor Plus, built as a static HTML/JS prototype. This MVP provides:

## Features
- **Readability Analysis:** Grade level, adverb count, passive voice detection.
- **Style Highlighting:** Hemingway-style highlighting for adverbs and passive voice.
- **Client-Side:** No backend required — runs entirely in the browser.

## Roadmap
- Custom LLM API key support (HuggingFace, Ollama, local models).
- Advanced readability metrics (Flesch-Kincaid, Gunning Fog).
- Export to Markdown/PDF.

## Quick Start
```bash
# Clone the repo
git clone https://github.com/femirins/smt-hemingway.git
cd smt-hemingway

# Run locally
python3 -m http.server 8000
```

Open `http://localhost:8000/templates/index.html` in your browser.

## License
MIT