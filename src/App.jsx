import { useState } from "react";
import { sleep } from "./utils/sleep";
import { getBubbleSteps } from "./algorithms/bubbleSort";
import { randArr } from "./utils/randomArr";
import Bars from "./components/Bars";
import Controls from "./components/Controls";

const start = [100,50,75,150,200];

function App(){
  const [arr, setArr] = useState(start);
  const [org, setOrg] = useState(start);
  const [running,setRunning] = useState(false);
  const [high,setHigh] = useState([]);

  function newArray(){
    const a = randArr();
    setOrg(a);
    setArr(a);
  }
  function reset(){
    setArr(org);
  }
  async function bubbleSort() {
    setRunning(true);
    const steps = getBubbleSteps(arr);
    for(const s of steps){
      setArr(s.arr);
      setHigh(s.compare);
      await sleep(300);
    }
    setHigh([]);
    setRunning(false);
  }
  
  return(
    <>
      <Bars arr = {arr} high = {high} />
      <Controls running = {running} reset = {reset} newArray={newArray} bubbleSort={bubbleSort}  />
    </>
  );
}

export default App;