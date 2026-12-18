# ARA 1521 — Assembly Vote Counter

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1521 logo" width="124">

> Quorum first, then the count — every motion tallied in the open.

Local, private and trilingual (EN/PT/ES). The server binds only to `127.0.0.1:15210`, uses only the standard library, and sends nothing anywhere.

## What it does

A ballot-box tally for condominium and association assemblies: quorum check first, then yes/no/abstain per motion against its required fraction. Private and offline.

- Condominium and association vote counter with quorum check.
- Score, indicators, item-by-item status, warnings and next steps — computed locally from your JSON.
- Interface: ballot box tally (dark premium dashboard, accent `#f472b6`), complete in EN/PT/ES.

## Demo (deterministic, offline)

Input: [`exemplo/votacao.json`](exemplo/votacao.json) — fixed fictional data, reference date fixed, fully offline.

```json
{
  "agent": "ara1521",
  "score": 70,
  "metrics": [
    {
      "label": "total_units",
      "value": 60
    },
    {
      "label": "present",
      "value": 42
    },
    {
      "label": "quorum_needed",
      "value": 30
    },
    {
      "label": "participation",
      "value": 70
    },
    {
      "label": "motions",
      "value": 3
    },
    {
      "label": "passed",
      "value": 2
    }
  ],
  "items": [
    {
      "title": "Approve 2027 budget",
      "detail": "yes 30 · no 8 · abstain 4 · yes 78.9% of valid · required 50%",
      "status": "passed_s",
      "value": 78.9
    },
    {
      "title": "Renovate playground",
      "detail": "yes 21 · no 19 · abstain 2 · yes 52.5% of valid · required 50%",
      "status": "passed_s",
      "value": 52.5
    },
    {
      "title": "Change facade color",
      "detail": "yes 25 · no 15 · abstain 2 · yes 62.5% of valid · required 66.7%",
      "status": "failed_s",
      "value": 62.5
    }
  ],
  "warnings": [],
  "steps": [
    "verify_quorum",
    "record_minutes",
    "announce_results",
    "archive_ballots"
  ]
}
```

## Screenshot

![print](assets/print.png)

## Chart

![grafico](assets/grafico.svg)

## How to run

```sh
./bin/ara1521 demo
./bin/ara1521 tally exemplo/votacao.json
./bin/ara1521 grafico assets/grafico.svg   # TypeScript: grafico prints to stdout
./bin/ara1521 serve   # http://127.0.0.1:15210
make check
```

The web interface is complete in English, Portuguese and Spanish: visible EN/PT/ES selector, preference saved in `localStorage`, English by default. CLI accepts `--lang en|pt|es`.

## API

- `GET /api/health` → `{"ok":true,"agente":"ara1521","porta":15210}`
- `GET /api/demo` → deterministic demo result as JSON
- `POST /api/tally` → analyze your JSON (same shape as `exemplo/votacao.json`)

## Tests

```sh
make check   # tests + deterministic chart diff + demo + example
```

Tests cover the core logic, the three i18n dictionaries (same key set), the selector/localStorage/English default, the three READMEs linking to each other, and the HTTP API.

## Privacy

Everything runs on your machine. No accounts, no telemetry, no CDN, no external network calls. Your data never leaves `127.0.0.1`.

## Honest limits

Honest limits: a counting aid, not legal advice and not a certification of any vote. Quorum and approval fractions depend on your convention/bylaws and applicable law (some matters demand qualified majorities) — verify the rule for each motion before relying on the result.

## License

MIT — see [LICENSE](LICENSE). Part of the ARA family (15xx Justice, Rights & Society).
