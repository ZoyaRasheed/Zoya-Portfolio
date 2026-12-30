const WAVE = [28, 52, 80, 44, 96, 66, 34, 88, 58, 100, 46, 72, 30, 60];
const BUSY = [0, 3, 6, 7, 10, 12, 16, 19];
const SHARE_COLORS = ["var(--ink)", "var(--pink)", "#d9d9d9"];

const Rows = ({ rows = [] }) =>
  rows.map((r) => (
    <div className="rw" key={r.label}>
      <b>{r.label}</b>
      {r.tag ? <span className={r.highlight ? "tag p" : "tag"}>{r.tag}</span> : <span>{r.value}</span>}
    </div>
  ));

const Voice = ({ quote }) => (
  <>
    <div className="wv">
      {WAVE.map((h, i) => (
        <i key={i} style={{ height: `${h}%`, animationDelay: `${(-i * 0.17).toFixed(2)}s` }} />
      ))}
    </div>
    <div className="rw">
      <span>{quote}</span>
    </div>
  </>
);

const Bill = ({ shares }) => (
  <div className="bill">
    {shares.map((s, i) => (
      <i key={i} style={{ width: `${s}%`, background: SHARE_COLORS[i % SHARE_COLORS.length] }} />
    ))}
  </div>
);

const Calendar = () => (
  <div className="cal">
    {Array.from({ length: 20 }, (_, i) => (
      <i key={i} className={i === 13 ? "n" : BUSY.includes(i) ? "b" : undefined} />
    ))}
  </div>
);

export function Preview({ preview }) {
  const { type, title, meta, tag, rows } = preview;
  return (
    <div className="ui">
      <div className="hd">
        <span>{title}</span>
        {tag ? <span className="tag">{tag}</span> : <span>{meta}</span>}
      </div>
      {type === "voice" && <Voice quote={preview.quote} />}
      {type === "bill" && <Bill shares={preview.shares} />}
      {type === "calendar" && <Calendar />}
      <Rows rows={rows} />
    </div>
  );
}
