import { useState } from "react";

const start = [100,50,75,150,200];

function App(){
  const [arr, setArr] = useState(start);
  const [org, setOrg] = useState(start);

  function newArray(){
    const copy = Array.from({length: 5},() => Math.floor(Math.random()*240 + 10));
    setOrg(copy);
    setArr(copy);
  }
  function reset(){
    setArr(org);
  }
  
  return(
    <>
      <div style={{display: "flex",alignItems: "flex-end", borderBottom: "2px solid black", height: 250, gap: 10}}>
        {
          arr.map((h,i) =>(
            <div key ={i} style={{width: 40, height: h, background: "red"}}></div>
          ))
        }
      </div>
      <button style={{alignSelf: "flex-start"}}onClick={newArray}>CHANGE</button>
      <button style={{alignSelf: "flex-start"}}onClick={reset}>RESET</button>
    </>
  );
}

export default App;