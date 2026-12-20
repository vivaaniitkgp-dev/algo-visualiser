function merge(arr,left,mid,right,steps){
  const n1 = mid-left+1;
  const n2 = right-mid;

  const l = new Array(n1);
  const r = new Array(n2);

  for(let i=0;i<n1;i++){
    l[i] = arr[left+i];
  }
  for(let j=0;j<n2;j++){
    r[j] = arr[mid+1+j];
  }

  let i=0,j=0;
  let k=left;

  while(i<n1&&j<n2){
    if(l[i]<=r[j]){
      arr[k]=l[i];
      steps.push({arr: [...arr],compare:[left+i,mid+1+j]});
      i++;
    }
    else{
      arr[k]=r[j];
      steps.push({arr: [...arr],compare:[left+i,mid+1+j]});
      j++;
    }
    k++;
  }

  while(i<n1){
    arr[k]=l[i];
    steps.push({arr: [...arr],compare:[k]})
    i++;k++;
  }
  while(j<n2){
    arr[k]=r[j];
    steps.push({arr: [...arr],compare:[k]})
    j++;k++;
  }
}

function mergeSort(arr,left,right,steps){
  if(left>=right) return;

  const mid=Math.floor(left+(right-left)/2);
  mergeSort(arr,left,mid,steps);
  mergeSort(arr,mid+1,right,steps);
  merge(arr,left,mid,right,steps);

}


export function getMergeSteps(a){
  const copy = [...a];
  const n = a.length;
  const steps = [];
  mergeSort(copy,0,n-1,steps);
  return steps;
  
}