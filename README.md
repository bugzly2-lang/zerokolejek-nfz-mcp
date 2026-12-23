# Zero kolejek — Polish NFZ Healthcare Queues MCP Server & Public API

[![MCP](https://img.shields.io/badge/MCP-Streamable%20HTTP%20%26%20stdio-10b981)](https://zerokolejek.pl/api/mcp)
[![Glama MCP Server](https://glama.ai/mcp/servers/bugzly2-lang/zerokolejek-nfz-mcp/badge)](https://glama.ai/mcp/servers/bugzly2-lang/zerokolejek-nfz-mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Public, read-only **Model Context Protocol (MCP)** server and **REST API** providing real-time Polish public healthcare (**NFZ — Narodowy Fundusz Zdrowia**) clinic waiting times across Poland, powered by [Zero kolejek](https://zerokolejek.pl).

> **Po polsku:** Bezpłatny, publiczny serwer MCP i REST API do sprawdzania kolejek do lekarzy i badań na NFZ w całej Polsce (ponad 30 specjalizacji, codzienna aktualizacja z API NFZ + terminy weryfikowane telefonicznie w rejestracjach przychodni). Mapa dla pacjentów: **[zerokolejek.pl](https://zerokolejek.pl)** · Raport „NFZ vs telefon”: **[zerokolejek.pl/raport-nfz/](https://zerokolejek.pl/raport-nfz/)**.

## Features

- **Nationwide Poland coverage:** 13,000+ NFZ clinics across all 16 voivodeships, updated daily from official NFZ Open Data (*Informator o Terminach Leczenia*).
- **30+ medical specialties & diagnostics:** neurologist, ophthalmologist, orthopedist, gynecologist, dentist, dermatologist, endocrinologist, adult & child psychiatrist/psychologist, MRI, CT scan, physiotherapy, and more (supports Polish and English names).
- **Phone-verified clinic dates:** where available, returns real appointment availability verified by phone calls with clinic registrations (`verified_by_phone: true`), catching gaps between NFZ estimates and real clinic schedules.
- **No API key required:** free read-only access (rate-limited to 120 requests/hour per IP).

---

## Quick Start: Remote MCP (Streamable HTTP)

No local installation needed — point any MCP client directly at:

```text
https://zerokolejek.pl/api/mcp
```

### Example MCP Client Configuration (Claude Desktop / Cursor / Windsurf)

```json
{
  "mcpServers": {
    "zero-kolejek-nfz": {
      "url": "https://zerokolejek.pl/api/mcp"
    }
  }
}
```

### Local `stdio` Bridge (for stdio-only MCP clients)

Requires Node.js 18+ (zero external dependencies):

```bash
git clone https://github.com/bugzly2-lang/zerokolejek-nfz-mcp.git
cd zerokolejek-nfz-mcp
node index.mjs
```

```json
{
  "mcpServers": {
    "zero-kolejek-nfz": {
      "command": "node",
      "args": ["/path/to/zerokolejek-nfz-mcp/index.mjs"]
    }
  }
}
```

---

## Available MCP Tools

| Tool | Description | Parameters |
| --- | --- | --- |
| `list_specialties` | Lists all supported Polish NFZ medical specialties, slug IDs, Polish names, and whether a referral (*skierowanie*) is required. | *(none)* |
| `search_nfz_queues` | Finds the fastest NFZ clinics and waiting times in a Polish city for a given specialty, including phone-verified flags. | `city` (string, required), `specialty` (string, required), `limit` (integer 1–20, default 10) |

### Test with `curl` (JSON-RPC 2.0)

```bash
curl -s -X POST https://zerokolejek.pl/api/mcp \
  -H "Content-Type: application/json" \
  -d '{
    "jsonrpc": "2.0",
    "id": 1,
    "method": "tools/call",
    "params": {
      "name": "search_nfz_queues",
      "arguments": { "city": "Gdańsk", "specialty": "neurolog", "limit": 5 }
    }
  }'
```

---

## Public REST API

See [`openapi.yaml`](openapi.yaml) for the full OpenAPI 3.1 schema.

- `GET https://zerokolejek.pl/api/public/queues?city=Warszawa&specialty=ortopeda&limit=5` — returns structured metadata + `clinics` array.
- `GET https://zerokolejek.pl/api/public/queues_list?city=Gdańsk&specialty=neurolog&limit=5` — returns a flat JSON array of clinics (Zapier / Make / n8n friendly).

```bash
curl -s "https://zerokolejek.pl/api/public/queues_list?city=Gda%C5%84sk&specialty=neurolog&limit=3"
```

---

## Links & Data Sources

- **Live NFZ Queue Map:** [https://zerokolejek.pl](https://zerokolejek.pl)
- **MCP Documentation & Integration Guide:** [https://zerokolejek.pl/mcp/](https://zerokolejek.pl/mcp/)
- **Reports (NFZ Estimates vs. Phone Verification):** [https://zerokolejek.pl/raporty/](https://zerokolejek.pl/raporty/) · [Pomorskie Report](https://zerokolejek.pl/raport-nfz/)
- **Example Live Queue Directories:** [Psychiatra dziecięcy NFZ Warszawa](https://zerokolejek.pl/warszawa/psychiatra-dzieciecy/) · [Ortopeda CITO NFZ Warszawa](https://zerokolejek.pl/warszawa/ortopeda-cito/) · [Dentysta NFZ Kraków](https://zerokolejek.pl/krakow/dentysta/)
- **Glama MCP Listing:** [Zero kolejek NFZ MCP on Glama](https://glama.ai/mcp/servers/bugzly2-lang/zerokolejek-nfz-mcp) — browse tools, inspect quality score, or test online in [MCP Inspector](https://glama.ai/mcp/inspector)
- **Upstream Open Data:** NFZ *Informator o Terminach Leczenia* (dane.gov.pl)

## License

MIT — see [LICENSE](LICENSE).
