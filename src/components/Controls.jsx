export default function Controls({running,newArray,reset,bubbleSort,mergeSort}){
  return(
    <>
      <button disabled={running} style={{alignSelf: "flex-start"}}onClick={newArray}>NEW ARRAY</button>
      <button disabled={running} style={{alignSelf: "flex-start"}}onClick={reset}>RESET</button>
      <button disabled={running} style={{alignSelf: "flex-start"}}onClick={bubbleSort}>BUBBLE SORT</button>
      <button disabled={running} style={{alignSelf: "flex-start"}}onClick={mergeSort}>MERGE SORT</button>
    </>
  )
}