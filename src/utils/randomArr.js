export function randArr(n=5){
  const copy = Array.from({length: n},() => Math.floor(Math.random()*240 + 10));
  return copy;
}