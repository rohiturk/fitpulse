"use client";
import { useState } from "react";

export default function BMICalculatorPage() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState("");

  const calculateBMI = () => {
    if (!height || !weight) return;

    const h = height / 100;
    const value = (weight / (h * h)).toFixed(1);
    setBmi(value);

    if (value < 18.5) setCategory("Underweight");
    else if (value < 24.9) setCategory("Normal");
    else if (value < 29.9) setCategory("Overweight");
    else setCategory("Obese");
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white flex flex-col items-center px-6 py-20">

      {/* TITLE */}
      <h1 className="text-4xl font-extrabold mb-3">
        Calculate Your <span className="text-[#7C3AED]">BMI</span>
      </h1>
      <p className="text-gray-400 mb-10 text-center max-w-xl">
        Body Mass Index (BMI) helps you understand whether your weight is healthy
        for your height.
      </p>

      {/* MAIN CARD */}
      <div className="w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-xl">

        <h2 className="text-xl font-semibold mb-6 text-center">
          BMI Calculator
        </h2>

        {/* HEIGHT */}
        <div className="mb-4">
          <label className="text-sm text-gray-300">Height (cm)</label>
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            placeholder="Enter height in cm"
            className="mt-2 w-full rounded-xl bg-[#020617] border border-white/10 px-4 py-3 focus:outline-none focus:border-[#7C3AED]"
          />
        </div>

        {/* WEIGHT */}
        <div className="mb-6">
          <label className="text-sm text-gray-300">Weight (kg)</label>
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="Enter weight in kg"
            className="mt-2 w-full rounded-xl bg-[#020617] border border-white/10 px-4 py-3 focus:outline-none focus:border-[#7C3AED]"
          />
        </div>

        <button
          onClick={calculateBMI}
          className="w-full bg-[#7C3AED] hover:bg-[#6D28D9] transition py-3 rounded-xl font-semibold shadow-lg shadow-purple-900/40"
        >
          Calculate BMI
        </button>

        {/* RESULT */}
        {bmi && (
          <div className="mt-6 text-center bg-[#020617] border border-white/10 rounded-2xl p-4">
            <p className="text-gray-400 text-sm">Your BMI</p>
            <h3 className="text-4xl font-bold text-[#7C3AED]">{bmi}</h3>
            <p className="mt-2 text-lg">{category}</p>
          </div>
        )}
      </div>

      {/* BMI CATEGORIES */}
      <div className="w-full max-w-md mt-8 bg-white/5 border border-white/10 rounded-2xl p-6">
        <h3 className="text-lg font-semibold mb-4 text-center">
          BMI Categories
        </h3>

        <div className="flex justify-between text-xs text-gray-300 mb-2">
          <span>Underweight</span>
          <span>Normal</span>
          <span>Overweight</span>
          <span>Obese</span>
        </div>

        <div className="h-2 rounded-full overflow-hidden flex">
          <div className="w-1/4 bg-blue-400"></div>
          <div className="w-1/4 bg-green-400"></div>
          <div className="w-1/4 bg-yellow-400"></div>
          <div className="w-1/4 bg-red-500"></div>
        </div>

        <div className="mt-3 flex justify-between text-xs text-gray-400">
          <span>&lt; 18.5</span>
          <span>18.5 – 24.9</span>
          <span>25 – 29.9</span>
          <span>30+</span>
        </div>
      </div>

    </div>
  );
}
