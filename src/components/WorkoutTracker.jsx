"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";

export default function WorkoutTracker({ muscle, exercise }) {
  const [weight, setWeight] = useState(0);
  const [reps, setReps] = useState(0);
  const [saving, setSaving] = useState(false);

  const saveWorkout = async () => {
    setSaving(true);

    const { error } = await supabase
      .from("workouts")
      .insert([
        {
          muscle,
          exercise,
          weight,
          reps,
        },
      ]);

    setSaving(false);

    if (error) {
      alert("Error saving workout");
      console.error(error);
    } else {
      alert("Workout saved 💪");
      setWeight(0);
      setReps(0);
    }
  };

  return (
    <div className="bg-[#1e1e1e] p-4 rounded-xl">

      <h2 className="text-lg font-semibold mb-1">{exercise}</h2>
      <p className="text-gray-400 mb-4">{muscle}</p>

      {/* WEIGHT */}
      <p className="text-sm text-gray-400 mb-2">WEIGHT (kg)</p>
      <div className="flex justify-between items-center mb-4">
        <button
          onClick={() => setWeight(Math.max(0, weight - 2.5))}
          className="w-12 h-12 bg-[#2a2a2a] rounded text-xl"
        >
          −
        </button>

        <span className="text-xl">{weight}</span>

        <button
          onClick={() => setWeight(weight + 2.5)}
          className="w-12 h-12 bg-[#2a2a2a] rounded text-xl"
        >
          +
        </button>
      </div>

      {/* REPS */}
      <p className="text-sm text-gray-400 mb-2">REPS</p>
      <div className="flex justify-between items-center mb-6">
        <button
          onClick={() => setReps(Math.max(0, reps - 1))}
          className="w-12 h-12 bg-[#2a2a2a] rounded text-xl"
        >
          −
        </button>

        <span className="text-xl">{reps}</span>

        <button
          onClick={() => setReps(reps + 1)}
          className="w-12 h-12 bg-[#2a2a2a] rounded text-xl"
        >
          +
        </button>
      </div>

      <Button
        onClick={saveWorkout}
        disabled={saving}
        className="w-full bg-green-600"
      >
        {saving ? "Saving..." : "Save Workout"}
      </Button>
    </div>
  );
}
