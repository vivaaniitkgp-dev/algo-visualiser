export default function Bars({arr,high}){
  return(
    <>
      <div style={{display: "flex",alignItems: "flex-end", borderBottom: "2px solid black", height: 250, gap: 10}}>
      {
        arr.map((h,i) =>(
          <div key ={i} style={{width: 40, height: h, background: high.includes(i) ? "yellow":"red"}}></div>
        ))
      }
      </div>
    </>
  )
}