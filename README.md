# lightweight-cli-starter

Minimal CLI scaffold using `commander`.

## Install deps & build

```bash
pnpm install
pnpm build
```

## Run

Show help:

```bash
node dist/index.js --help
```

Or link globally:

```bash
pnpm link --global
nest-quick --help
```

## Add the hello template

From your Nest project root:

```bash
npm install -g lightweight-cli-starter   # or use pnpm link --global from this repo
nest-quick add hello
```

This copies `templates/hello` into your project's `src/hello`.

Add your own commands inside `src/index.ts`.
