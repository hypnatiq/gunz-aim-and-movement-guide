# Release checks

This is the flat source for [GunZ Aim and Movement Guide](https://github.com/hypnatiq/gunz-aim-and-movement-guide). The intended site address is [gunz-guide.netlify.app](https://gunz-guide.netlify.app/). These links identify the destinations. Check the actual release at each destination separately.

## Preview

Open index.html directly or run `python -m http.server 8080 --bind 127.0.0.1` inside the clean site folder. A standard local file server does not reproduce Netlify response headers or its error routing. Check the standing aim steps, sensitivity links, first two shots after walking and all four Cycle Tester entry points. Follow the Hall Effect lessons from the first press with Rapid Trigger off through the double tap with Rapid Trigger on, slash shot, moving aim and two shots from a walk. Check the switch comparison, starting calculation and personal setup separately. Both profiles use 0.60 mm actuation. Clan War opens with the current 0.30 mm RT A and 0.20 mm RT D. Step 3 should release at 3.10 mm. Training Room keeps 1.30 mm RT A and 0.25 mm RT D, releasing at 3.05 mm. The earlier Clan War result used 0.25 mm RT D. Check that the three choices appear in order. Training Room comes first, then Clan War and Try your profile. Follow both answers on Pages 3 to 5. Check the blank form on Page 3 and the Training Room link on Page 7. Try the Page 7 example by entering the values yourself. Preview a lesson and close it without moving. Visit the full section, follow a second link and return twice. On each Troubleshooting row, check both the lesson and the glossary. Verify the original position and keyboard focus on return. Check the definitions, language choices and both themes.

## Static site files

Copy exactly these files to an empty deployment directory. Keep index.html at the root. No build command is required.

- `404.html`
- `_headers`
- `favicon.png`
- `hero-watermark.png`
- `index.html`
- `netlify.toml`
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

After an authorized release, record the commit, deployment ID and previous approved recovery target. Confirm HTTPS, the production header values, both canonical URLs, sitemap, a real 404 for unknown paths, and the default, Training Room, custom and comparison tester links. Restore only a reviewed release that meets the same privacy checks.
