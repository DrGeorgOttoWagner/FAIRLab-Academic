# Build the website

Python 3.13.

```bash
python3.13 -m venv .venv
```

```bash
.venv/bin/pip install -r requirements.txt
```

```bash
.venv/bin/mkdocs serve --no-livereload --dev-addr 127.0.0.1:8650
```

The finished website is made with `mkdocs build --strict` and lands in `site/`. KaTeX 0.19.1 and Mermaid 12.4.1 (both MIT) are stored in `docs/assets`, so no external service is contacted.
