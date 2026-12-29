# automately-lib-darwin

- The native part of [`automately`](https://github.com/itw-creative-works/automately) for macOS. One program holds it for Intel and Apple chips.
- To automate the mouse, keyboard or screen in an app, install `automately`. It brings this package and has the simpler calls.

## Install

```shell
npm install automately-lib-darwin
```

- The app that runs it needs the Accessibility and Screen Recording permissions of macOS.

## Use

```js
const libnut = require('automately-lib-darwin');

console.log(libnut.getScreenSize()); // { width: 1920, height: 1080 }
console.log(libnut.getMousePos()); // { x: 500, y: 500 }
```

- [index.d.ts](index.d.ts) holds the types of its calls.

## Build and test

```shell
npm install
npm test
```

- There is nothing to build: this repo does not hold the source of the program, `build/Release/libnut.node`, which ships in the npm package.
- The test loads the program and lists the open windows. It never moves the mouse and never types.
- It skips on another system, and in a clone without the program.
