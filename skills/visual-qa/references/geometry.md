# geometry

Measure document scrollWidth versus clientWidth as a signal, then inspect offending elements with bounding rectangles and computed overflow. Exclude intended scroll containers and offscreen transitions. Test long labels, zoom, safe areas, sticky headers, modal clipping and focus visibility. Bounding-box intersections alone do not prove a defect: layering may be intentional. Capture actual image and reproduction steps. Use project viewport matrix plus a narrow stress case.
