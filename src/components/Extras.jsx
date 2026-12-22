const INFO = {
  bubble: { name: "Bubble sort", time: "O(n²)", space: "O(1)", desc: "Swaps adjacent out-of-order pairs; the largest value bubbles to the end each pass." },
  merge: { name: "Merge sort", time: "O(n log n)", space: "O(n)", desc: "Splits the array in half, sorts each half, then merges them." },
  binary: { name: "Binary search", time: "O(log n)", space: "O(1)", desc: "Needs a sorted array. Checks the middle and discards half each step." },
};

export function Legend() {
  return (
    <div className="legend">
      <span><i className="dot idle" /> unsorted</span>
      <span><i className="dot compare" /> comparing</span>
      <span><i className="dot done" /> sorted / found</span>
    </div>
  );
}

export function Stats({ step, total, comparisons }) {
  const pct = total ? (step / total) * 100 : 0;
  return (
    <>
      <div className="progress"><div className="progress-fill" style={{ width: `${pct}%` }} /></div>
      <div className="stats">
        <span>Step {step}/{total}</span>
        <span>Comparisons {comparisons}</span>
      </div>
    </>
  );
}

export function InfoCard({ algo }) {
  const a = INFO[algo];
  if (!a) return null;
  return (
    <div className="info">
      <h3>{a.name}</h3>
      <p>{a.desc}</p>
      <p className="complexity">Time {a.time} · Space {a.space}</p>
    </div>
  );
}