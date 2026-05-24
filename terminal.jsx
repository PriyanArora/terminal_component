/* Terminal — Aceternity-style mac terminal with bash syntax highlighting
   exports: <Terminal lines={[...]} onSubmit={...} promptUser cwd accepting />
   Each line is { kind, text } — see renderLine() for kinds.            */

const { useEffect, useRef, useState } = React;

/* ─── bash syntax highlighting ────────────────────────────────────────── */
const BASH_TOKENS = {
  commands: new Set([
    "npx", "npm", "yarn", "pnpm",
    "ls", "cd", "cat", "vim", "vi", "pwd", "echo", "clear", "help",
    "whoami", "sl", "exit", "tree", "man", "git"
  ]),
  // builtin sub-words (commands appearing AFTER a runner like `npm install`)
  subcommands: new Set([
    "install", "init", "add", "run", "build", "start", "dev", "test"
  ])
};

function bashHighlight(line) {
  // returns an array of {t,c} (text, class) tokens
  const out = [];
  // tokenize: spaces and quoted strings and words
  const re = /(\s+)|("(?:[^"\\]|\\.)*")|('(?:[^'\\]|\\.)*')|(--?[A-Za-z0-9][-\w]*)|(\S+)/g;
  let m, idx = 0, firstWord = true, prevWasRunner = false;
  while ((m = re.exec(line)) !== null) {
    const [, ws, dq, sq, flag, word] = m;
    if (ws) { out.push({ t: ws }); continue; }
    if (dq) { out.push({ t: dq, c: "tk-str" }); firstWord = false; prevWasRunner = false; continue; }
    if (sq) { out.push({ t: sq, c: "tk-str" }); firstWord = false; prevWasRunner = false; continue; }
    if (flag) { out.push({ t: flag, c: "tk-flag" }); firstWord = false; prevWasRunner = false; continue; }
    if (word) {
      // path?
      if (word.includes("/") || word.startsWith("./") || word.startsWith("~")) {
        out.push({ t: word, c: "tk-path" });
      } else if (firstWord && BASH_TOKENS.commands.has(word)) {
        out.push({ t: word, c: "tk-cmd" });
        if (word === "npx" || word === "npm" || word === "yarn" || word === "pnpm" || word === "git") {
          prevWasRunner = true;
        }
      } else if (prevWasRunner && BASH_TOKENS.subcommands.has(word)) {
        out.push({ t: word, c: "tk-sub" });
        prevWasRunner = false;
      } else if (prevWasRunner && /^[a-z][\w-]*@(latest|next|[\d.]+)$/i.test(word)) {
        out.push({ t: word, c: "tk-pkg" });
      } else if (/^\d+(\.\d+)?[a-z]*$/i.test(word)) {
        out.push({ t: word, c: "tk-num" });
      } else {
        out.push({ t: word });
        prevWasRunner = false;
      }
      firstWord = false;
    }
  }
  return out;
}

function HighlightedLine({ text }) {
  const tokens = bashHighlight(text);
  return (
    <span>
      {tokens.map((tk, i) =>
        tk.c ? <span key={i} className={tk.c}>{tk.t}</span> : <span key={i}>{tk.t}</span>
      )}
    </span>
  );
}

/* ─── individual line renderers ───────────────────────────────────────── */
function PromptPrefix({ user = "priyan", host = "portfolio", cwdLabel = "~" }) {
  return (
    <span className="prompt">
      <span className="prompt-user">{user}@{host}</span>
      <span className="prompt-colon">:</span>
      <span className="prompt-path">{cwdLabel}</span>
      <span className="prompt-dollar">$</span>{" "}
    </span>
  );
}

function renderLine(line, key) {
  switch (line.kind) {
    case "cmd":
      return (
        <div className="t-line" key={key}>
          <PromptPrefix cwdLabel={line.cwdLabel} />
          <HighlightedLine text={line.text} />
        </div>
      );
    case "out":
      return <div className="t-line t-out" key={key}>{line.text}</div>;
    case "ok":
      return (
        <div className="t-line t-out" key={key}>
          <span className="t-check">✓</span> {line.text}
        </div>
      );
    case "warn":
      return (
        <div className="t-line t-out" key={key}>
          <span className="t-warn">!</span> {line.text}
        </div>
      );
    case "err":
      return <div className="t-line t-err" key={key}>{line.text}</div>;
    case "muted":
      return <div className="t-line t-muted" key={key}>{line.text}</div>;
    case "raw":
      return <pre className="t-pre" key={key}>{line.text}</pre>;
    case "logo":
      return <LogoBlock key={key} palette={line.palette} />;
    case "blank":
      return <div className="t-line" key={key}>&nbsp;</div>;
    default:
      return <div className="t-line" key={key}>{line.text}</div>;
  }
}

/* ─── ASCII fire-gradient logo ─────────────────────────────────────────── */
function LogoBlock({ palette = "fire" }) {
  const colors = window.PALETTES[palette] || window.PALETTES.fire;
  const stops = colors.map((c, i) => `${c} ${(i / (colors.length - 1)) * 100}%`).join(", ");
  const grad = `linear-gradient(180deg, ${stops})`;
  return (
    <pre
      className="t-logo"
      style={{
        backgroundImage: grad,
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        color: "transparent",
        WebkitTextFillColor: "transparent"
      }}
    >
      {window.LOGO_LINES.join("\n")}
    </pre>
  );
}

/* ─── the terminal shell itself ────────────────────────────────────────── */
function Terminal({
  title = "priyan@portfolio — bash",
  lines,
  inputValue,
  onChange,
  onSubmit,
  prompt = { user: "priyan", host: "portfolio" },
  cwdLabel = "~",
  accepting = true,
  vimMode = null,            // { filename, content } | null
  slMode = null,             // { pos, phase } | null
  onVimQuit
}) {
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  // autoscroll on new lines
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines, vimMode, slMode]);

  // focus input whenever the user clicks the terminal
  function focusInput() {
    if (inputRef.current && !vimMode && !slMode) inputRef.current.focus();
  }
  useEffect(() => { focusInput(); }, [accepting, vimMode, slMode]);

  return (
    <div className="terminal" onClick={focusInput}>
      <div className="t-titlebar">
        <span className="t-lights">
          <span className="t-light t-red" />
          <span className="t-light t-yellow" />
          <span className="t-light t-green" />
        </span>
        <span className="t-title">{vimMode ? `VIM — ${vimMode.filename}` : slMode ? "sl — steam locomotive" : title}</span>
        <span className="t-lights t-lights-spacer" />
      </div>

      <div className="t-body" ref={scrollRef}>
        {vimMode ? (
          <VimViewer
            filename={vimMode.filename}
            content={vimMode.content}
            onQuit={onVimQuit}
          />
        ) : slMode ? (
          <SlStage pos={slMode.pos} phase={slMode.phase} />
        ) : (
          <React.Fragment>
            {lines.map((ln, i) => renderLine(ln, i))}
            {accepting && (
              <div className="t-line t-inputline">
                <PromptPrefix cwdLabel={cwdLabel} user={prompt.user} host={prompt.host} />
                <span className="t-inputwrap">
                  <input
                    ref={inputRef}
                    className="t-input"
                    value={inputValue}
                    onChange={(e) => onChange(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") { e.preventDefault(); onSubmit(); }
                    }}
                    autoFocus
                    spellCheck={false}
                    autoComplete="off"
                    autoCorrect="off"
                    autoCapitalize="off"
                  />
                  <span className="t-cursor" />
                </span>
              </div>
            )}
          </React.Fragment>
        )}
      </div>
    </div>
  );
}

/* ─── vim viewer ───────────────────────────────────────────────────────── */
function VimViewer({ filename, content, onQuit }) {
  const [cmd, setCmd] = useState("");
  const [insertMode, setInsertMode] = useState(false);
  const [status, setStatus] = useState("");
  const inputRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    inputRef.current && inputRef.current.focus();
  }, []);

  const lines = content.split("\n");

  function handleKey(e) {
    if (insertMode) {
      if (e.key === "Escape") { e.preventDefault(); setInsertMode(false); setStatus(""); }
      return;
    }
    if (e.key === ":") {
      e.preventDefault();
      setCmd(":");
      return;
    }
    if (e.key === "i") {
      e.preventDefault();
      setInsertMode(true);
      setStatus("-- INSERT --");
      return;
    }
    if (cmd.startsWith(":")) {
      if (e.key === "Enter") {
        e.preventDefault();
        const c = cmd.slice(1).trim();
        if (c === "q" || c === "q!" || c === "wq" || c === "x") {
          onQuit();
        } else {
          setStatus(`E492: Not an editor command: ${c}`);
          setCmd("");
        }
        return;
      }
      if (e.key === "Backspace") {
        e.preventDefault();
        setCmd(cmd.length === 1 ? "" : cmd.slice(0, -1));
        return;
      }
      if (e.key === "Escape") {
        e.preventDefault();
        setCmd("");
        return;
      }
      if (e.key.length === 1) {
        e.preventDefault();
        setCmd(cmd + e.key);
        return;
      }
    }
  }

  return (
    <div
      className="vim"
      ref={containerRef}
      tabIndex={0}
      onKeyDown={handleKey}
      onClick={() => inputRef.current && inputRef.current.focus()}
    >
      <input
        ref={inputRef}
        className="vim-hidden-input"
        autoFocus
        onBlur={(e) => setTimeout(() => e.target.focus(), 0)}
      />
      <div className="vim-buffer">
        {lines.map((ln, i) => (
          <div className="vim-line" key={i}>
            <span className="vim-gutter">{String(i + 1).padStart(3, " ")}</span>
            <span className="vim-text">{ln || "\u00A0"}</span>
          </div>
        ))}
        {/* fill remaining rows with ~ like real vim */}
        {Array.from({ length: Math.max(0, 22 - lines.length) }).map((_, i) => (
          <div className="vim-line vim-empty" key={`tilde-${i}`}>
            <span className="vim-gutter">~</span>
          </div>
        ))}
      </div>
      <div className="vim-status">
        <span className="vim-status-file">"{filename}"</span>
        <span className="vim-status-meta">
          {" "}{lines.length}L, {content.length}B
        </span>
        <span className="vim-status-mode">{status}</span>
        <span className="vim-status-right">
          type <span className="vim-key">:q</span> to quit
        </span>
      </div>
      <div className="vim-cmdline">{cmd}<span className="vim-cmd-cursor" /></div>
    </div>
  );
}

window.Terminal = Terminal;
window.HighlightedLine = HighlightedLine;

/* ─── sl steam-locomotive stage (vim-style takeover) ──────────────── */
function SlStage({ pos, phase }) {
  const SL = window.SL_FRAME;
  const wheels = [window.SL_WHEELS_A, window.SL_WHEELS_B, window.SL_WHEELS_C];
  const pad = Math.max(0, pos);
  const startCut = Math.max(0, -pos);
  const rows = SL.map((row) => " ".repeat(pad) + row.slice(startCut));
  const wheelRow = wheels[phase % wheels.length];
  const text = rows.join("\n") + "\n" + " ".repeat(pad) + wheelRow.slice(startCut);
  return (
    <div className="sl-stage">
      <pre className="sl-train">{text}</pre>
    </div>
  );
}
