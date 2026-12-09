# Incident Timeline Correlator

Normalize supplied deploy, feature-flag, metric and log events into a chronological incident timeline with transparent time-window correlations.

**Paid API:** `POST /v1/timeline` — 0.04 USDC on Base with x402. **Free example:** `GET /example`. **Health:** `GET /health`.

## Example request

```json
{
  "window_seconds": 300,
  "events": [
    {
      "at": "2026-12-01T10:00:00Z",
      "source": "deploy",
      "service": "api",
      "type": "release",
      "summary": "v2.4 deployed"
    },
    {
      "at": "2026-12-01T10:02:00Z",
      "source": "metric",
      "service": "api",
      "type": "error_rate",
      "summary": "5xx increased"
    }
  ]
}
```

## Deploy

Requires Node.js and a Cloudflare account. `npm ci`, then `npm run deploy`. The included `PAY_TO` is the existing shared public Base recipient. Never send a payment without the caller's explicit authorization.

## Scope and privacy

Events are evaluated from this request only; no telemetry is fetched or retained. The service returns a deterministic report and does not retain request bodies. Review all output before acting on it.

Contact: jeremy@jeremycarter.ca

## Support

If this tool saves you time, you can sponsor its development: [defcron](https://github.com/sponsors/defcron) or [gptenv](https://github.com/sponsors/gptenv).

MIT License.
