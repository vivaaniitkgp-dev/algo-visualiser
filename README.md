# Algo Visualizer

An interactive React app that shows how sorting and searching algorithms work, one step at a time. Watch bubble sort, merge sort and binary search run on a set of bars, with controls to pause, change the speed and resize the array.

**Live demo:**  https://algo-visualiser-eta.vercel.app/

## Features

| Area | What it does |
| :--- | :--- |
| Algorithms | Bubble sort, merge sort and binary search |
| Playback | Play, pause and resume while an algorithm is running |
| Speed | Slider from slow, step-by-step viewing to fast playback |
| Array size | Generate arrays from 5 to 40 bars |
| Controls | New random array, reset to the original array |
| Live stats | Step counter, comparison counter and a progress bar |
| Colour coding | Compared bars, sorted bars and the found element each have their own colour |
| Info card | Time and space complexity with a short explanation of the running algorithm |
| Themes | Neon and sunset colour themes |
| Responsive | Layout adapts to small screens |

## How binary search works here

Binary search only works on sorted data, so the app sorts the array with merge sort first and shows that phase on screen. It then searches for the number you typed, highlighting the middle element it checks at each step. When the search ends, a message tells you whether the value was found or not in the array.

## How it works

The animation is built around one idea: **record first, play later.**

1. Each algorithm lives in its own file and is a plain function. Instead of changing the screen directly, it returns a list of steps.
2. Every step stores a snapshot of the array and the indices being compared.
3. A single playback loop in `App.jsx` walks through the list. For each step it updates the bars, waits for a delay based on the speed slider, and checks whether the user has paused.

Keeping the algorithms separate from the animation has a few benefits:

* Algorithms are easy to test because they are pure functions with no React in them.
* Pause, speed and the step counters work the same way for every algorithm.
* Adding a new algorithm only means writing a new function that returns steps.

Pause and speed use refs rather than state inside the playback loop. A running loop would otherwise keep reading the old values from the render it started in, and the controls would appear to do nothing.

## Tech stack

* React 19 with hooks (`useState`, `useRef`, `useEffect`)
* Vite for development and bundling
* Plain CSS with custom properties for theming
* Deployed on Vercel

## Project structure

```
src/
  main.jsx                  entry point
  App.jsx                   state, playback loop and layout
  App.css                   styles and themes
  components/
    Bars.jsx                draws the bars and their colours
    Controls.jsx            buttons, sliders and the target input
    Extras.jsx              legend, stats and the info card
  algorithms/
    bubbleSort.js           returns the steps for bubble sort
    mergeSort.js            returns the steps for merge sort
    binarySearch.js         returns the steps for binary search
  utils/
    randomArr.js            random array generator
    sleep.js                promise based delay
```

## Complexity

| Algorithm | Time | Space |
| :--- | :--- | :--- |
| Bubble sort | O(n²) | O(1) |
| Merge sort | O(n log n) | O(n) |
| Binary search | O(log n) | O(1) |

## Run it locally

You need Node.js 18 or newer.

```
git clone https://github.com/vivaaniitkgp-dev/algo-visualiser.git
cd algo-viz
npm install
npm run dev
```

Then open the local address printed in the terminal, usually `http://localhost:5173`.

To create a production build:

```
npm run build
```

## Planned work

* Pathfinding grid with BFS, DFS and Dijkstra
* Tree traversals
* More sorting algorithms such as insertion, selection and quick sort

## License

Released under the MIT License.