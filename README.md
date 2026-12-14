# pi-clear-alias

Type `/clear` in Pi to start a fresh session, just like `/new`. The command waits for Pi to finish any active work. It doesn't delete saved sessions or replace `/new`.

## Install

```sh
pi install npm:pi-clear-alias
```

If Pi is already running, run `/reload`. If you already have a standalone `/clear` extension, disable it first so only one copy registers the command.

## Try a local checkout

From the package directory, start Pi with only this extension:

```sh
pi --no-extensions -e ./clear.ts
```

No build step is required.

## Uninstall

```sh
pi remove npm:pi-clear-alias
```
