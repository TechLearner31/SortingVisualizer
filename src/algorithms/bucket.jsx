export function* bucketSortGenerator(input) {
  console.log("Bucket Sort Started");
  const a = input.slice();
  if (a.length === 0) {
    yield { array: [], highlighted: [], swapped: [], sortIdx: [] };
    return;
  }
  const n = a.length;
  const min = Math.min(...a);
  const max = Math.max(...a);
  //so that it is not zero ---atleast 1
  const range = max - min + 1;
  //to have a balanced number of buckets i.e Too few buckets → all numbers pile into one bucket → slowToo many buckets → wasted memory  √n gives a balanced approach
  const bucketCount = Math.max(1, Math.floor(Math.sqrt(n)));
  //creates an empty array depending on bucketCount
  const buckets = Array.from({ length: bucketCount }, () => []);
  for (let i = 0; i < a.length; i++) {
    const idx = Math.floor(((a[i] - min) / range) * (bucketCount - 1));
    buckets[idx].push(a[i]);
    yield {
      array: a.slice(),
      highlighted: [i],
      swapped: [],
      sortedIdx: [],
      aux: {
        type: "buckets",
        buckets: buckets.map((b) => b.slice()),
        phase: "scatter",
      },
    };
  }
  let idxOut = 0;
  for (let b = 0; b < buckets.length; b++) {
    const bucket = buckets[b];
    // insertion sort the bucket in-place
    for (let i = 1; i < bucket.length; i++) {
      let key = bucket[i];
      let j = i - 1;
      while (j >= 0 && bucket[j] > key) {
        bucket[j + 1] = bucket[j];
        j--;
        yield {
          array: a.slice(),
          highlighted: [],
          swapped: [],
          sortedIdx: [],
          aux: {
            type: "buckets",
            buckets: buckets.map((b) => b.slice()),
            phase: "sort bucket element",
          },
        };
      }
      bucket[j + 1] = key;
      yield {
        array: a.slice(),
        highlighted: [],
        swapped: [],
        sortedIdx: [],
        aux: {
          type: "buckets",
          buckets: buckets.map((b) => b.slice()),
          phase: "sorted buckets",
        },
      };
    }
    // write back to array
    for (let val of bucket) {
      a[idxOut++] = val;
      yield {
        array: a.slice(),
        highlighted: [],
        swapped: [idxOut - 1],
        sortedIdx: [],
        aux: {
          type: "buckets",
          buckets: buckets.map((b) => b.slice()),
          phase: "collected",
        },
      };
    }
  }

  yield {
    array: a.slice(),
    highlighted: [],
    swapped: [],
    sortedIdx: Array.from({ length: n }, (_, i) => i),
    aux: { type: "buckets", buckets },
  };
}
