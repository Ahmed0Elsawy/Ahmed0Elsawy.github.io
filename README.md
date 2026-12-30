# Ahmed Ayman Elsawy · AI Engineer

[Portfolio](https://ahmed0elsawy.github.io/) · [GitHub](https://github.com/Ahmed0Elsawy)

Static portfolio featuring five engineering projects. All artwork is local. No framework, analytics, API credentials or build step.

## Preview and check

From the repository root with Python 3.9+ run:

```sh
python3 scripts/check.py
python3 -m http.server 8000 --bind 127.0.0.1
```

Visit http://127.0.0.1:8000/ and check small and large screens. Test menu dismissal with Escape, keyboard focus, project disclosures, external destinations, the CV download and email draft. Disable JavaScript to check navigation and direct email access. The script checks local references and metadata offline. It does not contact external sites.

## Editing

- `index.html` holds semantic content, project links and Person metadata. Attribute results to project evaluations and check changes against the linked sources.
- `assets/site.css` controls typography, layout and reduced motion. `assets/site.js` enhances compact navigation and builds a local mailto draft. No message is stored or delivered by this site.
- `assets/mark.svg`, `assets/field.svg` and `assets/share.png` provide the geometric identity and 1200 × 630 social preview.
- Keep the PDF at `documents/ahmed-ayman-elsawy-cv.pdf`. Review contact details before publishing.
- Update canonical, social, schema, sitemap and robots URLs together if the host changes.

GitHub Pages publishes the root of `main`. Review changes on a development branch before merging. A merge to main can publish immediately.

The header artwork plots a synthetic surface. Its three peaks are illustrative and do not represent project measurements. PHARAOH-Guard scores come from the linked model report. Check the test split and Critical-class support when updating them. The profile banner and sharing image are independent local PNGs.

For release checks, test at 320, 375, 390, 430, 768, 1024, 1440 and 1920 CSS pixels. Check that focus moves from the compact menu to the selected section, that Escape returns it to the menu trigger, and that both engineering notes expand with the keyboard.
