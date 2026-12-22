# Contributing

## Development

```sh
pnpm install
pnpm dev        # build into lib/ and rebuild on change
pnpm build      # one-off production build
pnpm typecheck
pnpm lint       # oxlint
pnpm format     # oxfmt; pnpm format:check only reports
```

To try the plugin in the app, link it into the dev packages folder with `ipm link --dev`
and start Inkdrop.

## Releasing

```sh
pnpm version <patch|minor|major> --message "prepare v%s release"  # bump, commit and tag
ipm publish                                                       # builds via prepublishOnly, then publishes
git push --follow-tags
```
