# 2026 Year in Review

## Check it out! Enjoy! [2026.rehanbutt.com](https://2026.rehanbutt.com)

## Running it locally

```bash
bundle install
bundle exec jekyll serve
```

## Layout

Layout uses a local copy of [Scaffold CSS](https://github.com/naher94/scaffoldcss) v1.0.0 in `css/scaffold.css`. Site-wide overrides live in `_sass/base.scss`, and `_sass/breakpoints.scss` mirrors Scaffold's `breakpoint()` mixin.

## Header title

The water effect is set at the top of `js/water-title.js`. For a new year, change the words in `_includes/header.html`.

## Intro paragraph

The words are in `_includes/intro-rebus.html`, where each link wears its section's lettering with a sticker stuck to it. The look is in `_sass/rebus.scss` and the timing at the top of `js/intro.js`. The plainer first version is in `_includes/intro-pills.html`. To go back to it, change `intro` to `"pills"` in `_includes/header.html`.

## Website section

The video tiles are in `_data/web_tiles.yml`, and their videos go in `img/website/`. The stats are in `_web-stats`, where `shape` is `square`, `wide` or `tall`. In the paragraph, `rebus.html` puts a picture from `img/website/icons/` in front of a word.

## Travel section

The cities, stories and numbers are in `_data/travel.yml`, and the photos go in `img/travel/`. On desktop a city opens when you point at it, and they take turns on their own, timed at the top of `js/travel.js`. On phones they take turns too, and a tap opens a city for one turn before it carries on from there. The speed, blur and other settings are at the top of `_sass/travel.scss`. The debug panel has a Style switch with the eight looks from Sketch, and starts on Comic. Comic has two versions of the stats, Normal and Out of the box. They're only in `_includes/debug/travel-styles.css`, `travel-styles.js` and `travel-comic.js`, so they never reach the live site.

## Speaking section

The words are in `_includes/speaking.html`, the photos in `img/speaking/` and the spot shapes in `_includes/speaking-spots.html`. Positions in `_sass/speaking.scss` use the numbers from the Sketch design (390 wide on phones, 1440 on desktop) and scale with the screen. The little spots pop when clicked, with a sound made in `js/speaking.js`. There are seven to choose from at the top of that file.

## Music section

Each song is a file in `_songs`, in order, with its cover in `img/music/`. `color` is picked by hand from the cover, and `text-color` needs to be readable on it. The total minutes are in `_includes/music.html`. In `_sass/music.scss`, all five sticks show from 1024px up and grow on hover; below that they swipe.

## Film credit section

The layers shift with the mouse, or with the tilt of a phone. How far each one moves is the `depth()` number beside it in `_sass/film-credit.scss`, and the overall speed and strength are at the top of `.credit-card`. Phones only share their tilt over https, and iPhones ask first, which is what the "Turn on tilt" button is for.

## Scaffold CSS section

The text is in `_includes/scaffold-css.html` and the colors are at the top of `_sass/scaffold-css.scss`. "Show grid" is a checkbox, so it needs no JavaScript. Each block's `data-tag` is the label it gets, so change it along with the block's classes.

## Tools carousel

The slides are in `_data/tools.yml`. There are two animations, slide and wipe, set by `data-animation` in `_includes/tools.html`. The timing is at the top of `_sass/tools.scss`.

## Movies

The picks, stats and film count are in `_data/movies.yml`. Ripping, cutting and popcorn are in `js/movies.js`, with the settings at the top, and everything else is in `_sass/movies.scss`. The other colors, tickets, banners and popcorn folds we tried are only in debug mode.

The scissors cursors in `img/movies/cursors/` are drawn after [Font Awesome Free](https://fontawesome.com/license/free)'s icon (CC BY 4.0), so keep the credit inside those files.

## Debug mode

On your local site, add `?debug` to the address for a panel of live controls, with a segment each for the water title, the intro paragraph, the Tools carousel, the film credit parallax, the Travel section, the Speaking spot sounds, the Movies section and the footer sounds. The menu in its header moves it to the bottom left or right. "Show layers" in the footer sounds opens a timeline of what each one is made of. "Copy settings" gives you the values to paste into the code. To add a segment, write a file in `_includes/debug/` like the existing ones and include it at the end of `_includes/foot.html`.

### Keeping it off the live site

- **Left out of live builds.** GitHub Pages builds in `production` mode, and the panel is only added in `development` mode, which the local server uses. Adding `?debug` to the live address does nothing.
- **No leftover files.** The debug code is in `_includes/debug/`, which Jekyll never copies to the site.
- **One exception.** A build made on your own machine includes the panel by default. If you ever upload one yourself, make it with:

  ```bash
  JEKYLL_ENV=production bundle exec jekyll build
  ```

To remove debug mode for good, delete `_includes/debug/` and the block at the end of `_includes/foot.html`.

## Adding content

1. Replace the `TODO`s and placeholder images in `_includes/<section>.html`, and the sample entries in its collection folder.
2. Set `show: true` for the section in `_data/sections.yml`. The same file sets the order of the page.
3. Link to the section from the header paragraph in `_includes/header.html`, using `section-link.html`. Shapes for those links go in `img/header/shapes/`.

Find what's left with `grep -rn -e TODO -e placeholder _data _includes _songs _fave-things _skills _web-stats`.
