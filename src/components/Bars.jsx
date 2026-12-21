export default function Bars({arr,high,found,sortedIdx}){
  const maxValue = Math.max(...arr);
  return(
    <>
      <div style={{display: "flex",alignItems: "flex-end", borderBottom: "2px solid black", height: 250, gap: 10}}>
      {
        arr.map((h,i) =>(
          <div key ={i} style={{display: "flex", flexDirection: "column", alignItems: "center"}}>
            <span style={{fontSize: 12}}>{h}</span>
            <div style={{width: 40, height: h/maxValue * 220, background: found === i || sortedIdx.includes(i) ? "lime" : high.includes(i) ? "yellow":"red"}}></div>
          </div>
        ))
      }
      </div>
    </>
  )
}