import { useEffect, useRef, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Visualizer1 from "./components/Visualizer1";
import AlgorithmSelector from "./components/AlgorithmSelector";
import PerformanceTable from "./components/PerformanceTable";
import Controls from "./components/Controls";

import measurePerformance from "./utils/measurePerformance";

import { bubbleSortGenerator } from "./algorithms/bubble";
import { bucketSortGenerator } from "./algorithms/bucket";
import { countingSortGenerator } from "./algorithms/counting";
import { heapSortGenerator } from "./algorithms/heap";
import { insertionSortGenerator } from "./algorithms/insertion";
import { mergeSortGenerator } from "./algorithms/merge";
import { quickSortGenerator } from "./algorithms/quick";
import { radixSortGenerator } from "./algorithms/radix";
import { selectionSortGenerator } from "./algorithms/selection";

const Algorithms = {
  "Bubble Sort": bubbleSortGenerator,
  "Bucket Sort": bucketSortGenerator,
  "Counting Sort": countingSortGenerator,
  "Heap Sort": heapSortGenerator,
  "Insertion Sort": insertionSortGenerator,
  "Merge Sort": mergeSortGenerator,
  "Quick Sort": quickSortGenerator,
  "Radix Sort": radixSortGenerator,
  "Selection Sort": selectionSortGenerator,
};
function App() {
  const [array, setArray] = useState([50, 40, 70, 10, 90, 20]);
  const [speed, setSpeed] = useState(180);
  const [algoName, setAlgoName] = useState("Bubble Sort");
  const [steps, setSteps] = useState([]);
  const [playing, setPlaying] = useState(false);
  const [perfResults, setPerfResults] = useState({});
  //to set current index number
  const stepIndexRef = useRef(0);
  //to set IntervalId so that later we can stop it
  const intervalRef = useRef(null);

  //this useEffect is called whenever there is change in the array or algorithm
  useEffect(() => {
    const genFactory = Algorithms[algoName]; //correct algorithm is implemented
    if (!genFactory) {
      //if no algo chosen then clears the steps and stops animation
      setSteps([]);
      return;
    }

    const gen = genFactory([...array]); //create genFactory obj by passing copy of array, wich will yield steps
    const collected = [];
    for (let step of gen) collected.push(step); //iterating all steps and storing in the collected variable
    setSteps(collected);
    stepIndexRef.current = 0; //to reset the step val
    setPlaying(false); //to stop playing
  }, [array, algoName]);

  //this useEffect is called when there is change in animation, speed, steps
  useEffect(() => {
    //to check only when playing is true set steps and run animation else stop, clear steps
    if (playing) {
      //for scheduling the callback
      intervalRef.current = setInterval(() => {
        stepIndexRef.current++; //to increase current step pointer
        //checks if stepIndex is beyound length then stops
        if (stepIndexRef.current >= steps.length) {
          clearInterval(intervalRef.current);
          setPlaying(false);
          stepIndexRef.current = Math.max(0, steps.length - 1); //to prevent from getting non-negative number
        } else {
          setSteps((p) => p.slice()); //forcing re-render(to display UI, since stored a copy of it) eventhough no change in the state
        }
      }, speed);
    } else {
      //not playing then steps, speed set to initial value
      clearInterval(intervalRef.current);
    }
  }, [playing, speed, steps.length]);

  const currentStep = steps[stepIndexRef.current] || {
    array,
    highlighted: [],
    swapped: [],
    sortedIdx: [],
  };
  const onPlay = () => setPlaying(true);
  const onPause = () => setPlaying(false);

  //setting boundary val for min
  const onStepForward = () => {
    stepIndexRef.current = Math.min(stepIndexRef.current + 1, steps.length - 1);
    setSteps((p) => p.slice());
  };

  //setting boundary val for max
  const onStepBack = () => {
    stepIndexRef.current = Math.max(stepIndexRef.current - 1, 0);
    setSteps((p) => p.slice());
  };

  //to set random array if not given at input
  const onRandomize = (size = 20, max = 100) => {
    const arr = Array.from({ length: size }, () => {
      Math.floor(Math.random() * max) + 1;
    });
    setArray(arr);
  };

  //to measure time taken, steps by all algorithms but for that specific array
  const onMeasure = () => {
    const results = {};
    Object.keys(Algorithms).forEach((name) => {
      const genFactory = Algorithms[name];
      const { timeMs, ops } = measurePerformance(genFactory, array);
      results[name] = { timeMs, ops };
    });
    setPerfResults(results);
  };

  return (
    <>
      <div style={{ padding: 20, fontfamily: "Arial" }}>
        <h1>Sorting Visualizer</h1>
        <div
          style={{
            display: "flex",
            gap: 12,
            alignItems: "center",
            marginBottom: 10,
          }}
        >
          <AlgorithmSelector
            algorithms={Object.keys(Algorithms)}
            value={algoName}
            onChange={(v) => setAlgoName(v)}
          />

          <button onClick={() => onRandomize(30, 100)}>Randomize(30)</button>
          <button onClick={() => onRandomize(10, 50)}>Randomize(10)</button>

          <button onClick={onMeasure}>Measure All</button>

          <div style={{ marginLeft: "auto" }}>
            <label>
              Custom array (Comma Separated):
              <input
                type="text"
                defaultValue={array.join(",")}
                onBlur={(e) => {
                  const parsed = e.target.value
                    .split(",")
                    .map((s) => parseInt(s.trim()))
                    .filter((n) => !Number.isNaN(n));
                  if (parsed.length) setArray(parsed);
                }}
                style={{ width: 300, marginLeft: 8 }}
              />
            </label>
          </div>
        </div>
        <Controls
          playing={playing}
          onPlay={onPlay}
          onPause={onPause}
          onStepForward={onStepForward}
          onStepBack={onStepBack}
          speed={speed}
          setSpeed={setSpeed}
        />

        <Visualizer1
          arrayState={currentStep.array}
          highlighted={currentStep.highlighted}
          swapped={currentStep.swapped}
          sortedIdx={currentStep.sortedIdx}
          aux={currentStep.aux}
        />

        <div style={{ marginTop: 15 }}>
          <strong>Step:</strong>
          {stepIndexRef.current} / {Math.max(0, steps.length - 1)}
        </div>
        <div style={{ marginTop: 20 }}>
          <PerformanceTable results={perfResults} />
        </div>
      </div>
    </>
  );
}

export default App;
