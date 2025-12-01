import React from "react";
//genFactory represents specific algo name
//arr is your arrary mentioned
export default function measurePerformance(genFactory, arr) {
  const start = performance.now();
  let ops = 0;
  const gen = genFactory([...arr]);
  for (let step of gen) {
    ops++;
  }
  const end = performance.now();

  return { timeMs: end - start, ops };
}
