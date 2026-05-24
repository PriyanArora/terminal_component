/* Tweaks panel — palette swap, typing speed, header toggle */

const { useState } = React;

function useTweaks(defaults) {
  const [state, setState] = useState(defaults);
  function setTweak(keyOrObj, value) {
    let edits;
    if (typeof keyOrObj === "object") edits = keyOrObj;
    else edits = { [keyOrObj]: value };
    setState((s) => ({ ...s, ...edits }));
    try {
      window.parent.postMessage(
        { type: "__edit_mode_set_keys", edits },
        "*"
      );
    } catch (e) {}
  }
  return [state, setTweak];
}
window.useTweaks = useTweaks;

function TweaksUI({ t, setTweak }) {
  const [open, setOpen] = useState(false);

  React.useEffect(() => {
    function onMsg(e) {
      const d = e.data;
      if (!d || typeof d !== "object") return;
      if (d.type === "__activate_edit_mode") setOpen(true);
      if (d.type === "__deactivate_edit_mode") setOpen(false);
    }
    window.addEventListener("message", onMsg);
    try { window.parent.postMessage({ type: "__edit_mode_available" }, "*"); } catch (e) {}
    return () => window.removeEventListener("message", onMsg);
  }, []);

  if (!open) return null;

  return (
    <div className="tweaks">
      <div className="tweaks-head">
        <span>Tweaks</span>
        <button className="tweaks-close" onClick={() => {
          setOpen(false);
          try { window.parent.postMessage({ type: "__edit_mode_dismissed" }, "*"); } catch (e) {}
        }}>×</button>
      </div>

      <div className="tweaks-section">
        <div className="tweaks-label" style={{ color: "#8a8580" }}>
          <span>Palette</span>
          <span className="tweaks-val">fire (locked)</span>
        </div>
        <div className="tweaks-label" style={{ color: "#8a8580", marginTop: 8 }}>
          <span>Background</span>
          <span className="tweaks-val">#1a02be (locked)</span>
        </div>
      </div>

      <div className="tweaks-section">
        <div className="tweaks-label">
          Intro typing speed <span className="tweaks-val">{t.typingSpeed}ms/char</span>
        </div>
        <input
          type="range"
          min="2" max="120" step="2"
          value={t.typingSpeed}
          onChange={(e) => setTweak("typingSpeed", +e.target.value)}
        />
      </div>

      <div className="tweaks-section">
        <label className="tweaks-toggle">
          <input
            type="checkbox"
            checked={t.showHeader}
            onChange={(e) => setTweak("showHeader", e.target.checked)}
          />
          <span>Show command-list header</span>
        </label>
      </div>
    </div>
  );
}

window.TweaksUI = TweaksUI;
