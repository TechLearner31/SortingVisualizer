import React from "react";
//contains all control buttons
export default function Controls({
  playing,
  onPlay,
  onPause,
  onStepForward,
  onStepBack,
  speed,
  setSpeed,
}) {
  return (
    <div
      style={{ marginTop: 12, display: "flex", gap: 8, alignItems: "center" }}
    >
      <button onClick={onPlay} disabled={playing}>
        Play
      </button>
      <button onClick={onPause} disabled={!playing}>
        Pause
      </button>
      <button onClick={onStepBack}>Step back</button>
      <button onClick={onStepForward}>Step Forward</button>
      <label style={{ marginLeft: 12 }}>
        Speed:
        <input
          type="range"
          min="20"
          max="1000"
          value={speed}
          onChange={(e) => setSpeed(parseInt(e.target.value))}
          style={{ marginLeft: 8, verticalAlign: "middle" }}
        />
        {speed}ms
      </label>
    </div>
  );
}
