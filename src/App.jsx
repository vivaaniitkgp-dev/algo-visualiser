import "./App.css";
import { useState } from "react";
import { sleep } from "./utils/sleep";
import { getBubbleSteps } from "./algorithms/bubbleSort";
import { randArr } from "./utils/randomArr";
import Bars from "./components/Bars";
import Controls from "./components/Controls";
import { getMergeSteps } from "./algorithms/mergeSort";

const start = [100,50,75,150,200];

function App(){
  const [arr, setArr] = useState(start);
  const [org, setOrg] = useState(start);
  const [running,setRunning] = useState(false);
  const [high,setHigh] = useState([]);
  const [speed,setSpeed] = useState(5);

  function newArray(){
    const a = randArr();
    setOrg(a);
    setArr(a);
  }
  function reset(){
    setArr(org);
  }
  function runBubbleSort() {
    const steps = getBubbleSteps(arr);
    play(steps);
  }
  function runMergeSort(){
    const steps=getMergeSteps(arr);
    play(steps);
  }

  async function play(steps){
    setRunning(true);
    for(const s of steps){
      setArr(s.arr);
      setHigh(s.compare);
      await sleep(1500/speed);
    }
    setHigh([]);
    setRunning(false);  
  }
  
  return(
    <>
      <Bars arr = {arr} high = {high} />
      <Controls running = {running} reset = {reset} newArray={newArray} bubbleSort={runBubbleSort} mergeSort={runMergeSort} speed={speed} setSpeed={setSpeed}/>
    </>
  );
}

export default App;