# NOTE BRO 2.0

A fresh, mobile-first Binary Options-only trading assistant project.

## Product requirements
- Binary Options only. No Forex mode or Forex-specific calculations.
- Leather/fabric tactile visual identity for the app icon, account gate and PIN keypad.
- PIN creation, confirmation, secure salted hashing and automatic unlock after successful verification.
- Futuristic dark navy, cyan, electric-blue and violet interface after unlock.
- Bengali and English support.
- Strong and Balanced analysis styles, screenshot analysis, signal validation, and honest NO SIGNAL / WAITING states.
- AUTO and MANUAL money management with actual closing-balance-based daily recalculation.
- History, separate trading journal, strategy learning, AI assistant, broker selection and risk monitoring.
- No automatic broker order execution and no fabricated live data or guaranteed returns.

## Development approach
This repository is the fresh primary NOTE BRO 2.0 project. The earlier NOTE BRO repository may be inspected as a reference for reusable, working modules and tests, but all new changes belong here. Reuse only after checking compatibility with this specification and the new design. Do not carry over legacy notebook styling or Forex functionality.

## Runtime
Target Node.js 20+ for the backend and responsive PWA. Native Android-only capabilities such as system-wide floating overlays and MediaProjection require a real Android implementation and user-granted permissions; they must not be represented as working by a web-only mock.

## Safety and security
Never commit secrets or plaintext PINs. Keep provider keys server-side. A local PIN gate is not server authentication or full database encryption. Trading analysis is informational, not a promise of performance.