export default function Bars({ arr, high, found, sortedIdx }) {
  const maxValue = Math.max(...arr);
  return (
    <div className="bars">
      {arr.map((h, i) => {
        const state =
          found === i || sortedIdx.includes(i) ? "done" : high.includes(i) ? "compare" : "";
        return (
          <div key={i} className="bar-col">
            {arr.length <= 25 && <span className="bar-label">{h}</span>}
            <div className={`bar ${state}`} style={{ height: (h / maxValue) * 220 }} />
          </div>
        );
      })}
    </div>
  );
}