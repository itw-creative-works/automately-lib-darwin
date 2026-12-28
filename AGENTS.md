# automately-lib-darwin

- The native part of `automately` for macOS, for Intel and Apple chips in one file. A public npm package.
- The family of five packages, what git does not hold, and the order of a release: [automately's AGENTS.md](https://github.com/itw-creative-works/automately/blob/main/AGENTS.md).

## How it works

- [index.js](index.js) loads `build/Release/libnut.node` through `bindings`, and adds `screen.capture` and `screen.highlight` to what it answers.
- The program is `libnut`'s, at 2.3.0 by its CHANGELOG, and in no commit: git ignores `build/Release`. The CHANGELOG from 2.3.0 down is `libnut`'s own.
- `cmake-js` and `node-addon-api` are for a build alone, so they stay under `devDependencies`.

## Tests

- `npm test` runs `workkit test`: [test/index.test.js](test/index.test.js) loads the program and lists the open windows. It skips off macOS, and in a clone with no program.
