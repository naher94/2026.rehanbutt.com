# 2026 Year in Review

## Check it out! Enjoy! [2026.rehanbutt.com](https://2026.rehanbutt.com)

## Running it locally

```bash
bundle install
bundle exec jekyll serve
```

## Layout

Layout uses a local copy of [Scaffold CSS](https://github.com/naher94/scaffoldcss) v1.0.0 in `css/scaffold.css`. Site-wide overrides live in `_sass/base.scss`, and `_sass/breakpoints.scss` mirrors Scaffold's `breakpoint()` mixin.

## Adding content

1. Replace the `TODO`s and placeholder images in `_includes/<section>.html`, and the sample entries in its collection folder.
2. Set `show: true` for the section in `_data/sections.yml`. The same file sets the order of the nav and the page.

Find what's left with `grep -rn -e TODO -e placeholder.svg _includes _songs _fave-things _skills _web-stats _sass/travel.scss`.
