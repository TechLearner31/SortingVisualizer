import React from "react";
//for performance analysis
export default function PerformanceTable({ results }) {
  // console.log("table results:", results);
  // return;
  //if(!results) return;
  if (!results || Object.keys(results).length === 0) return <p>No data yet</p>;

  return (
    <div>
      <h3>Performance Results</h3>
      <table style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th
              style={{
                border: "1px solid #111",
                padding: 10,
                textAlign: "center",
              }}
            >
              Algorithms
            </th>
            <th
              style={{
                border: "1px solid #111",
                padding: 10,
                textAlign: "center",
              }}
            >
              Time#111
            </th>
            <th
              style={{
                border: "1px solid #111",
                padding: 10,
                textAlign: "center",
              }}
            >
              Ops(step)
            </th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(results).map(([name, { timeMs, ops }]) => (
            <tr key={name}>
              <td
                style={{
                  border: "1px solid #111",
                  padding: 10,
                  textAlign: "right",
                }}
              >
                {name}
              </td>
              <td
                style={{
                  border: "1px solid #111",
                  padding: 10,
                  textAlign: "right",
                }}
              >
                {timeMs.toFixed(3)}
              </td>
              <td
                style={{
                  border: "1px solid #111",
                  padding: 10,
                  textAlign: "right",
                }}
              >
                {ops}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
