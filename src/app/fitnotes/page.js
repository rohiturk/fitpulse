"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

/* ================= DATA ================= */

const exerciseCategories = [
  "Abs",
  "Back",
  "Biceps",
  "Cardio",
  "Chest",
  "Legs",
  "Shoulders",
  "Triceps",
];

const exercisesByCategory = {
  Abs: ["Crunches", "Plank", "Leg Raises", "Sit Ups", "Russian Twist"],
  Back: ["Pull Ups", "Deadlift", "Lat Pulldown", "Seated Row", "T-Bar Row"],
  Biceps: ["Barbell Curl", "Dumbbell Curl", "Hammer Curl", "Preacher Curl", "Cable Curl"],
  Cardio: ["Running", "Cycling", "Skipping", "Rowing", "Treadmill"],
  Chest: ["Bench Press", "Incline Press", "Push Ups", "Chest Fly", "Decline Press"],
  Legs: ["Squats", "Leg Press", "Lunges", "Leg Extension", "Leg Curl"],
  Shoulders: ["Overhead Press", "Lateral Raise", "Front Raise", "Arnold Press", "Shrugs"],
  Triceps: ["Dips", "Pushdown", "Skull Crushers", "Overhead Extension", "Close-Grip Press"],
};

/* ================= COMPONENT ================= */

export default function FitNotesPage() {
  const [showModal, setShowModal] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedExercise, setSelectedExercise] = useState(null);

  const [weight, setWeight] = useState("");
  const [reps, setReps] = useState("");

  const [sets, setSets] = useState([]);
  const [history, setHistory] = useState([]);

  /* ================= FETCH HISTORY ================= */

  useEffect(() => {
    fetchHistory();
  }, []);

  async function fetchHistory() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { data } = await supabase
      .from("workouts")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (data) setHistory(data);
  }

  /* ================= SAVE WORKOUT ================= */

  async function saveWorkout() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return alert("Login first");

    const workout = {
      user_id: user.id,
      muscle: selectedCategory,
      exercise: selectedExercise,
      weight: Number(weight),
      reps: Number(reps),
    };

    const { data, error } = await supabase
      .from("workouts")
      .insert([workout])
      .select()
      .single();

    if (error) return alert("Error saving ❌");

    setSets((prev) => [data, ...prev]);
    setHistory((prev) => [data, ...prev]);

    setWeight("");
    setReps("");
  }

  /* ================= GROUP HISTORY ================= */

  const groupedHistory = history.reduce((acc, item) => {
    const date = new Date(item.created_at).toDateString();
    if (!acc[date]) acc[date] = [];
    acc[date].push(item);
    return acc;
  }, {});

  /* ================= UI ================= */

  return (
    <div className="p-6 min-h-screen bg-gradient-to-b from-[#050816] to-black text-white">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">FitNotes</h1>

        <button
          onClick={() => setShowHistory(!showHistory)}
          className={`px-3 py-1 rounded text-xl ${
            showHistory ? "bg-blue-500" : "bg-gray-800"
          }`}
        >
          📜
        </button>
      </div>

      <button
        onClick={() => setShowModal(true)}
        className="bg-purple-500 px-4 py-2 rounded"
      >
        Add Workout
      </button>

      {/* TRACK */}
      {!showHistory && sets.length > 0 && (
        <div className="mt-6">
          <h2 className="font-semibold mb-2">TRACK</h2>
          {sets.map((s, i) => (
            <div key={i} className="bg-gray-800 p-3 rounded mb-2 flex justify-between">
              <span>{s.exercise}</span>
              <span>{s.weight} kg • {s.reps} reps</span>
            </div>
          ))}
        </div>
      )}

      {/* HISTORY */}
      {showHistory && (
        <div className="mt-6">
          <h2 className="font-semibold mb-2">HISTORY</h2>
          {Object.keys(groupedHistory).map((date) => (
            <div key={date} className="mb-4">
              <p className="text-gray-400 text-sm mb-2">{date}</p>
              {groupedHistory[date].map((h, i) => (
                <div key={i} className="bg-gray-800 p-3 rounded mb-2 flex justify-between">
                  <span>{h.exercise}</span>
                  <span>{h.weight} kg • {h.reps} reps</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-[#0b0f1a] w-[90%] max-w-md rounded-lg p-5">

            <h2 className="font-bold mb-4">
              {selectedExercise || selectedCategory || "All Exercises"}
            </h2>

            {!selectedCategory &&
              exerciseCategories.map((c) => (
                <div
                  key={c}
                  onClick={() => setSelectedCategory(c)}
                  className="bg-gray-800 p-3 mb-2 rounded cursor-pointer"
                >
                  {c}
                </div>
              ))}

            {selectedCategory && !selectedExercise &&
              exercisesByCategory[selectedCategory].map((e) => (
                <div
                  key={e}
                  onClick={() => setSelectedExercise(e)}
                  className="bg-gray-800 p-3 mb-2 rounded cursor-pointer"
                >
                  {e}
                </div>
              ))}

            {selectedExercise && (
              <>
                {/* WEIGHT */}
                <div className="mt-4">
                  <p className="text-sm text-gray-400 mb-1">WEIGHT (kg)</p>
                  <div className="flex items-center justify-between bg-gray-800 rounded px-3 py-2">
                    <button onClick={() => setWeight(Math.max(0, Number(weight || 0) - 2))}>−</button>
                    <input
                      type="number"
                      value={weight}
                      onChange={(e) => setWeight(e.target.value)}
                      className="w-20 text-center bg-transparent outline-none"
                    />
                    <button onClick={() => setWeight(Number(weight || 0) + 2)}>+</button>
                  </div>
                </div>

                {/* REPS */}
                <div className="mt-3">
                  <p className="text-sm text-gray-400 mb-1">REPS</p>
                  <div className="flex items-center justify-between bg-gray-800 rounded px-3 py-2">
                    <button onClick={() => setReps(Math.max(0, Number(reps || 0) - 1))}>−</button>
                    <input
                      type="number"
                      value={reps}
                      onChange={(e) => setReps(e.target.value)}
                      className="w-20 text-center bg-transparent outline-none"
                    />
                    <button onClick={() => setReps(Number(reps || 0) + 1)}>+</button>
                  </div>
                </div>

                <div className="flex gap-3 mt-4">
                  <button
                    onClick={saveWorkout}
                    className="flex-1 bg-green-500 py-2 rounded"
                  >
                    SAVE
                  </button>
                  <button
                    onClick={() => setShowModal(false)}
                    className="flex-1 bg-blue-500 py-2 rounded"
                  >
                    CLOSE
                  </button>
                </div>
              </>
            )}

          </div>
        </div>
      )}
    </div>
  );
}
