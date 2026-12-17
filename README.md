# Danzzic Baileys

**An independently maintained fork of the Baileys WhatsApp Web API library.**

Danzzic Baileys is a TypeScript library for interacting with WhatsApp Web's internal WebSocket-based API. It is based on [WhiskeySockets/Baileys](https://github.com/WhiskeySockets/Baileys) and maintained independently with the goal of preserving compatibility while introducing future improvements.

- **Maintainer:** Danzzicikiwir
- **Upstream:** WhiskeySockets/Baileys
- **Base version:** 7.2.2
- **License:** MIT

> This project is an independent fork of Baileys. Original code, protocol implementations, and contributions remain attributed to their respective upstream authors.

## Packages

This repository contains multiple packages developed together:

| Package | Path | Description |
|---|---|---|
| `baileys` | `packages/baileys/` | TypeScript WhatsApp Web API library |
| `baileys-core` | `packages/core/` | Rust and WebAssembly core for protocol and cryptographic operations |
| `protococktail` | `packages/proto/` | WhatsApp protobuf schemas and generated bindings |
| `libsignal` | `packages/libsignal/` | Signal sessions and sender keys |
| `baileys-voip` | `packages/voip/` | Voice and video calling functionality |

## Installation

For now, Danzzic Baileys is developed directly from this Git repository.

```bash
git clone https://github.com/rxqfaz/Danzzic-Baileys.git
cd Danzzic-Baileys
git checkout danzzic-baileys
pnpm install
```

## Quick Start

Build the project:

```bash
pnpm build
```

Build the core package:

```bash
pnpm build:core
```

Build libsignal:

```bash
pnpm build:libsignal
```

Run tests:

```bash
pnpm test
```

Run lint checks:

```bash
pnpm lint
```

## Example

```typescript
   import makeWASocket from 'baileys'

const sock = makeWASocket({})

sock.ev.on('connection.update', update => {
    const { connection, lastDisconnect, qr } = update

    if (qr) {
        console.log('QR code received. Handle it with a QR renderer.')
    }

    if (connection === 'open') {
        console.log('WhatsApp connection established')
    }

    if (connection === 'close') {
        console.log('Connection closed', lastDisconnect)
    }
})
```

The example demonstrates the general connection pattern. Configuration and connection behavior may depend on the current Baileys API version.

## Project Information

Danzzic Baileys provides public metadata through its API:

```typescript
import { getDanzzicInfo } from 'baileys'

console.log(getDanzzicInfo())
```

Example output:

```json
{
  "name": "Danzzic Baileys",
  "version": "1.0.0",
  "maintainer": "Danzzicikiwir",
  "upstream": "WhiskeySockets/Baileys",
  "description": "Independently maintained Baileys fork",
  "runtime": "Node.js v22.24.0"
}
```

## Contributing

Contributions, bug reports, and suggestions are welcome.

Before contributing, please review the upstream project's development guidelines in [AGENTS.md](./AGENTS.md) and make sure changes preserve the existing API compatibility where possible.

## Disclaimer

Danzzic Baileys is an independent open-source project based on WhiskeySockets/Baileys.

It is not affiliated with or officially maintained by WhatsApp or Meta.

WhatsApp is a trademark of Meta Platforms, Inc.

## License

This project is licensed under the MIT License.

See [LICENSE](./LICENSE) for details.

## Links

- [Danzzic Baileys Repository](https://github.com/rxqfaz/Danzzic-Baileys)
- [Upstream Baileys Repository](https://github.com/WhiskeySockets/Baileys)
- [Baileys Documentation](https://baileys.wiki)
