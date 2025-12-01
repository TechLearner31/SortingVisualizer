export function* selectionSortGenerator(input) {
  const a = input.slice();
  const n = a.length;
  //Iterate each ele and see which ele is smallest
  for (let i = 0; i < n - i; i++) {
    let minIdx = i;
    //giving output by assuming that elem at i is small num
    yield { array: a.slice(), highlighted: [i], swapped: [], sortedIdx: [] };
    for (let j = i + 1; j < n; j++) {
      //giving the output for comparisons
      yield {
        array: a.slice(),
        highlighted: [minIdx, j],
        swapped: [],
        sortedIdx: [],
      };
      if (a[j] < a[minIdx]) {
        minIdx = j;
        //showing that the next ele is smaller than prev
        yield {
          array: a.slice(),
          highlighted: [minIdx],
          swapped: [],
          sortedIdx: [],
        };
      }
    }
    if (minIdx !== i) {
      [a[i], a[minIdx]] = [a[minIdx], a[i]];
      //showing that swapping is taking place
      yield {
        array: a.slice(),
        Highlighted: [],
        swapped: [i, minIdx],
        sortedIdx: [],
      };
    }
    const sortedIdx = Array.from({ length: i + 1 }, (_, k) => k);
    //showing the ele that is sorted at 1st pass
    yield { array: a.slice(), highlighted: [], swapped: [], sortedIdx };
  }

  //showing the entire array in a sorted form
  yield {
    array: a.slice(),
    highlighted: [],
    swapped: [],
    sortedIdx: Array.from({ length: n }, (_, i) => i),
  };
}
