# Weather CLI

Weekly weather forecast in your terminal, powered by [Open-Meteo](https://open-meteo.com/) — free, no API key needed.

## Requirements

- **Node.js** 18 or later ([nodejs.org](https://nodejs.org/))
- **pnpm** 10.32+ ([pnpm.io](https://pnpm.io/)) — pinned in `package.json`
- An **internet connection** — forecasts are fetched live from Open-Meteo

```bash
# Install pnpm globally if you don't have it
npm install -g pnpm
```

## Initial Setup

### Install an existing copy

If you already have this repo, install dependencies and register the CLI globally:

```bash
pnpm install
pnpm link --global
```

During development, `pnpm link --global` registers the `weather` command so you can run it from anywhere.

### Create the project from scratch

```bash
mkdir weather-cli && cd weather-cli
pnpm init
pnpm add axios chalk commander ora
```

Then add the source files under `src/` and configure `package.json` with ESM, the `weather` bin entry, and the pinned `packageManager` field.

## Stack

| | |
|---|---|
| **Runtime** | Node.js (ESM) |
| **Package manager** | [pnpm](https://pnpm.io/) |
| **Weather API** | [Open-Meteo Forecast](https://open-meteo.com/) |
| **Geocoding** | [Open-Meteo Geocoding](https://open-meteo.com/en/docs/geocoding-api) |
| **Packages** | `axios`, `chalk`, `ora`, `commander` |

## Usage

```bash
weather --city "Tokyo"
weather --city "New York"
weather -c "Dhaka"
weather --city "London"
```

### Options

| Flag | Description | Default |
|------|-------------|---------|
| `-c, --city <city>` | City name to look up | `London` |
| `--celsius` | Show temperatures in Celsius | on (API default) |
| `-V, --version` | Print version | — |
| `-h, --help` | Show help | — |

## Sample Output

```
  📍 London, United Kingdom

┌────────────────┬────────────────┬────────────────┬────────────────┬────────────────┬────────────────┬────────────────┐
│      Fri       │      Sat       │      Sun       │      Mon       │      Tue       │      Wed       │      Thu       │
│     06-26      │     06-27      │     06-28      │     06-29      │     06-30      │     07-01      │     07-02      │
├────────────────┼────────────────┼────────────────┼────────────────┼────────────────┼────────────────┼────────────────┤
│                │       .-.      │       .-.      │                │                │       .-.      │       .-.      │
│       .--.     │      (   ).    │      (   ).    │       .--.     │       .--.     │      (   ).    │      (   ).    │
│    .-(    ).   │     (___(__))  │     (___(__))  │    .-(    ).   │    .-(    ).   │     (___(__))  │     (___(__))  │
│   (___.__)__)  │    ‚ʻ‚ʻ‚ʻ‚ʻ    │    ‚ʻ‚ʻ‚ʻ‚ʻ    │   (___.__)__)  │   (___.__)__)  │    ‚ʻ‚ʻ‚ʻ‚ʻ    │    ‚ʻ‚ʻ‚ʻ‚ʻ    │
│                │    ‚ʻ‚ʻ‚ʻ‚ʻ    │    ‚ʻ‚ʻ‚ʻ‚ʻ    │                │                │    ‚ʻ‚ʻ‚ʻ‚ʻ    │    ‚ʻ‚ʻ‚ʻ‚ʻ    │
├────────────────┼────────────────┼────────────────┼────────────────┼────────────────┼────────────────┼────────────────┤
│    Overcast    │    Showers     │      Rain      │    Overcast    │    Overcast    │      Rain      │      Rain      │
│   36° / 24°    │   33° / 23°    │   26° / 18°    │   25° / 15°    │   24° / 19°    │   24° / 16°    │   24° / 17°    │
│     💧 0mm     │    💧 1.4mm    │   💧 8.85mm    │     💧 0mm     │     💧 0mm     │    💧 0.3mm    │    💧 1.4mm    │
│   💨 19km/h    │   💨 23km/h    │   💨 20km/h    │   💨 15km/h    │   💨 17km/h    │   💨 16km/h    │   💨 22km/h    │
└────────────────┴────────────────┴────────────────┴────────────────┴────────────────┴────────────────┴────────────────┘
```

## How It Works

```
--city "London"
      │
      ▼
 geocode.js  ──►  Open-Meteo Geocoding API  ──►  lat / lon
      │
      ▼
 weather.js  ──►  Open-Meteo Forecast API   ──►  7-day daily data
      │
      ▼
  render.js  ──►  ASCII grid in terminal (icons, temps, rain, wind)
```

1. **Geocode** — Resolve the city name to coordinates via Open-Meteo's geocoding API.
2. **Forecast** — Fetch a 7-day daily forecast (weather code, max/min temp, precipitation, wind).
3. **Render** — Map [WMO weather codes](https://open-meteo.com/en/docs#weathervariable) to ASCII art and print a side-by-side grid.

## Project Structure

```
weather-cli/
├── src/
│   ├── index.js      # Entry point, CLI wiring
│   ├── weather.js    # Fetch + transform weather data
│   ├── geocode.js    # City name → lat/lon
│   ├── render.js     # ASCII art rendering
│   └── icons.js      # Weather condition → ASCII art map
├── package.json
└── README.md
```

## License

ISC
