# Bithost website

Static Jekyll site, compatible with GitHub Pages.

```sh
bundle install
bundle exec jekyll serve --host 127.0.0.1 --port 4173
```

Open http://127.0.0.1:4173. For a production build, run `bundle exec jekyll build`; generated files are in `_site/`.

## Design review

- [Review, dashboard evidence, and design decisions](docs/design-review.md)
- [Validation and remaining findings](docs/design-validation.md)

This redesign lives on `design/crypto-cloud-redesign`. The homepage uses `assets/home.css`; `assets/brand.css` styles shared navigation, footer, and existing content pages. The small scripts in `assets/site.js` and `assets/home.js` handle navigation, consent, and the provider preview. Taste runtime files under `assets/taste/` are vendored unchanged; keep site-specific changes outside that directory.

Provider prices and specifications come from `_data/pricing.yml` and `_data/prices.json`, maintained by `bin/sync`. Homepage provider descriptions are in `_data/design_providers.yml`. Visible FAQ answers and their JSON-LD share `_data/home_faq.yml`.

The create-server and top-up visuals illustrate the dashboard flow. They do not connect to customer accounts or create infrastructure. Signup and account links lead to the existing dashboard.
