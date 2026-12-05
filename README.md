# Website for publysher.nl

A [Jekyll](https://jekyllrb.com/) site, deployed to GitHub Pages by
[`.github/workflows/jekyll.yml`](.github/workflows/jekyll.yml) on every push to
`master`.

## Development

```shell
docker compose up --wait
```

The site is then served on <http://localhost:4000> with live reload.

## Content

| Where         | What                                                                |
|---------------|---------------------------------------------------------------------|
| `_posts/`     | writings; the category comes from `_data/project.yml`                |
| `_projects/`  | project pages; `jaar` drives the ordering, `category` the colour     |
| `_data/project.yml` | the project categories and their colours                      |
| `_sass/`      | styles; colours are derived in `_sass/basics/_color.scss`            |

## Notes

Colours are shifted with the `shift()` helper in `_sass/basics/_functions.scss`
rather than Sass's global `lighten()` / `desaturate()` / `adjust-hue()`, which
are deprecated and will be removed in Dart Sass 3.
