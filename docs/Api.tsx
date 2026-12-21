import React from 'react';

import readme from '../README.md';

// Read the same tables as the repository reference at build time.
const sections = readme
  .split(/^### /m)
  .slice(1)
  .flatMap(block => {
    const [heading, ...lines] = block.split('\n');
    const rows = lines
      .filter(line => line.startsWith('|'))
      .slice(2)
      .map(line =>
        line
          .slice(1, -1)
          .split(/(?<!\\)\|/)
          .map(cell =>
            cell
              .trim()
              .replace(/\\([|*])/g, '$1')
              .replace(/`/g, '')
          )
      );
    return rows.length ? [{ name: heading.replace(/[`<>]/g, ''), rows }] : [];
  });

export default function Api() {
  const [query, setQuery] = React.useState('');
  const results = sections
    .map(({ name, rows }) => ({
      name,
      rows: rows.filter(row =>
        [name, ...row].join(' ').toLowerCase().includes(query.trim().toLowerCase())
      )
    }))
    .filter(s => s.rows.length);
  return (
    <div className="api">
      <input
        type="search"
        aria-label="Search API"
        placeholder="Search props, e.g. rowHeight"
        value={query}
        onChange={e => setQuery(e.target.value)}
      />
      <p aria-live="polite">
        {results.length
          ? results.reduce((n, s) => n + s.rows.length, 0) + ' matches'
          : 'No matches. Try a different prop or component.'}
      </p>
      {results.map(({ name, rows }) => (
        <section key={name}>
          <h2>{name}</h2>
          <div className="reference" tabIndex={0}>
            <table>
              <thead>
                <tr>
                  <th>Property</th>
                  <th>Type (default)</th>
                  <th>Description</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(([prop, type, desc]) => (
                  <tr key={prop}>
                    <th scope="row">
                      <code>{prop}</code>
                    </th>
                    <td>
                      <code>{type}</code>
                    </td>
                    <td>{desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
      <a href="https://github.com/rsuite/rsuite-table#type-safety">
        TypeScript and generic row types ↗
      </a>
    </div>
  );
}
