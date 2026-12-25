# Cloudflare Free Plan Audit

A practical evaluation of Cloudflare's free-tier cloud infrastructure,
serverless computing, static hosting and networking capabilities.

## Project Objectives

- Evaluate Cloudflare Free plan capabilities.
- Deploy and test serverless REST APIs.
- Deploy a static website using Cloudflare Pages.
- Expose a local application through Cloudflare Quick Tunnel.
- Document practical results and platform limitations.

## Technologies Used

- Cloudflare DNS
- Cloudflare Workers
- Cloudflare Pages
- Cloudflare Tunnel
- JavaScript
- HTML and CSS
- Python
- Wrangler CLI
- PowerShell
- Git

## Practical Test Results

| Service | Test | Result |
|---|---|---|
| DNS | Recursive DNS resolution | Passed |
| Workers | Serverless REST API | HTTP 200 |
| Pages | Static website deployment | HTTP 200 |
| Tunnel | Public HTTPS connectivity | HTTP 200 |
| Tunnel | Connectivity prechecks | 7/7 Passed |

## Live Deployments

- Dashboard: https://cloudflare-audit-dashboard.pages.dev
- Worker API: https://cloudflare-free-plan-audit.akhilbuddhi22.workers.dev
- Health API: https://cloudflare-free-plan-audit.akhilbuddhi22.workers.dev/health

## Repository Structure

- workers/ - Serverless JavaScript API
- pages/ - Static audit dashboard
- evidence/ - Practical test results

## Key Findings

- Serverless APIs can be deployed without managing servers.
- Static websites can be hosted without purchasing a domain.
- Quick Tunnels provide temporary public HTTPS access.
- DNS resolution works through Cloudflare's public resolvers.
- All practical demonstrations were completed without a paid subscription.

## Limitations

- Zero Trust onboarding and authentication testing were excluded.
- Authoritative DNS zone management was not tested.
- Maximum platform quotas were not stress-tested.
- Quick Tunnels are temporary and have no uptime guarantee.
- The Pages deployment used direct upload rather than Git-based builds.

## Official References

- https://developers.cloudflare.com/dns/
- https://developers.cloudflare.com/workers/platform/limits/
- https://developers.cloudflare.com/pages/platform/limits/
- https://developers.cloudflare.com/cloudflare-one/

## Author

Akhil Buddhi

## Audit Date

25 December 2026
