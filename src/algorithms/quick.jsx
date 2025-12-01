export function* quickSortGenerator(input) {
  const a = input.slice();
  const n = a.length;
  function* partition(left, right) {
    //creates last ele of arr as a pivot
    const pivot = a[right];
    let i = left;
    //shows arr with last ele selected i.e pivot
    yield {
      array: a.slice(),
      highlighted: [right],
      swapped: [],
      sortedIdx: [],
    };
    for (let j = left; j < right; j++) {
      //showing comparison between ele and pivot
      yield {
        array: a.slice(),
        highlighted: [j, right],
        swapped: [],
        sortedIdx: [],
      };
      //first comparison of all j ele with pivot
      //if j ele is small than pivvot then swap that j ele into original array's  i th index
      if (a[j] < pivot) {
        [a[i], a[j]] = [a[j], a[i]];

        //shows the swapped element i.e smallest ele at the left and correct position
        yield {
          array: a.slice(),
          highlighted: [],
          swapped: [i, j],
          sortedIdx: [],
        };
        i++;
      }
    }
    //lastly keeping the pivot ele in the original array's i th position
    //showing that the smallest ele is placed at start of array
    [a[i], a[right]] = [a[right], a[i]];
    yield {
      array: a.slice(0),
      highlighted: [],
      swapped: [i, right],
      sortedIdx: [i],
    };
    //this is so because at last we are getting pivot element
    //pivot ele partitions small ele at left and big ele at right
    return i;
  }

  //this for recursively calling partition func
  //as left side is already sorted, only right side needs to be sort
  function* quickRec(left, right) {
    if (left >= right) return;

    const p = yield* partition(left, right);
    yield* quickRec(left, p - 1);
    yield* quickRec(p + 1, right);
  }
  //
  yield* quickRec(0, n - 1);
  yield {
    array: a.slice(),
    highlighted: [],
    swapped: [],
    sortedIdx: Array.from({ length: n }, (_, i) => i),
  };
  //const pivotIndex = yield* partition(left, right);
}

// function* quickIterative() {
//   const stack = [{ l: 0, r: n - 1 }];
//   while (stack.length) {
//     const { l, r } = stack.pop();
//     if (l >= r) {
//       if (l === r)
//         yield {
//           array: a.slice(),
//           highlighted: [],
//           swapped: [],
//           sortedIdx: [l],
//         };
//       continue;
//     }
//     const pivot = a[r];
//     let i = l;
//     yield {
//       array: a.slice(),
//       highlighted: [r],
//       swapped: [],
//       sortedIdx: [],
//     };
//     for (let j = l; j < r; j++) {
//       yield {
//         array: a.slice(),
//         highlighted: [j, r],
//         swapped: [],
//         sortedIdx: [],
//       };
//       if (a[j] < pivot) {
//         [a[i], a[j]] = [a[j], a[i]];
//         yield {
//           array: a.slice(),
//           highlighted: [],
//           swapped: [i, j],
//           sortedIdx: [],
//         };
//         i++;
//       }
//     }
//     [a[i], a[r]] = [a[r], a[i]];
//     // pivot i is at correct position
//     yield {
//       array: a.slice(),
//       highlighted: [],
//       swapped: [i, r],
//       sortedIdx: [i],
//     };
//     // push subproblems
//     stack.push({ l: l, r: i - 1 });
//     stack.push({ l: i + 1, r: r });
//   }
// }
// yield* quickIterative();
// yield {
//   array: a.slice(),
//   highlighted: [],
//   swapped: [],
//   sortedIdx: Array.from({ length: n }, (_, i) => i),
// };
