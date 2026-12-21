/* eslint-disable @typescript-eslint/no-require-imports */
const { readdirSync, readFileSync } = require('node:fs');
const path = require('node:path');
const { Linter } = require('eslint');
const globals = require('globals');
const load = require('./example-loader.cjs');

const directory = path.join(__dirname, 'examples');
const linter = new Linter();
let total = 0;
for (const file of readdirSync(directory).filter(file => file.endsWith('.md'))) {
  const text = readFileSync(path.join(directory, file), 'utf8');
  const source = load.call({ addDependency() {} }, text);
  const snippets = Array.from(source.matchAll(/<!--start-code-->\s*```js\n([\s\S]*?)\n```/g));
  if (!snippets.length || snippets.length !== text.split('<!--start-code-->').length - 1) {
    throw new Error('Missing JSX example in ' + file);
  }
  for (const [, code] of snippets) {
    total++;
    if (!/^export default \w+;$/m.test(code)) throw new Error('Missing default export in ' + file);
    const messages = linter.verify(code, {
      languageOptions: {
        parserOptions: { ecmaFeatures: { jsx: true } },
        globals: globals.browser
      },
      rules: { 'no-undef': 'error' }
    });
    for (const message of messages) {
      console.error(file, message.line, message.message);
      process.exitCode = 1;
    }
  }
}
console.log('Checked', total, 'standalone JSX examples.');
