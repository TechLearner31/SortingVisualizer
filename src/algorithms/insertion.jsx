export function* insertionSortGenerator(input) {
  //in this sortedIdx was not called also in j val was stored instead of index
  console.log("vkmfxkmkv");
  console.log("Insertion sort started");
  const a = input.slice();
  const n = a.length;
  //i=1 because the first ele is already sorted
  for (let i = 1; i < n; i++) {
    let key = a[i];
    let j = i - 1;
    //showing that the first ele from unsorted array is focused
    yield { array: a.slice(), highlighted: [i], swapped: [], sortedIdx: [] };
    while (j >= 0 && a[j] > key) {
      //comparison-showing greatest val and the ele present besides it
      yield {
        array: a.slice(),
        highlighted: [j, j + 1],
        swapped: [],
        sortedIdx: [],
      };
      //storing the value which is greatest.e a[j] in a[j+1] as a copy,
      //just to create a space for new ele-shifting element to right
      a[j + 1] = a[j];
      //showing the value greatest val is been repeated to next place just for creating space
      yield {
        array: a.slice(),
        highlighted: [j, j + 1],
        swapped: [],
        sortedIdx: [],
      };
      //to compare all the values in the sorted part(left side) which is to be sorted.
      j--;
    }
    //actual ele is stored here where place was created
    a[j + 1] = key;
    //shows array with ele stored in right place
    yield {
      array: a.slice(),
      highlighted: [],
      swapped: [j + 1],
      sortedIdx: [],
    };
    const sortedIdx = Array.from({ length: i + 1 }, (_, k) => k);
    //shows how many ele are sorted
    yield {
      array: a.slice(),
      highlighted: [],
      swapped: [],
      sortedIdx: sortedIdx,
    };
  }
  console.log(a, "test");
  //finally shows the entire sorted
  yield {
    array: a.slice(),
    highlighted: [],
    swapped: [],
    sortedIdx: Array.from({ length: n }, (_, i) => i),
  };
}
