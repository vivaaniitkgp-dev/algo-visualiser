import "./App.css";
import { useState,useRef,useEffect } from "react";
import { sleep } from "./utils/sleep";
import { getBubbleSteps } from "./algorithms/bubbleSort";
import { randArr } from "./utils/randomArr";
import Bars from "./components/Bars";
import Controls from "./components/Controls";
import { getMergeSteps } from "./algorithms/mergeSort";
import { getBinarySteps } from "./algorithms/binarySearch";
import { Legend, Stats, InfoCard } from "./components/Extras";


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

  const [step, setStep] = useState(0);
  const [total, setTotal] = useState(0);
  const [comparisons, setComparisons] = useState(0);
  const [algo, setAlgo] = useState(null);
  const [size, setSize] = useState(8);
  const [theme, setTheme] = useState("neon");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function newArray(){
    const a = randArr(size);
    setMessage("");
    setOrg(a);
    setArr(a);
    setHigh([]);
    setFound(null);
    setSortedIdx([]);
    setStep(0);            
    setTotal(0);              
    setComparisons(0);    
  }
  function reset(){
    setMessage("");
    setArr(org);
    setHigh([]);
    setFound(null);
    setSortedIdx([]);
    setStep(0);                 
    setTotal(0);              
    setComparisons(0);    
  }
  function finish(){
    setRunning(false);
    pausedRef.current = false;
    setIsPaused(false);
  }

  async function runSort(getSteps,name){
    setRunning(true);
    setAlgo(name);
    setFound(null);
    setMessage("");
    setSortedIdx([]);
    await play(getSteps(arr));
    setSortedIdx(arr.map((_,i)=>i))
    finish();
  }
  function toggle(){
    const next = !isPaused;
    pausedRef.current = next;
    setIsPaused(next);
  }

  async function play(steps,clear=true){
    setTotal(steps.length);           
    let comps = 0;         
    for(let i=0;i<steps.length;i++){
      setArr(steps[i].arr);
      setHigh(steps[i].compare);
      setStep(i + 1);             
      if (steps[i].compare.length) comps++;
      setComparisons(comps);   
      await sleep(1500/speedRef.current);
      while(pausedRef.current){
        await sleep(50);
      }
    } 
    if(clear) setHigh([]);
  }
  async function runBinarySearch(){
    setMessage("");
    setFound(null);
    if(target.trim()==="") return;
    const tar = Number(target);
    if(Number.isNaN(tar)) return;
    setSortedIdx([]);
    setAlgo("binary");
    setRunning(true);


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
    finish();
  }
  
  return(
    <>
      <div className="header">
        <h1 className="title">Algo Visualizer</h1>
        <button className="btn" onClick={()=>setTheme(t=>t==="neon"?"sunset":"neon")}>Theme</button>
      </div>
      <Bars arr={arr} high={high} found={found} sortedIdx={sortedIdx} />
      <Legend />
      <Stats step={step} total={total} comparisons={comparisons} />
      <div className={`message ${message.startsWith("Found") ? "good" : message.includes("not found") ? "bad" : ""}`}>{message}</div>
      <Controls running={running} reset={reset} newArray={newArray}
        bubbleSort={()=>runSort(getBubbleSteps,"bubble")}
        mergeSort={()=>runSort(getMergeSteps,"merge")}
        speed={speed} setSpeed={setSpeed} toggle={toggle} isPaused={isPaused}
        binarySearch={runBinarySearch} target={target} setTarget={setTarget}
        size={size} setSize={setSize} />
      <InfoCard algo={algo} />
    </>
  );
}

export default App;