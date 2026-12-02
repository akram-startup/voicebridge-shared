# VoiceBridge Shared Types

Shared TypeScript types for VoiceBridge frontend and backend communication.

## Installation
`ash
npm install @voicebridge/shared-types
`

## Development

### Build
`ash
npm run build
`

### Watch Mode
`ash
npm run dev
`

## Publishing
`ash
npm version patch  # or minor/major
npm publish --access public
`

## Types Exported
- API request/response types
- WebSocket message types
- Configuration types
- Shared enums and constants

## Related Repositories
- [voicebridge-frontend](https://github.com/akram-startup/voicebridge-frontend) - Consumes this package
- [voicebridge-backend](https://github.com/akram-startup/voicebridge-backend) - Provides API contracts
