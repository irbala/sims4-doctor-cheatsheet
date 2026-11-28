# Sims 4 Doctor Cheatsheet

An interactive symptom checker and cheat sheet for the **Doctor career** in *The Sims 4: Get to Work*. Keep it open beside the game, tap the symptoms your patient shows, and it tells you the diagnosis, the treatment and which look-alike illness to rule out first.

**Live site:** https://irbala.github.io/sims4-doctor-cheatsheet/ (once GitHub Pages is turned on for this repo)

| Desktop | Phone |
|---|---|
| ![Desktop view with a Starry Eyes diagnosis](docs/screenshots/desktop.png) | ![Phone view with an Itchy Plumbob diagnosis](docs/screenshots/phone.png) |

## Features

- **Symptom checker:** tap symptoms to get an exact diagnosis, or a ranked list of possible illnesses with what to look for next.
- **Phone result bar:** on small screens, a bar at the bottom shows the current result while you're tapping symptoms. Tap it to jump to the full result.
- **All eight illnesses:** cards with symptoms, treatment and tips, plus search and a treatment filter.
- **Look-alikes:** side-by-side comparisons of the pairs that are easiest to mix up.
- **Tests, symptom signs and career ladder:** click a level to mark where your Sim is. It's saved in your browser.
- **Sources and confidence notes:** what's confirmed, what's from the community and where guides disagree.

## Files

```
index.html          Page structure and content
styles.css          All styles (design tokens at the top)
app.js              Data (symptoms, illnesses, look-alikes, career) and rendering
docs/screenshots/   Images used in this README
```

All the game data lives at the top of `app.js` (`SYMPTOMS`, `ILLNESSES`, `LOOKALIKES`, `SIGNS`, `CAREER`). If a patch changes something, edit it there. The rest of the page reads from those lists.

## Run it locally

No build step and no dependencies. Open `index.html` in a browser.

## Accessibility

- Semantic HTML with real buttons for symptoms, filters and career levels (`aria-pressed` shows what's selected).
- The career ladder is grouped into stage headings with their own lists, so screen readers hear 10 levels.
- Decorative emojis are hidden from screen readers.
- Text meets WCAG AA contrast, and every control has a visible keyboard focus ring.
- Responsive from 320px phones to wide desktops. Animations stop when *Reduce motion* is on.
- Checked with axe-core: 0 violations.

## Design decisions

<!-- guess: reasons below are inferred from the code, edit them to match your own -->

- **Soft pastel palette:** baby blue, lavender and pink, with mint, peach and rose for the three treatments, so each treatment keeps the same color everywhere.
- **Strong text on soft fills:** every pastel badge uses a dark text color of the same hue, so it stays readable.
- **One page, three files:** everything sits on one page so it's quick to keep open beside the game, with structure, styles and logic kept apart.

## Sources

Career levels, tasks and rewards follow [EA Help: Doctor career](https://help.ea.com/en/articles/the-sims/the-sims-4/doctor-career/). Illness symptoms and treatments come from [GGRecon](https://www.ggrecon.com/guides/sims4-doctor-diagnosis-list/), [Carl's Sims 4 Guide](https://carls-sims-4-guide.com/careers/gettowork/doctor) and [Snooty Sims](https://snootysims.com/wiki/sims-4/your-complete-sims-4-illness-list/). Where they disagree, the page says so in *Where guides disagree*.

Fan-made reference, not affiliated with EA or Maxis.
