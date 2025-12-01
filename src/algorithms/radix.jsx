export function* radixSortGenerator(input) {
  //typo errors , missing slice(), wrong buckets
  const a = input.slice();
  if (a.length === 0) {
    //showing the very first initial array
    yield { array: a.slice(), highlighted: [], swapped: [], sortedIdx: [] };
  }
  //to find the maximum value from array in order to know the number of digits
  const maxVal = Math.max(...a);
  let exp = 1;
  //checking this because it should not go to 0-(1,10,100)
  while (Math.floor(maxVal / exp) > 0) {
    //creating an array with 10 size from(0-9) with empty val
    const buckets = Array.from({ length: 10 }, () => []);
    for (let i = 0; i < a.length; i++) {
      //tells  digit val depending on the exp val i.e digit's place(if 1-units, 2-tens, 3-hundreds)
      const digit = Math.floor((a[i] / exp) % 10);
      //fills that number into that index bucket
      buckets[digit].push(a[i]);
      //showing the array by filling the ele into their respective index
      yield {
        array: a.slice(),
        highlighted: [i],
        swapped: [],
        sortedIdx: [],
        aux: {
          type: "radix",
          digit: Math.log10(exp) | 0,
          buckets: buckets.map((b) => b.slice()),
          phase: "distribute",
        },
      };
    }
    let idx = 0;
    for (let d = 0; d < buckets.length; d++) {
      //fetching back the ele from the specific index bucket  and putting into the original array
      for (let v of buckets[d]) {
        a[idx++] = v;
        yield {
          array: a.slice(),
          highlighted: [],
          swapped: [idx - 1],
          sortedIdx: [],
          aux: {
            type: "radix",
            digit: Math.log10(exp) | 0,
            buckets: buckets.map((b) => b.slice()),
            phase: "collect",
          },
        };
      }
    }
    //increasing the digits place-unit, tens, hundreds
    exp *= 10;
  }
  //finally giving elements in an ascending order
  yield {
    array: a.slice(),
    highlighted: [],
    swapped: [],
    sortedIdx: Array.from({ length: a.length }, (_, i) => i),
  };
}
