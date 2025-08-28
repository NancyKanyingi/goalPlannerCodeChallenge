import React, { useState } from "react";
import ProgressBar from "./Progress";

function GoalItem({ goal, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(goal);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    onUpdate(goal.id, form);
    setEditing(false);
  };

  const progress = (goal.savedAmount / goal.targetAmount) * 100;
  const remaining = goal.targetAmount - goal.savedAmount;
  const daysLeft =
    Math.ceil((new Date(goal.deadline) - new Date()) / (1000 * 60 * 60 * 24));

  return (
    <div>
      {editing ? (
        <>
          <input name="name" value={form.name} onChange={handleChange} />
          <input name="targetAmount" type="number" value={form.targetAmount} onChange={handleChange} />
          <input name="category" value={form.category} onChange={handleChange} />
          <input name="deadline" type="date" value={form.deadline} onChange={handleChange} />
          <button onClick={handleSave}>Save</button>
        </>
      ) : (
        <>
          <h3>{goal.name}</h3>
          <p>Category: {goal.category}</p>
          <p>Target: ${goal.targetAmount}</p>
          <p>Saved: ${goal.savedAmount}</p>
          <p>Remaining: ${remaining}</p>
          <p>
            Deadline: {goal.deadline} ({daysLeft} days left)
          </p>
          {daysLeft < 0 && <p style={{ color: "red" }}>⚠ Overdue</p>}
          {daysLeft <= 30 && daysLeft > 0 && <p style={{ color: "orange" }}>⚠ Deadline approaching</p>}
          <ProgressBar progress={progress} />
          <button onClick={() => setEditing(true)}>Edit</button>
          <button onClick={() => onDelete(goal.id)}>Delete</button>
        </>
      )}
    </div>
  );
}

export default GoalItem;
