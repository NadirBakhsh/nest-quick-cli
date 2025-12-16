# lightweight-cli-starter

Minimal CLI scaffold using `commander`.

## Install deps & build

```bash
pnpm install
pnpm build
```

## Run

Show help (no commands yet):

```bash
node dist/index.js --help
```

Or link globally:

```bash
pnpm link --global
lightweight-cli --help
```

Add your own commands inside `src/index.ts`.
