# Evidence protocol

Record browser, viewport, device scale, route, state and screenshot path. Use identical fixtures for comparison. Disable nondeterministic animation only when it is not the subject of testing. A document scrollWidth greater than clientWidth is a signal, not proof of a defect; intentional scrolling regions are valid. Inspect overlays, fixed headers, safe areas, long localized text and keyboard focus.

Severity: blocker prevents primary flow; major materially impairs use; minor cosmetic or localized. Do not invent findings. Mark screenshot inspection unavailable if the client cannot view images. Redact personal data from shared evidence.
