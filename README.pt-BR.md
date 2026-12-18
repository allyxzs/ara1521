# ARA 1521 — Contador de Votos de Assembleia

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1521 logo" width="124">

> Quorum first, then the count — every motion tallied in the open.

Local, privado e trilíngue (EN/PT/ES). O servidor escuta só em `127.0.0.1:15210`, usa apenas a biblioteca padrão e não envia nada para fora.

## O que faz

Uma apuração de urna para assembleias de condomínio e associações: primeiro o quórum, depois sim/não/abstenções por pauta contra a fração exigida. Privado e offline.

- Condominium and association vote counter with quorum check.
- Score, indicators, item-by-item status, warnings and next steps — computed locally from your JSON.
- Interface: ballot box tally (dark premium dashboard, accent `#f472b6`), complete in EN/PT/ES.

## Demonstração (determinística, offline)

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

## Captura de tela

![print](assets/print.png)

## Gráfico

![grafico](assets/grafico.svg)

## Como rodar

```sh
./bin/ara1521 demo
./bin/ara1521 tally exemplo/votacao.json
./bin/ara1521 grafico assets/grafico.svg   # TypeScript: grafico imprime no stdout
./bin/ara1521 serve   # http://127.0.0.1:15210
make check
```

A interface web é completa em inglês, português e espanhol: seletor EN/PT/ES visível, preferência salva em `localStorage`, inglês como padrão. A CLI aceita `--lang en|pt|es`.

## API

- `GET /api/health` → `{"ok":true,"agente":"ara1521","porta":15210}`
- `GET /api/demo` → resultado determinístico da demo em JSON
- `POST /api/tally` → analisa o seu JSON (mesmo formato de `exemplo/votacao.json`)

## Testes

```sh
make check   # testes + diff do gráfico determinístico + demo + exemplo
```

Os testes cobrem o núcleo, os três dicionários i18n (mesmo conjunto de chaves), seletor/localStorage/inglês padrão, os três READMEs se linkando e a API HTTP.

## Privacidade

Tudo roda na sua máquina. Sem contas, sem telemetria, sem CDN, sem chamadas de rede externas. Seus dados nunca saem de `127.0.0.1`.

## Limites honestos

Limites honestos: ajuda de contagem, não é aconselhamento jurídico nem certificação de votação. Quórum e frações de aprovação dependem da convenção/regimento e da lei aplicável (certas matérias exigem maiorias qualificadas) — verifique a regra de cada pauta antes de confiar no resultado.

## Licença

MIT — veja [LICENSE](LICENSE). Parte da família ARA (15xx Justiça, Direitos & Sociedade).
