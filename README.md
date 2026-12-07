# ekzegram landing page

Static, dependency-free landing page for
[ekzegram](https://github.com/nyakze/ekzegram), served at
<https://gram.ekze.org>.

The page is English-only, has no build step and makes no external requests at
runtime. Everything is plain HTML, CSS and JavaScript.

## Files

```
index.html             landing page
404.html               not-found page
assets/styles.css      all styles
assets/app.js          platform detection and reveal animations
assets/fonts/          self-hosted Inter variable font (latin subset)
assets/img/            icons, app screenshot, Open Graph image
robots.txt
sitemap.xml
site.webmanifest
deploy.sh              rsync deploy script
deploy.env.example     template for local deploy configuration
```

## Preview locally

From the repository root:

```bash
python3 -m http.server 8080
```

Then open <http://localhost:8080/>.

## Deploy

Deployment configuration is local and is not part of this repository.

```bash
cp deploy.env.example deploy.env
chmod 600 deploy.env
# fill in DEPLOY_HOST, DEPLOY_KEY and DEPLOY_PATH
./deploy.sh
```

`deploy.env` is ignored by git. The script uploads the public files with
`rsync` over SSH and leaves them owned by `root` with `755` directories and
`644` files. The remote account must be allowed to run the install and
`rsync` commands used by the script.

The site is served by a reverse proxy on a private VPS. Server configuration
is not stored in this repository.

## Updating the version

The "Latest release" pill uses the `data-release-version` fallback in
`index.html` for local previews. The gram.ekze.org production deployment
replaces it with the latest normal GitHub release, so the version does not
need a commit for every release. The generic `deploy.sh` uploads files as-is
and does not perform this replacement. Download links point at `/download/...`
redirects that resolve to the `releases/latest/download/...` assets on GitHub
and never need updating.

## License

GPLv3 with the OpenSSL exception, the same terms as the ekzegram project. See
[LICENSE](LICENSE).

ekzegram is an unofficial fork of Telegram Desktop and is not affiliated with
Telegram Messenger LLP.
