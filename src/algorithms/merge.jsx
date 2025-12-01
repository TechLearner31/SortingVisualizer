export function* mergeSortGenerator(input) {
  //didn't call the merge function
  //calling generator of merge
  const a = input.slice();
  const n = a.length;

  function* merge(left, mid, right) {
    const leftArr = a.slice(left, mid);
    const rightArr = a.slice(mid, right);
    let i = 0,
      j = 0,
      k = left;
    while (i < leftArr.length || j < rightArr.length) {
      //showing output before any changes
      yield { array: a.slice(), highlighted: [k], swapped: [], sortedIdx: [] };
      if (
        j >= rightArr.length ||
        (i < leftArr.length && leftArr[i] <= rightArr[j])
      ) {
        a[k++] = leftArr[i++];
      } else {
        a[k++] = rightArr[j++];
      }
      //arranging ele in correct order
      yield {
        array: a.slice(),
        highlighted: [],
        swapped: [k - 1],
        sortedIdx: [],
      };
    }
    //Tells size of merged ele
    const sortedIdx = Array.from({ length: right - left }, (_, x) => left + x);
    yield {
      array: a.slice(),
      highlighted: [],
      swapped: [],
      sortedIdx: sortedIdx,
    };
  }
  function* mergeRec(left, right) {
    if (right - left <= 1) return;
    const mid = Math.floor((left + right) / 2);
    yield* mergeRec(left, mid);
    yield* mergeRec(mid, right);
    yield* mergeRec(left, mid, right);
    yield* merge(left, mid, right);
  }
  yield* mergeRec(0, n);
  //returns finally merged array
  yield {
    array: a.slice(),
    highlighted: [],
    swapped: [],
    sortedIdx: Array.from({ length: n }, (_, i) => i),
  };
}
