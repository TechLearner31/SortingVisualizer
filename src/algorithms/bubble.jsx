export function* bubbleSortGenerator(input) {
  console.log("Bubble Sort Started");
  const a = input.slice();
  const n = a.length;
  for (let i = 0; i < n; i++) {
    let swapped = false;
    for (let j = 0; j < n - i - 1; j++) {
      //giving the output by comparing it
      yield {
        array: a.slice(),
        highlighted: [j, j + 1],
        swapped: [],
        sortedIdx: [],
      };
      if (a[j] > a[j + 1]) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        swapped = true;
        //giving the output when it is swapped
        yield {
          array: a.slice(),
          highlighted: [],
          swapped: [j, j + 1],
          sortedIdx: [],
        };
      }
    }
    // length of ele sorted and at which position(index) the sorted ele will be placed
    const sortedIdx = Array.from({ length: i + 1 }, (_, k) => n - 1 - k);
    //giving the output when first pass is over and highest value is given the position
    yield { array: a.slice(), highlighted: [], swapped: [], sortedIdx };
    if (!swapped) break;
  }

  //giving back the completely sorted array
  yield {
    array: a.slice(),
    highlighted: [],
    swapped: [],
    sortedIdx: Array.from({ length: n }, (_, i) => i),
  };
}
