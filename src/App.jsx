import React, { useEffect, useState } from "react";
import GoalList from "./components/GoalList";
import GoalForm from "./components/GoalForm";
import DepositForm from "./components/DepositForm";
import Overview from "./components/Overview";

function App() {
  const [goals, setGoals] = useState([]);

  // Fetch goals from JSON-server
  useEffect(() => {
    fetch("http://localhost:3000/goals")
      .then((res) => res.json())
      .then((data) => setGoals(data));
  }, []);

  // Add new goal
  const addGoal = async (goal) => {
    const res = await fetch("http://localhost:3000/goals", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(goal),
    });
    const newGoal = await res.json();
    setGoals([...goals, newGoal]);
  };

  
  const updateGoal = async (id, updates) => {
    const res = await fetch(`http://localhost:3000/goals/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updates),
    });
    const updated = await res.json();
    setGoals(goals.map((g) => (g.id === id ? updated : g)));
  };

  
  const deleteGoal = async (id) => {
    await fetch(`http://localhost:3000/goals/${id}`, { method: "DELETE" });
    setGoals(goals.filter((g) => g.id !== id));
  };

  return (
    <div className="container">
      <h1>💰 SMART Goal Planner</h1>
      <Overview goals={goals} />
      <GoalForm onAdd={addGoal} />
      <DepositForm goals={goals} onDeposit={updateGoal} />
      <GoalList goals={goals} onUpdate={updateGoal} onDelete={deleteGoal} />
    </div>
  );
}

export default App;
