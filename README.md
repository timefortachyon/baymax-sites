# LayerAid

A static, mobile-friendly FDM 3D printing troubleshooting site.

## Features
- A five-question, one-at-a-time diagnostic wizard.
- Nine symptom-specific question branches.
- A tailored starting plan ranked from printer, filament, symptom details, and recent changes.
- Nine AI-generated illustrative defect pictures, used as visual references. The sprite is stored as three small `.b64` text assets and assembled locally by the browser.
- Searchable guide pages with original checklists and external references.
- Optional local photo preview. In this version, images are not uploaded or AI-analyzed.
- No framework, build step, database, paid API, or account system.

## Publish with GitHub Pages
1. Open the repository on GitHub.
2. Go to **Settings → Pages**.
3. Choose **Deploy from a branch**.
4. Select branch **main** and folder **/(root)**, then save.
5. The expected project URL is https://timefortachyon.github.io/baymax-sites/

## Diagnostic limitations
The result is a structured starting hypothesis, not a guaranteed diagnosis. It does not control the printer or change slicer settings. It deliberately avoids generic repair instructions for hotends, belts, electrical parts, or mechanical service; use the exact model's manufacturer instructions.

## Photo analysis
The current photo feature is a local preview only. Real AI photo analysis would require a separate server-side endpoint so an API key is never exposed in browser code. Do not put a Gemini or other model API key in this public repository or in frontend JavaScript. Any future analysis feature should have upload-size limits, consent, a privacy notice, and abuse/rate controls.

## Source references
- Virginia Tech AAD IT — https://it.aad.vt.edu/howto/3d-printing/
- Prusa Knowledge Base — https://help.prusa3d.com/
- MatterHackers — https://www.matterhackers.com/articles/3d-printer-troubleshooting-guide
- Google Gemini image understanding — https://ai.google.dev/gemini-api/docs/generate-content/image-understanding
