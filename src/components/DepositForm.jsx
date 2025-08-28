import React, { useState } from "react";

function DepositForm({ goals, onDeposit }) {
  const [goalId, setGoalId] = useState("");
  const [amount, setAmount] = useState("");

  const handleDeposit = (e) => {
    e.preventDefault();
    const goal = goals.find((g) => g.id === goalId);
    if (!goal) return;
    const newAmount = Number(goal.savedAmount) + Number(amount);
    onDeposit(goalId, { savedAmount: newAmount });
    setAmount("");
    setGoalId("");
  };

  return (
    <form onSubmit={handleDeposit}>
      <h2>Make a Deposit</h2>
      <select value={goalId} onChange={(e) => setGoalId(e.target.value)} required>
        <option value="">Select Goal</option>
        {goals.map((g) => (
          <option key={g.id} value={g.id}>
            {g.name}
          </option>
        ))}
      </select>
      <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Deposit Amount" required />
      <button type="submit">Deposit</button>
    </form>
  );
}

export default DepositForm;
