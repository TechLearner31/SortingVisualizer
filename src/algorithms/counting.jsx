export function* countingSortGenerator(input) {
  const a = input.slice();
  if (a.length === 0) {
    //showing empty array
    yield { array: a.slice(), highlighted: [], swapped: [], sortedIdx: [] };
    return;
  }

  //max val from array
  const maxVal = Math.max(...a);
  //creates array with extra space and intially filled with 0
  const counts = new Array(maxVal + 1).fill(0);
  for (let i = 0; i < a.length; i++) {
    // that ele occurrance = index count increase
    counts[a[i]]++;
    yield {
      array: a.slice(),
      highlighted: [i],
      swapped: [],
      sortedIdx: [],
      aux: { type: "count", phase: "Counting", counts: counts.slice() },
    };
  }
  for (let i = 1; i < counts.length; i++) {
    counts[i] += counts[i - 1];
    yield {
      array: a.slice(),
      highlighted: [],
      swapped: [],
      sortedIdx: [],
      aux: { type: "count", phase: "Cumulative", counts: counts.slice() },
    };
  }
  const output = new Array(a.length).fill(0);
  for (let i = a.length - 1; i >= 0; i--) {
    const val = a[i];
    counts[val]--;
    const pos = counts[val];
    output[pos] = val;
    yield {
      array: output.slice(),
      highlighted: [pos],
      swapped: [],
      sortedIdx: [],
      aux: { type: "count", phase: "Placing", counts: counts.slice() },
    };
  }
  yield {
    array: output.slice(),
    highlighted: [],
    swapped: [],
    sortedIdx: Array.from({ length: a.length }, (_, i) => i),
    aux: { type: "count", phase: "Done", counts: counts.slice() },
  };
}
