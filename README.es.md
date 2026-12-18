# ARA 1521 — Contador de Votos de Asamblea

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1521 logo" width="124">

> Quorum first, then the count — every motion tallied in the open.

Local, privado y trilingüe (EN/PT/ES). El servidor escucha solo en `127.0.0.1:15210`, usa solo la biblioteca estándar y no envía nada fuera.

## Qué hace

Un escrutinio de urna para asambleas de condominio y asociaciones: primero el quórum, luego sí/no/abstenciones por moción frente a su fracción requerida. Privado y sin conexión.

- Condominium and association vote counter with quorum check.
- Score, indicators, item-by-item status, warnings and next steps — computed locally from your JSON.
- Interface: ballot box tally (dark premium dashboard, accent `#f472b6`), complete in EN/PT/ES.

## Demostración (determinista, sin conexión)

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

## Captura de pantalla

![print](assets/print.png)

## Gráfico

![grafico](assets/grafico.svg)

## Cómo ejecutar

```sh
./bin/ara1521 demo
./bin/ara1521 tally exemplo/votacao.json
./bin/ara1521 grafico assets/grafico.svg   # TypeScript: grafico imprime en stdout
./bin/ara1521 serve   # http://127.0.0.1:15210
make check
```

La interfaz web es completa en inglés, portugués y español: selector EN/PT/ES visible, preferencia guardada en `localStorage`, inglés por defecto. La CLI acepta `--lang en|pt|es`.

## API

- `GET /api/health` → `{"ok":true,"agente":"ara1521","porta":15210}`
- `GET /api/demo` → resultado determinista de la demo en JSON
- `POST /api/tally` → analiza tu JSON (mismo formato que `exemplo/votacao.json`)

## Pruebas

```sh
make check   # pruebas + diff del gráfico determinista + demo + ejemplo
```

Las pruebas cubren el núcleo, los tres diccionarios i18n (mismo conjunto de claves), selector/localStorage/inglés por defecto, los tres README enlazándose y la API HTTP.

## Privacidad

Todo se ejecuta en tu máquina. Sin cuentas, sin telemetría, sin CDN, sin llamadas de red externas. Tus datos nunca salen de `127.0.0.1`.

## Límites honestos

Límites honestos: ayuda de conteo, no es asesoramiento jurídico ni certificación de ninguna votación. El quórum y las fracciones de aprobación dependen de los estatutos y la ley aplicable (algunos temas exigen mayorías cualificadas) — verifica la regla de cada moción antes de confiar en el resultado.

## Licencia

MIT — ver [LICENSE](LICENSE). Parte de la familia ARA (15xx Justicia, Derechos y Sociedad).
