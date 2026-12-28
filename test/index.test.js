/**
 * The package loads its program on macOS and answers one harmless call.
 * No case moves the mouse, types a key or reads the screen: each would act on the real desktop.
 */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { describe, test } = require('workkit-core/test');

const ROOT = path.join(__dirname, '..');
const noProgram = !fs.existsSync(path.join(ROOT, 'build', 'Release', 'libnut.node')) && 'build/Release is not in git, so a fresh clone has no program';
const wrongSystem = process.platform !== 'darwin' && 'the program runs on macOS alone';

describe('automately-lib-darwin', { skip: noProgram }, () => {
  test('getWindows() answers the open windows', { skip: wrongSystem }, () => {
    const windows = require(ROOT).getWindows();
    assert.ok(Array.isArray(windows));
    assert.ok(windows.every((handle) => typeof handle === 'number'));
  });
});
