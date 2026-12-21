import React, { useEffect, useRef, useState } from 'react';
import CodeView from 'react-code-view';
import Github from '@rsuite/icons/legacy/Github';
import Sun from '@rsuite/icons/legacy/SunO';
import Moon from '@rsuite/icons/legacy/MoonO';
import Menu from '@rsuite/icons/Menu';
import Close from '@rsuite/icons/Close';
import Search from '@rsuite/icons/Search';
import Code from '@rsuite/icons/Code';
import Copy from '@rsuite/icons/Copy';
import TableIcon from '@rsuite/icons/Table';
import { examples, Example } from './catalog';
import Api from './Api';

import { devDependencies } from '../package.json';

const version = devDependencies['rsuite-table-docs'].split('@').pop();
const groups = Array.from(new Set(examples.map(e => e.group)));
const current = () => location.hash.slice(1) || 'overview';
const install = 'npm install rsuite-table';

// The editor supplies these imports to the live preview. Copied code uses real ES modules.
function beforeCompile(code: string) {
  return code
    .replace(/^import .*;\s*$/gm, '')
    .replace(/^export default (\w+);?$/m, 'ReactDOM.render(<$1 />);');
}

function Install() {
  const [label, setLabel] = useState('Copy');
  return (
    <div className="install">
      <code>{install}</code>
      <button
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(install);
            setLabel('Copied');
          } catch {
            setLabel('Copy failed');
          }
          setTimeout(() => setLabel('Copy'), 1800);
        }}
        aria-live="polite"
      >
        <Copy />
        {label}
      </button>
    </div>
  );
}

function Navigation({
  close,
  searchRef
}: {
  close: () => void;
  searchRef: React.RefObject<HTMLInputElement>;
}) {
  const [q, find] = useState('');
  const filtered = examples.filter(e =>
    [e.title, e.id, e.group, e.description].join(' ').toLowerCase().includes(q.trim().toLowerCase())
  );
  function reset() {
    find('');
    close();
  }
  return (
    <>
      <label className="finder">
        <Search />
        <input
          ref={searchRef}
          type="search"
          placeholder="Search docs"
          aria-label="Search docs"
          value={q}
          onChange={e => find(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter' && filtered.length) {
              location.hash = filtered[0].id;
              reset();
            }
          }}
        />
        {!q && <kbd>⌘ K</kbd>}
      </label>
      <nav aria-label="Documentation">
        {groups.map(group => {
          const links = filtered.filter(e => e.group === group);
          return (
            links.length > 0 && (
              <section key={group}>
                <h2>{group}</h2>
                {links.map(item => (
                  <a
                    key={item.id}
                    onClick={reset}
                    href={'#' + item.id}
                    aria-current={current() === item.id ? 'page' : undefined}
                  >
                    {item.title}
                  </a>
                ))}
              </section>
            )
          );
        })}
        {!filtered.length && <p>No matching pages.</p>}
      </nav>
    </>
  );
}

function Guide({
  page,
  dependencies,
  dark
}: {
  page: Example;
  dependencies: Record<string, unknown>;
  dark: boolean;
}) {
  const home = page.id === 'overview';
  const start = page.id === 'installation';
  const [reset, refresh] = useState(0);
  return (
    <>
      <header className="intro">
        <div>
          <div className="kicker">{home ? 'React Suite · Data grid' : page.group}</div>
          <h1>{home ? 'Table for React' : page.title}</h1>
          <p>
            {home
              ? 'Explore 28 examples, from editable cells to virtualized trees. Try filtering the orders below or sort by any column.'
              : page.description}
          </p>
        </div>
        {(home || start) && <Install />}
      </header>
      {home && (
        <div className="actions">
          <a href="#installation">Get started →</a>
          <a href="#api">API reference</a>
        </div>
      )}
      {start && (
        <section className="instructions">
          <h2>Render a table</h2>
          <p>
            Use this example in a React app with React DOM. Import the CSS once and give the parent
            a width. Each column pairs a heading with a cell that reads a field from your data.
          </p>
        </section>
      )}
      {page.id === 'api' ? (
        <Api />
      ) : (
        <>
          <CodeView
            key={reset}
            className="examples"
            dependencies={dependencies}
            sourceCode={page.content?.default}
            beforeCompile={beforeCompile}
            theme={dark ? 'dark' : 'light'}
            renderToolbar={(_, props) => (
              <>
                <button {...props} aria-label="Edit code">
                  <Code />
                  {props['aria-checked'] ? 'Hide code' : 'Edit code'}
                </button>
                <button onClick={() => refresh(n => n + 1)}>Reset example</button>
              </>
            )}
          />
          {home ? (
            <div className="paths">
              {['virtualized', 'editable', 'tree'].map(id => {
                const item = examples.find(e => e.id === id)!;
                return (
                  <a key={id} href={'#' + id}>
                    <strong>
                      {item.title} <span>→</span>
                    </strong>
                    {item.description}
                  </a>
                );
              })}
            </div>
          ) : (
            <aside className="tip">
              {start
                ? 'Examples that use additional controls include imports from rsuite 5, @rsuite/icons, Lodash or React DnD. Install the packages listed in the example you choose.'
                : 'Open Edit code to change the live preview. The example includes its data and imports. Install any additional packages used by the example in your app.'}
            </aside>
          )}
        </>
      )}
      <footer>
        <a href="https://github.com/rsuite/rsuite-table">GitHub ↗</a>
        {examples.slice(examples.indexOf(page) + 1, examples.indexOf(page) + 2).map(next => (
          <a key={next.id} href={'#' + next.id}>
            {next.title} →
          </a>
        ))}
      </footer>
    </>
  );
}

export default function App({ dependencies }: { dependencies: Record<string, unknown> }) {
  const [id, set] = useState(current);
  const [dark, theme] = useState(() => {
    try {
      return (
        (localStorage.getItem('theme') ||
          (matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light')) === 'dark'
      );
    } catch {
      return false;
    }
  });
  const drawer = useRef<HTMLDialogElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const main = useRef<HTMLElement>(null);
  const page = examples.find(e => e.id === id);
  const close = () => {
    if (drawer.current?.matches(':modal')) drawer.current.close();
  };
  useEffect(() => {
    const media = matchMedia('(max-width:800px)');
    const sync = () => {
      close();
      if (drawer.current) drawer.current.open = !media.matches;
    };
    const navigate = () => {
      set(current());
      close();
      window.scrollTo(0, 0);
      main.current?.focus({ preventScroll: true });
    };
    function keyboard(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (!drawer.current?.open) drawer.current?.showModal();
        search.current?.focus();
      }
    }
    sync();
    media.addEventListener('change', sync);
    window.addEventListener('hashchange', navigate);
    window.addEventListener('keydown', keyboard);
    return () => {
      media.removeEventListener('change', sync);
      window.removeEventListener('hashchange', navigate);
      window.removeEventListener('keydown', keyboard);
    };
  }, []);
  useEffect(() => {
    document.body.classList.toggle('rs-theme-dark', dark);
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light');
    } catch {
      /* Session only */
    }
  }, [dark]);
  useEffect(() => {
    document.title = (page?.title || 'Page not found') + ' · React Suite Table';
    document.querySelector('nav a[aria-current]')?.scrollIntoView({ block: 'nearest' });
  }, [page]);
  return (
    <>
      <button className="skip" onClick={() => main.current?.focus()}>
        Skip to content
      </button>
      <div className="topbar">
        <button
          className="mobile"
          aria-label="Open navigation"
          onClick={() => drawer.current?.showModal()}
        >
          <Menu />
        </button>
        <a className="brand" href="#overview">
          <TableIcon />
          Table<small>v{version}</small>
        </a>
        <a className="suite" href="https://rsuitejs.com/">
          React Suite ↗
        </a>
        <a aria-label="GitHub" href="https://github.com/rsuite/rsuite-table">
          <Github />
        </a>
        <button aria-label="Toggle theme" onClick={() => theme(!dark)}>
          {dark ? <Sun /> : <Moon />}
        </button>
      </div>
      <dialog
        ref={drawer}
        aria-label="Navigation"
        className="drawer"
        onClick={e => {
          if (e.clientX > e.currentTarget.getBoundingClientRect().right) close();
        }}
      >
        <button className="mobile" aria-label="Close navigation" onClick={close}>
          <Close />
        </button>
        <Navigation close={close} searchRef={search} />
      </dialog>
      <main tabIndex={-1} ref={main}>
        {page ? (
          <Guide key={id} page={page} dependencies={dependencies} dark={dark} />
        ) : (
          <>
            <h1>Page not found</h1>
            <a href="#overview">Browse examples →</a>
          </>
        )}
      </main>
    </>
  );
}
