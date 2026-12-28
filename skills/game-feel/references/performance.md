# performance

Collect frame intervals using monotonic timestamps; report median, p95, max and count above a declared frame budget (16.67 ms at 60 Hz, 8.33 ms at 120 Hz). These are frame pacing indicators, not input latency. Compare same device, scene and workload. Avoid allocation-heavy effects in hot loops, bound pools and remove expired effects. Test reduced motion, low-end devices where available, and repeated actions. Do not claim device performance from desktop emulation alone.
