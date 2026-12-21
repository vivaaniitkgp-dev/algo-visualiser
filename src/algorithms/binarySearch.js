export function getBinarySteps(sorted,target){
  const steps =[];
  let low = 0;
  let high = sorted.length-1;
  while(low<=high){
    const mid = Math.floor(low + (high-low)/2);
    steps.push({arr: [...sorted],compare: [mid]});
    if (sorted[mid] === target) {
      return steps;
    } else if (sorted[mid] < target) {
      low = mid+1;
    } else {
      high = mid-1;
    }
  }

  return steps;
}