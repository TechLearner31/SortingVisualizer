import React from "react";
//shows sorting animation
export default function Visualizer({
  arrayState = [],
  highlighted = [],
  swapped = [],
  sortedIdx = [],
  aux,
}) {
  const width = 880;
  const height = 340;
  const numericArray = arrayState.map((n) => Number(n) || 0);
  const maxVal = numericArray.length ? Math.max(...arrayState) : 1;
  const barWidth = Math.max(
    4,
    Math.floor(width / Math.max(1, arrayState.length))
  );
  const getFill = (i) => {
    if (sortedIdx && sortedIdx.includes(i)) return "#4caf50";
    if (swapped && swapped.includes(i)) return "#ff7043";
    if (highlighted && highlighted.includes(i)) return "#ffd54f";
    return "#64b5f6";
  };
  return (
    <div style={{ display: "flex", gap: 12, marginTop: 12 }}>
      <svg
        width={width}
        height={height}
        style={{ border: "1px solid #ddd", background: "#fafafa" }}
      >
        {arrayState.map((val, i) => {
          //console.log(val, "kjhgf");
          const safeVal = Number(val) || 0;
          // const barHeight = (safeVal / maxVal) * (height - 30);

          const barHeight = 1000;
          const x = i * barWidth;
          // const y = height - barHeight;
          const y = 100;
          //console.log(val, i, x, y, barHeight, "kjhgf");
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
      <div style={{ minWidth: 220 }}>
        {aux && aux.type === "count" && (
          <div>
            <h4>Count Array</h4>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {aux.counts.map((c, idx) => (
                <div key={idx} style={{ width: 28, textAlign: "center" }}>
                  <div style={{ fontSize: 12 }}>{idx}</div>
                  <div style={{ fontWeight: "bold" }}>{c}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {aux && aux.type === "buckets" && (
          <div>
            <h4>Buckets</h4>
            {aux.buckets.map((b, idx) => (
              <div key={idx} style={{ marginBottom: 8 }}>
                <strong>Bucket {idx}:</strong> [{b.join(", ")}]
              </div>
            ))}
          </div>
        )}

        {aux && aux.type === "radix" && (
          <div>
            <h4>Radix - digit {aux.digit}</h4>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {aux.buckets.map((b, idx) => (
                <div key={idx} style={{ width: 28, textAlign: "center" }}>
                  <div style={{ fontSize: 12 }}>{idx}</div>
                  <div style={{ fontWeight: "bold", fontSize: 12 }}>
                    {b.length}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
