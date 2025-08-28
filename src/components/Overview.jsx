import React from "react";

function Overview({ goals }) {
  const totalSaved = goals.reduce((sum, g) => sum + Number(g.savedAmount), 0);
  const completed = goals.filter((g) => g.savedAmount >= g.targetAmount).length;

  return (
    <div>
      <h2>Overview</h2>
      <p>Total Goals: {goals.length}</p>
      <p>Total Saved: ${totalSaved}</p>
      <p>Completed Goals: {completed}</p>
    </div>
  );
}

export default Overview;
