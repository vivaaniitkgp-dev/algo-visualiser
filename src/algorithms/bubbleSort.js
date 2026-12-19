export function getBubbleSteps(a){
  const copy = [...a];
  const n = a.length;
  const steps =[];
  for(let i=0;i<n;i++){
    for(let j =0 ; j < n-1-i;j++){
      if(copy[j]> copy[j+1]){
        [copy[j],copy[j+1]] = [copy[j+1],copy[j]];
        steps.push({arr: [...copy], compare: [j,j+1]});
      }
    }
  }

  return steps;
}