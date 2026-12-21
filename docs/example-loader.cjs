/* eslint-disable @typescript-eslint/no-require-imports */
// Provide the same standalone JSX to the live editor and clipboard.
const fs = require('node:fs');
const path = require('node:path');

module.exports = function exampleLoader(markdown) {
  const read = name => {
    const file = path.join(__dirname, 'data', name);
    this.addDependency(file);
    return fs.readFileSync(file, 'utf8').trim();
  };
  return markdown.replace(
    /(<!--start-code-->\s*```js\n)([\s\S]*?)(\n```\s*<!--end-code-->)/g,
    (_, start, code, end) => {
      const fixtures = [];
      if (/\b(mockUsers|createUser)\(/.test(code))
        fixtures.push(read('people.js').replace('export function', 'function'));
      for (const kind of ['ColSpan', 'RowSpan']) {
        const name = 'fakeDataFor' + kind;
        if (code.includes(name)) {
          fixtures.push(
            read('usersFor' + kind + '.ts').replace('export default', 'const ' + name + ' =')
          );
        }
      }
      const source = code.replace(/^(?!(?:import |\s*$))/m, () =>
        fixtures.length ? '\n' + fixtures.join('\n\n') + '\n\n' : ''
      );
      return start + source + end;
    }
  );
};
