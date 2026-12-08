# Accessibility Baseline Audit

**Site audited:** https://www.india.gov.in/ (National Portal of India)
**Date:** 8 December 2026
**Tools:** Lighthouse 13.7.0 via PageSpeed Insights (mobile, emulated Moto G Power, slow 4G) and a keyboard-only navigation pass

## Lighthouse scores (mobile)

| Category | Score |
|---|---|
| Performance | 56 |
| Accessibility | 86 |
| Best Practices | 92 |
| SEO | 100 |

Real-user Core Web Vitals assessment: **Failed** (LCP 4.2 s, INP 251 ms, CLS 0.17).
Lab metrics: FCP 3.1 s, LCP 19.6 s, TBT 150 ms, CLS 0.106, Speed Index 9.8 s.

Screenshots are in `screenshots/`:

- [Overall](screenshots/Screenshot_2026_1208_183150.png)
- [Failed Accessibility](screenshots/Screenshot_2026_1208_184724.png)
- [Additional evidence](screenshots/Screenshot_2026_1208_184745.png)
  
## Keyboard-only pass

Method: manual pass in Chrome on Android, using Tab, Shift+Tab, Enter and Esc on the homepage.

| Check | Result |
|---|---|
| Focus indicator visible on every control | Fail: focus disappears on some custom buttons (WEB-006) |
| Skip-to-content link present | Pass: appears on first Tab and Enter jumps past the header |
| Any keyboard trap | Pass: none found |
| Carousel pausable by keyboard | Fail: cannot be paused, and Esc does not stop it (WEB-007) |
| Cookie banner reachable and dismissible by keyboard | Not verified in this pass |

## Findings in remediation-priority order

Full detail is in [accessibility-audit.csv](accessibility-audit.csv).

| Priority | ID | Issue | Reference | Severity |
|---|---|---|---|---|
| P1 | WEB-001 | Insufficient colour contrast | WCAG 1.4.3 | High |
| P1 | WEB-002 | ARIA roles missing required parent | WCAG 1.3.1 | High |
| P1 | WEB-005 | Slow loading (LCP 19.6 s, 7.5 MB payload), Core Web Vitals failed | Architecture | High |
| P1 | WEB-006 | Focus indicator disappears on some custom buttons | WCAG 2.4.7 | High |
| P2 | WEB-003 | `<li>` outside `<ul>`/`<ol>` | WCAG 1.3.1 | Medium |
| P2 | WEB-004 | Touch targets too small or too close | WCAG 2.5.8 | Medium |
| P2 | WEB-007 | Carousel cannot be paused by keyboard | WCAG 2.2.2 | Medium |

## Limitations

Automated tools detect only a subset of accessibility problems. Lighthouse also lists 10 items for manual checking, which this report does not cover.
