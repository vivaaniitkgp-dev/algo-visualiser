import "./App.css";
import { useState,useRef } from "react";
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

  const pausedRef = useRef(false);
  const [isPaused,setIsPaused]=useState(false);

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
  function toggle(){
    const next = !isPaused;
    pausedRef.current = next;
    setIsPaused(next);
  }

  async function play(steps){
    setRunning(true);
    for(let i=0;i<steps.length;i++){
      while(pausedRef.current === true){
        await sleep(50);
      }
      setArr(steps[i].arr);
      setHigh(steps[i].compare);
      await sleep(1500/speed);
    } 
    setHigh([]);
    setRunning(false);
    pausedRef.current = false;
    setIsPaused(false);
  }
  
  return(
    <>
      <Bars arr = {arr} high = {high} />
      <Controls running = {running} reset = {reset} newArray={newArray} bubbleSort={runBubbleSort} mergeSort={runMergeSort} speed={speed} setSpeed={setSpeed} toggle={toggle} isPaused={isPaused}/>
    </>
  );
}

export default App;