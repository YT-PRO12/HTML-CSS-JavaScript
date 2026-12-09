# Contributing to HTML, CSS & JavaScript Practice

This repository is a set of learning modules and standalone browser projects. Keep each example understandable in isolation and preserve the ordered curriculum.

## Change standards

- Use semantic HTML elements and label form controls explicitly.
- Ensure interactive flows work with a keyboard and expose visible focus.
- Test layouts at a narrow mobile width and a desktop width.
- Prefer progressive enhancement and clear browser-native behavior over unnecessary dependencies.
- Do not insert untrusted content as HTML; validate and render user input safely.
- Handle asynchronous loading, empty results, errors, and cancelled requests where applicable.
- Keep each exercise's own setup instructions and dependencies; there is no assumption that every folder shares one build process.

## Local review

For a static example, open it in a browser or serve the relevant project directory with a local HTTP server. For exercises with a package manifest, inspect that project's scripts and run its documented checks from the correct directory. Check the browser console and network panel for runtime errors.

## Learning quality

Explain the concept being demonstrated, not just the output. Avoid copying large tutorial solutions without attribution. Keep comments useful, avoid exposing API keys, and add a short explanation or test plan when behavior is not self-evident.

## Pull requests

Use a focused branch and commit, for example `feat(dom): add keyboard-safe filter interaction` or `fix(css): prevent narrow-screen overflow`. Use the PR template and include the browser, viewport, interaction path, and actual checks performed.