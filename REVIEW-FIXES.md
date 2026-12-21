# V11 — Animation and Interaction Review

Implemented from the review feedback:

- Shopko case-study benchmark bars animate on scroll visibility rather than CSS page load.
- Shopko accordion diagram animates when the panel becomes active, not while hidden.
- Chapter entrance/exit reduced to 0.30s and lock reduced to 640ms; redundant chapter Reveal fades removed.
- Shopko Impact number animates from 180 down to 5, and the hero badge counts to 15+.
- Hero mesh lines made more visible and faster.
- Accordion content uses a stable container-query width to minimise reflow while flex panels resize.
- Case-study timeline, Premia phase and capability cards reveal on scroll.
- Case-study reading progress uses Framer Motion scroll transforms rather than React scroll-state updates.
- Chapter rail progress uses transform scaleY rather than height animation.
- Chapter touch navigation has a subtle follow-the-finger effect where the chapter is not internally scrollable.
- React hook ordering corrected in CaseStudy for unknown URLs.
- Reduced-motion styling retained.

Not yet verified in a real browser on desktop or mobile. Production build needs npm dependencies.
