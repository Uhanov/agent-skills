# Focused method

Measure a representative baseline before changing code. Separate network, main-thread, rendering and memory costs; use traces and allocation profiles. Compare same workload and device, report median and tail. Optimize measured bottleneck, not guessed micro-optimizations. For web field metrics use LCP, INP and CLS at the 75th percentile; lab proxies are not field results. Check functionality and resource tradeoffs.

## Reference bibliography
- https://web.dev/articles/vitals
- https://developer.chrome.com/docs/devtools/performance

Consult current official requirements when relevant; links are reference starting points, not proof of completed verification.
