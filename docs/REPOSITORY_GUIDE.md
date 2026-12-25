# Repository guide — requiem-jugable

## Purpose
Public web player for the interactive RÉQUIEM — EL ÚLTIMO VIAJE experience. This is a deployable player repository, separate from the private production repository and from other RÉQUIEM film projects.

## Source layout
- Root HTML, CSS and JavaScript files: player interface and runtime.
- `media/`: video assets referenced by the experience.
- `subtitles/`: language-specific WebVTT subtitle files.
- `story.json`, `story-data.js`, `decision-points.json` and `story-events.js`: narrative and decision data.
- `package.json`: local development and test scripts.

## Safety and release rules
Do not add private scripts, unreleased project materials, credentials or secrets to this public repository. Validate story data, player behavior, subtitle coverage and media references before publishing. Preserve the public deployment structure and avoid large unrelated refactors.

## Change control
Use feature branches and pull requests to `main`. Keep production-source decisions in the private production repository; synchronize only explicitly approved public runtime assets and data.
