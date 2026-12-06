# Contributing

## Report a bug

Search the [open issues](https://github.com/SikandarJODD/animations/issues) first. If the bug is new, open an issue with clear steps to reproduce it.

## Add a component

1. Read [CREATE_COMPONENT_GUIDE.md](./CREATE_COMPONENT_GUIDE.md).
2. Add the component to `src/lib/components/magic`, `spell`, or `fancy`.
3. Add its page and examples under the matching route:
   - Magic: `src/routes/magic/docs/components`
   - Spell: `src/routes/spell`
   - Fancy: `src/routes/fancy`
4. Add it to `registry.json`, `spell-registry.json`, or `fancy-components.json`.
5. Build that registry with `pnpm build:magic`, `pnpm build:spell`, or `pnpm build:fancy`.
6. Run `pnpm dev` and test the page and install command.
7. Open a pull request with a short description and screenshots.

Use TypeScript. Follow the existing file style. Include a description, props, install command, usage code, and one working example.

Contributions use the [MIT License](./LICENSE).
