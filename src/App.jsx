import "./App.css";
import { useState,useRef } from "react";
import { sleep } from "./utils/sleep";
import { getBubbleSteps } from "./algorithms/bubbleSort";
import { randArr } from "./utils/randomArr";
import Bars from "./components/Bars";
import Controls from "./components/Controls";
import { getMergeSteps } from "./algorithms/mergeSort";
import { getBinarySteps } from "./algorithms/binarySearch";

const start = [100,50,75,150,200];

function App(){
  const [arr, setArr] = useState(start);
  const [org, setOrg] = useState(start);
  const [running,setRunning] = useState(false);
  const [high,setHigh] = useState([]);
  const [speed,setSpeed] = useState(5);
  const [target,setTarget] = useState("");
  const [message,setMessage] = useState("");
  const [found,setFound] = useState(null);
  const [sortedIdx,setSortedIdx] =useState([]);

  const pausedRef = useRef(false);
  const [isPaused,setIsPaused]=useState(false);
  const speedRef = useRef(speed);
  speedRef.current = speed;

  function newArray(){
    const a = randArr();
    setMessage("");
    setOrg(a);
    setArr(a);
    setHigh([]);
    setFound(null);
    setSortedIdx([]);
  }
  function reset(){
    setMessage("");
    setArr(org);
    setHigh([]);
    setFound(null);
    setSortedIdx([]);
  }

  async function runSort(getSteps){
    setFound(null);
    setMessage("");
    setSortedIdx([]);
    await play(getSteps(arr));
    setSortedIdx(arr.map((_,i)=>i))
  }
  function toggle(){
    const next = !isPaused;
    pausedRef.current = next;
    setIsPaused(next);
  }

  async function play(steps,clear=true){
    setRunning(true);
    for(let i=0;i<steps.length;i++){
      setArr(steps[i].arr);
      setHigh(steps[i].compare);
      await sleep(1500/speedRef.current);
      while(pausedRef.current){
        await sleep(50);
      }
    } 
    if(clear) setHigh([]);
    setRunning(false);
    pausedRef.current = false;
    setIsPaused(false);
  }
  async function runBinarySearch(){
    setMessage("");
    setFound(null);
    setSortedIdx([]);
    if(target.trim()==="") return;
    const tar = Number(target);
    if(Number.isNaN(tar)) return;

    const sortSteps = getMergeSteps(arr);
    setMessage("Sorting first...");
    await play(sortSteps);
    setMessage(`Searching for ${tar}`);

    const sorted = sortSteps.length ? sortSteps[sortSteps.length -1].arr : arr;
    const binS = getBinarySteps(sorted,tar);
    await play(binS,false);
    const lastBin = binS[binS.length-1];
    if(lastBin){
      const lastIdx = lastBin.compare[0];
      if(sorted[lastIdx]===tar){
        setMessage(`Found ${tar}`);
        setFound(lastIdx);
      }
      else{
        setMessage(`${tar} not found in array`);
      }
    }
  }
  
  return(
    <>
      <Bars arr = {arr} high = {high} found={found} sortedIdx={sortedIdx} />
      {message && (<div>{message}</div>)}
      <Controls running = {running} reset = {reset} newArray={newArray} bubbleSort={()=>runSort(getBubbleSteps)} mergeSort={()=>runSort(getMergeSteps)} speed={speed} setSpeed={setSpeed} toggle={toggle} isPaused={isPaused} binarySearch={runBinarySearch} target={target} setTarget={setTarget} />
    </>
  );
}

export default App;