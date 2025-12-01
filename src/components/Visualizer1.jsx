import React, { useMemo } from "react";

function Visualizer1({
  arrayState = [],
  highlighted = [],
  swapped = [],
  sortedIdx = [],
  aux,
}) {
  const width = 800;
  const height = 300;
  //etching val from cache no need to re-calculate
  const numericArray = useMemo(
    () => arrayState.map((n) => (isNaN(Number(n)) ? 0 : Number(n))),
    [arrayState]
  );

  const highlightSet = useMemo(() => new Set(highlighted), [highlighted]);
  const swappedSet = useMemo(() => new Set(swapped), [swapped]);
  const sortedSet = useMemo(() => new Set(sortedIdx), [sortedIdx]);

  //to compare ele with max val of array- for height comparison
  const maxVal = Math.max(1, ...numericArray);
  //to get width of depending on the ele in the array
  //also if too many ele then bydefault 4px width is given
  const barWidth = Math.max(4, Math.floor(width / (numericArray.length || 1)));

  const getFill = (i) => {
    if (sortedSet.has(i)) return "#4caf50";
    if (swappedSet.has(i)) return "#ff7043";
    if (highlightSet.has(i)) return "#ffd54f";
    return "#64b5f6";
  };
  return (
    <>
      <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
        <svg width={width} height={height} style={{ border: "1px solid #ddd" }}>
          {numericArray.map((val, i) => {
            const barHeight = maxVal > 0 ? (val / maxVal) * (height - 20) : 0;
            const x = i * barWidth;
            const y = isNaN(barHeight) ? height : height - barHeight;

            return (
              <g key={i}>
                <rect
                  x={x}
                  y={y}
                  width={barWidth - 2}
                  height={barHeight}
                  fill={getFill(i)}
                />
                {barWidth > 20 && (
                  <text x={x + 4} y={y - 4} fontSize="10">
                    {val}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
        <SidePanel aux={aux} />
      </div>
    </>
  );
}

function SidePanel({ aux }) {
  if (!aux) return null;
  if (aux.type === "count") {
    return (
      <div>
        <h4>Count Array({aux.phase || "Processing"})</h4>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {aux.counts.map((c, i) => (
            <div key={i} style={{ width: 28, textAlign: "center" }}>
              <div>{i}</div>
              <b>{c}</b>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (aux.type === "buckets") {
    return (
      <div style={{ minWidth: 200 }}>
        <h4>Buckets({aux.phase})</h4>
        {aux.buckets.map((b, i) => (
          <div key={i} style={{ marginBottom: 10 }}>
            <strong>Bucket{i}:</strong>[{b.join(",")}]
          </div>
        ))}
      </div>
    );
  }

  if (aux.type === "radix") {
    return (
      <div style={{ minWidth: 220 }}>
        <h4>Radix- Phase{aux.phase}</h4>
        <h4>Radix - digit {aux.digit}</h4>

        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {aux.buckets.map((b, i) => (
            <div key={i} style={{ width: 28, textAlign: "center" }}>
              <div style={{ fontSize: 12 }}>{i}</div>
              <div style={{ fontWeight: "bold", fontSize: 12 }}>{b.length}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return null;
}

export default Visualizer1;
