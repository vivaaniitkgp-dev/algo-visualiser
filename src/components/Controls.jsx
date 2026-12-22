export default function Controls({ running, newArray, reset, bubbleSort, mergeSort, speed, setSpeed, toggle, isPaused, binarySearch, target, setTarget,size,setSize }) {
  return (
    <div className="controls">
      <div className="group">
        <button className="btn" disabled={running} onClick={newArray}>New array</button>
        <button className="btn" disabled={running} onClick={reset}>Reset</button>
        <label className="speed">
          Size
          <input 
            type="range"
            min={5}
            max={40}
            value={size}
            disabled={running}
            onChange={(e)=>{setSize(Number(e.target.value))}}
          />
        </label>
      </div>

      <div className="group">
        <button className="btn primary" disabled={running} onClick={bubbleSort}>Bubble sort</button>
        <button className="btn primary" disabled={running} onClick={mergeSort}>Merge sort</button>
      </div>

      <div className="group">
        <input
          type="number"
          disabled={running}
          value={target}
          onChange={(e) => setTarget(e.target.value)}
          placeholder="Target value"
        />
        <button className="btn primary" disabled={running} onClick={binarySearch}>Binary search</button>
      </div>

      <div className="group">
        <label className="speed">
          Speed
          <input
            type="range"
            min={1}
            max={10}
            step={1}
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
          />
        </label>
         <button className="btn pause" disabled={!running} onClick={toggle}>{isPaused ? "Play" : "Pause"}</button>
      </div>
    </div>
  );
}