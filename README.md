# Unfolday website

Static English and Russian site for Unfolday by Vesper Union Crow. The homepage, privacy policy, and support page are at `index.html`, `privacy.html`, and `support.html`.

## Publish on GitHub Pages

1. Confirm the policy’s effective date. Replace the draft notice in `privacy.html` with the same date in English and Russian.
2. Commit and push the site files to `main` in Fork, including the `assets/` directory and `.nojekyll`.
3. In the repository on GitHub, open **Settings → Pages**. Select **Deploy from a branch**, then **main** and **/(root)**. Save.
4. After deployment, check the homepage, privacy and support links, and language switching. Open the privacy policy in a private browser window to confirm that it is publicly accessible.

- [Home](https://crok-03.github.io/unfolday-website/)
- [Privacy policy](https://crok-03.github.io/unfolday-website/privacy.html) · [Русская версия](https://crok-03.github.io/unfolday-website/privacy.html?lang=ru)
- [Support and data deletion](https://crok-03.github.io/unfolday-website/support.html#delete-data) · [Русская версия](https://crok-03.github.io/unfolday-website/support.html?lang=ru#delete-data)

The site uses relative paths and has no build or package installation step. The switcher uses the `lang` URL parameter. Both languages can be read when JavaScript is unavailable. The artwork and stylesheet are served from this repository.

[GitHub Pages setup](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
