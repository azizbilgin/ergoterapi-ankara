# Homepage slider + videos

**Status:** approved  
**Decision:** muted autoplay when slide is visible; advance on `ended` (no timed advance on video slides).

## Behavior

- Homepage `PhotoSlider` shows `HOMEPAGE_SLIDER_PHOTOS` then `GALLERY_VIDEOS`.
- Photos: existing ~4.5s auto-advance.
- Videos: `muted` `playsinline`, poster; play on show, pause+reset on hide; timer paused; next on `ended`.
- `prefers-reduced-motion`: no video autoplay; poster only; manual nav works.
- `/videolar` page unchanged.
