export default function Controls({running,newArray,reset,bubbleSort,mergeSort,speed,setSpeed,toggle,isPaused,binarySearch,target,setTarget}){
  return(
    <div className="controls">
      <button className = "btn" disabled={running} onClick={newArray}>NEW ARRAY</button>
      <button className = "btn" disabled={running} onClick={reset}>RESET</button>
      <button className = "btn" disabled={running} onClick={bubbleSort}>BUBBLE SORT</button>
      <button className = "btn" disabled={running} onClick={mergeSort}>MERGE SORT</button>
      <button className = "btn" disabled={running} onClick={binarySearch}>BINARY SEARCH</button>
      {running && (<button className = "btn" onClick={toggle}>{isPaused ? "PLAY" : "PAUSE"}</button>)}
      <input type="range" min={1} max={10} step={1} value={speed} onChange={(e)=>{setSpeed(Number(e.target.value))}}/>
      <input type="number" disabled={running} value={target} onChange={(e)=>{setTarget(e.target.value)}} placeholder="Target value"/>
    </div>
  )
}