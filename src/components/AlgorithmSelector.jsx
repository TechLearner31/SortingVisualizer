import React from "react";
//for selecting algorithm
export default function AlgorithmSelector({
  algorithms = [],
  value,
  onChange,
}) {
  return (
    <label>
      Algorithm:
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{ marginLeft: 8 }}
      >
        {algorithms.map((a) => (
          <option key={a} value={a}>
            {a}
          </option>
        ))}
      </select>
    </label>
  );
}
