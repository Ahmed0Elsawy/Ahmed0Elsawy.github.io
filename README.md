# Ahmed Ayman Elsawy · AI Engineer

Unpublished design review. Static HTML with local fonts, images and progressive enhancement. No backend or package installation is required. Open index.html directly or run these commands in this directory with Python 3.9 or newer.

```sh
python3 scripts/check.py
python3 -m http.server 8000 --bind 127.0.0.1
```

Visit http://127.0.0.1:8000/. The email form creates a draft in the visitor’s own email client. All architectural views, project destinations and the direct email link remain accessible without scripts. Canonical and share links still target the original GitHub Pages address. The design is local and does not update either host.

## Case study evidence

- [PHARAOH-Guard snapshot](https://github.com/Ahmed0Elsawy/Pharaoh-gurad/tree/be121ee415877d562123ce434194197129204952). The scoring form is a Chrome capture of the actual console main element with the built-in Holiday peak preset. The local render used the repository’s static files and the site registry from data/dataset_summary.json, as returned by get_site_master. No live API or dispatch was used. The charts describe simulated readings. The Render blueprint disables RAG, while the full project provides separate RAG and agent modes.
- Use [test_predictions.csv](https://github.com/Ahmed0Elsawy/Pharaoh-gurad/blob/be121ee415877d562123ce434194197129204952/data/test_predictions.csv) and model_metrics.json together. The older evaluation_report.json and notebook output reference 17 false alarms. The saved predictions and precision in model_metrics.json agree on 15. Check the curve against the CSV with the command below.
- [SmartML snapshot](https://github.com/Ahmed0Elsawy/SmartML/tree/abd23e48bd799c1cd2f624c552d1da7512bfa15f). The two screenshots came from a local production build following upload of [Iris.csv](https://github.com/mwaskom/seaborn-data/blob/master/iris.csv) with species as the target. Results are from one small split. The built-in curated demo was not used.
- Local typefaces are Space Grotesk, Manrope and IBM Plex Mono. Their licenses are in assets/fonts. Keep the existing CV unchanged.

```sh
python3 scripts/check_evaluation.py /path/to/Pharaoh-gurad/data/test_predictions.csv
```

## Review checklist

Compare recall and precision, change the threshold using arrow keys, open all architecture views, enlarge both SmartML screenshots and close with Escape. Test the compact navigation, direct repository links and PDF. Confirm main and hosting targets before any separately authorized release.
