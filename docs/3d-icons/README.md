# 3D service icons

Rendered offline with [Bob](https://github.com/bndrwe/bob) (single-binary 3D
modeling/lighting/rendering engine for AI agents; binary verified against the
release SHA256SUMS). Each `*.pipe` file is the Bob script for one service icon:
shared camera (0.85,-2.3,0.85, fov 32), transparent background, brand palette
(navy #0f2a4a, blue #2b6cb0, teal #38b2ac, gold #d9a441).

Regenerate: `bob eval -q --render <name>.png <name>.pipe`, resize to 256px,
convert to WebP, and refresh `components/services/serviceIconImages.ts`
(data URIs, ~81KB total for 15 icons).

## Why not Google Filament at runtime?
Filament is Google's C++ physically-based rendering engine. Shipping it as a
WebAssembly runtime to draw a dozen small static icons would add megabytes of
JS/WASM, GPU/context management and failure modes for no visual gain over
pre-rendered images. Pre-rendering (here, with Bob) gives the same 3D look at
~5KB per icon, zero runtime cost, and works everywhere. Filament would only
make sense if the icons needed real-time interaction/rotation in the browser.
