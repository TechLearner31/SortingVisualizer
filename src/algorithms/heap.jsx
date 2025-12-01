export function* heapSortGenerator(input) {
  //called func in wrong way- by passing (0,-1)
  console.log("Heap Sort Started");
  const a = input.slice();
  const n = a.length;
  function* shiftDown(start, end) {
    let root = start;
    //to check if root has left child
    while (2 * root + 1 <= end) {
      //finds left child index
      let child = 2 * root + 1;
      //Assume no swap needed first
      let swapIdx = root;
      //shows the current array and the comparison also
      yield {
        array: a.slice(),
        highlighted: [root, child],
        swapped: [],
        sortedIdx: [],
      };
      //checking the condition if child is bigger than parent then keeping child for swapping
      if (a[swapIdx] < a[child]) {
        swapIdx = child;
      }
      //Check if right child exits
      if (child + 1 <= end) {
        //show comparison between right child and best candidate
        yield {
          array: a.slice(),
          highlighted: [swapIdx, child + 1],
          swapped: [],
          sortedIdx: [],
        };
        //if right child is largest then select it
        if (a[swapIdx] < a[child + 1]) {
          swapIdx = child + 1;
        }
      }
      //bulding heap with respect to maxHeap
      //if root is big, heap is correct and stop function
      if (swapIdx === root) return;
      //actual swapping of ele
      [a[root], a[swapIdx]] = [a[swapIdx], a[root]];
      //showing swapping of elements
      yield {
        array: a.slice(),
        highlighted: [],
        swapped: [root, swapIdx],
        sortedIdx: [],
      };
      root = swapIdx;
    }
  }
  //build max heap
  for (let start = Math.floor((n - 2) / 2); start >= 0; start--) {
    yield* shiftDown(start, n - 1);
  }

  //sorting the ele
  for (let end = n - 1; end > 0; end--) {
    //swapping the max ele at the top
    [a[0], a[end]] = [a[end], a[0]];
    yield {
      array: a.slice(),
      highlighted: [],
      swapped: [0, end],
      sortedIdx: [end],
    };
    yield* shiftDown(0, end - 1);
  }

  yield {
    array: a.slice(),
    highlighted: [],
    swapped: [],
    sortedIdx: Array.from({ length: n }, (_, i) => i),
  };
}
