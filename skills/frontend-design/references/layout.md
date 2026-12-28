# layout

Start with content priority and primary action. Use intrinsic grid tracks (minmax(0, 1fr)) for equal columns, min-width:0 on shrinking flex children, and content-driven breakpoints. Use container queries for independently reusable panels. Choose spacing from existing tokens; group related elements with smaller gaps than unrelated groups. Avoid fixed heights for translated text. Test narrow, dense and empty states. Example: dashboard cards collapse to one column when their contents no longer fit, not at an arbitrary device name.
