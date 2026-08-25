# Bakery AI integration boundary

The landing page now exposes an **Ask the baker** workflow. It sends a user-provided planning question to `POST /api/bakery-assistant` with the JSON body `{ "question": string }` and expects `{ "answer": string }`.

The current Bakery source is a static HTML/CSS/JavaScript project and does not expose a server runtime or injected model credentials. Therefore, the browser bridge intentionally falls back to a menu-safe message when the endpoint is unavailable. This is not reported as a completed live AI integration.

A real integration should be implemented server-side with the platform’s injected LLM credentials, grounding the response only in the verified bakery menu, hours, allergen policy, and pickup rules. It should validate question length, avoid inventing availability or allergy guarantees, apply request throttling, and return a useful error status without exposing provider details. The endpoint should be tested with valid, empty, oversized, unavailable-service, and grounded-response cases before the AI feature is marked verified.
