# Design checks
## Layout and hierarchy
Use a consistent spacing scale, meaningful headings, restrained emphasis and readable line lengths. Align related controls; distinguish primary and secondary actions. Use flexible grid/flex layouts and intrinsic sizing; investigate overflow before hiding it. Avoid fixed heights for variable text.
## Accessibility
For WCAG AA targets, check normal text contrast 4.5:1, large text 3:1, relevant non-text controls 3:1. Check 200% text resizing and reflow at 320 CSS px where applicable; genuinely two-dimensional content may need an exception. WCAG 2.2 minimum target size is 24 CSS px with defined exceptions; prefer larger targets for frequent touch actions. Test focus visibility, labels, accessible names, error associations and keyboard order. Do not disable zoom.
## Responsive and state matrix
Use project breakpoints plus a narrow stress case. Test long translated labels, missing images, empty and dense data, dark theme if supported, reduced motion and keyboard-only use. For forms, retain input after recoverable errors and make recovery clear.
## Sources
- https://web.dev/articles/accessible-responsive-design
- https://www.w3.org/WAI/WCAG22/Understanding/reflow
- https://www.w3.org/TR/WCAG22/
