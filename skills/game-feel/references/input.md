# input

Trace input receipt -> accepted action -> first feedback -> impact -> recovery. Use monotonic timestamps and correlate event IDs; software timestamps are proxies, not physical input-to-photon measurements. Report median and p95 with sample count. Use pointer capture where appropriate, handle pointercancel and coordinate transforms. Buffer only actions allowed by game rules, expire stale input and clear on state transitions. Test rapid taps, drag cancellation and touch versus mouse.
