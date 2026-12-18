# Release checks

This is the flat source for [Rapid Trigger for GunZ](https://github.com/hypnatiq/rapid-trigger-for-gunz). The intended site address is [gunz-rt.netlify.app](https://gunz-rt.netlify.app/). These links identify the destinations. Check the actual release at each destination separately.

## Preview

Open index.html directly or run `python -m http.server 8080 --bind 127.0.0.1` inside the clean site folder. A standard local file server does not reproduce Netlify response headers or its error routing. Check the guide, all three tester entry points and the ten-start drill.

## Static site files

Copy exactly these files to an empty deployment directory. Keep index.html at the root. No build command is required.

- `404.html`
- `_headers`
- `favicon.png`
- `hero-watermark.png`
- `index.html`
- `netlify.toml`
- `practice.js`
- `rapid-trigger-cycle-tester.html`
- `robots.txt`
- `site.css`
- `site.js`
- `sitemap.xml`
- `social-preview.png`
- `translations.js`

## Before a release

Compare the complete destination tree with the release list. Remove retired paths from the new revision and review each deletion. Uploading only files with matching names leaves obsolete files in place. The repository also contains the rights, security, deployment, quality and project documents and an empty .nojekyll marker.

Check the script hashes in both header files whenever embedded scripts change. Generate the SHA-256 values from the exact inline script text with line endings normalized to LF. Keep the two response policies in sync.

After an authorized release, record the commit, deployment ID and previous approved recovery target. Confirm HTTPS, the production header values, both canonical URLs, sitemap, a real 404 for unknown paths, and the default, practice and comparison tester modes. Restore only a reviewed release that meets the same privacy checks.
