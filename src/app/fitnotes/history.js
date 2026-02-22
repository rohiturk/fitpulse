"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function HistoryTab() {
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWorkouts = async () => {
      const { data, error } = await supabase
        .from("workouts")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error) {
        setWorkouts(data);
      }

      setLoading(false);
    };

    fetchWorkouts();
  }, []);

  if (loading) {
    return <p className="text-gray-400">Loading...</p>;
  }

  if (workouts.length === 0) {
    return <p className="text-gray-400">No workouts yet</p>;
  }

  return (
    <div className="space-y-3">
      {workouts.map((w) => (
        <div
          key={w.id}
          className="bg-[#1e1e1e] p-3 rounded-lg"
        >
          <p className="font-medium">{w.exercise}</p>
          <p className="text-sm text-gray-400">
            {w.muscle} • {w.weight}kg × {w.reps}
          </p>
          <p className="text-xs text-gray-500">
            {new Date(w.created_at).toLocaleString()}
          </p>
        </div>
      ))}
    </div>
  );
}
