"use client";

import React, { useState } from "react";
import { ArrowLeftRight } from "lucide-react";
import type { Dictionary } from "@/dictionaries/get-dictionary";

type Category = "weight" | "volume" | "temp";

const WEIGHT_TO_GRAMS: Record<string, number> = {
  g: 1,
  kg: 1000,
  oz: 28.3495,
  lb: 453.592,
};

const VOLUME_TO_ML: Record<string, number> = {
  ml: 1,
  L: 1000,
  "US cup": 236.588,
  tbsp: 14.7868,
  tsp: 4.92892,
  "fl oz": 29.5735,
};

function formatResult(val: number): string {
  if (!isFinite(val) || isNaN(val)) return "0";
  if (Math.abs(val) >= 100) return Number(val.toFixed(1)).toString();
  return Number(val.toFixed(2)).toString();
}

export default function MeasurementConverter({ dict }: { dict: Dictionary }) {
  const [category, setCategory] = useState<Category>("weight");
  const [value, setValue] = useState<string>("100");
  const [fromUnit, setFromUnit] = useState<string>("g");
  const [toUnit, setToUnit] = useState<string>("oz");

  const handleCategoryChange = (cat: Category) => {
    setCategory(cat);
    if (cat === "weight") {
      setValue("100");
      setFromUnit("g");
      setToUnit("oz");
    } else if (cat === "volume") {
      setValue("1");
      setFromUnit("US cup");
      setToUnit("ml");
    } else {
      setValue("180");
      setFromUnit("°C");
      setToUnit("°F");
    }
  };

  const handleSwap = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
  };

  const num = parseFloat(value);
  let converted = 0;

  if (!isNaN(num)) {
    if (category === "weight") {
      const inGrams = num * (WEIGHT_TO_GRAMS[fromUnit] || 1);
      converted = inGrams / (WEIGHT_TO_GRAMS[toUnit] || 1);
    } else if (category === "volume") {
      const inMl = num * (VOLUME_TO_ML[fromUnit] || 1);
      converted = inMl / (VOLUME_TO_ML[toUnit] || 1);
    } else {
      if (fromUnit === toUnit) {
        converted = num;
      } else if (fromUnit === "°C" && toUnit === "°F") {
        converted = (num * 9) / 5 + 32;
      } else {
        converted = ((num - 32) * 5) / 9;
      }
    }
  }

  const unitOptions =
    category === "weight"
      ? Object.keys(WEIGHT_TO_GRAMS)
      : category === "volume"
      ? Object.keys(VOLUME_TO_ML)
      : ["°C", "°F"];

  // Approximate French Thermostat (Th. = °C / 30)
  const tempInC =
    category === "temp" && !isNaN(num)
      ? fromUnit === "°C"
        ? num
        : ((num - 32) * 5) / 9
      : null;
  const thermostat =
    tempInC !== null && tempInC >= 30 ? Math.round(tempInC / 30) : null;

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-sm border border-stone-200 p-6 md:p-8 space-y-6">
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2">
          {(["weight", "volume", "temp"] as Category[]).map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                category === cat
                  ? "bg-stone-900 text-white"
                  : "bg-stone-100 text-stone-600 hover:bg-stone-200"
              }`}
            >
              {dict.measurement.tabs[cat]}
            </button>
          ))}
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_auto_1fr] gap-4 items-end">
          <div>
            <label className="block text-xs font-medium text-stone-500 mb-1">
              {dict.measurement.value}
            </label>
            <input
              type="number"
              step="any"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-300 rounded-xl text-base font-bold"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-stone-500 mb-1">
              {dict.measurement.from}
            </label>
            <select
              value={fromUnit}
              onChange={(e) => setFromUnit(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-white border border-stone-300 rounded-xl text-sm font-medium"
            >
              {unitOptions.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={handleSwap}
            title={dict.measurement.swap}
            className="p-2.5 rounded-xl border border-stone-200 bg-stone-50 hover:bg-stone-100 text-stone-600 flex items-center justify-center transition"
          >
            <ArrowLeftRight className="w-4 h-4" />
          </button>

          <div>
            <label className="block text-xs font-medium text-stone-500 mb-1">
              {dict.measurement.to}
            </label>
            <select
              value={toUnit}
              onChange={(e) => setToUnit(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-white border border-stone-300 rounded-xl text-sm font-medium"
            >
              {unitOptions.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Result Box */}
        <div className="p-6 rounded-2xl bg-stone-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="text-xs uppercase tracking-wider text-stone-400">
              {dict.measurement.result}
            </div>
            <div className="text-3xl sm:text-4xl font-extrabold mt-1">
              {isNaN(num) ? "—" : `${formatResult(converted)} ${toUnit}`}
            </div>
          </div>

          {category === "temp" && thermostat !== null && (
            <div className="px-4 py-2 rounded-xl bg-stone-800 border border-stone-700 text-sm">
              <span className="text-stone-400 text-xs block">
                {dict.measurement.tempNote}
              </span>
              <span className="font-bold text-amber-400">Th. {thermostat}</span>
            </div>
          )}
        </div>
      </div>

      {/* Quick Reference Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-stone-200 p-6">
        <h2 className="font-bold text-stone-800 mb-3 text-sm uppercase tracking-wide">
          {dict.measurement.quickRefTitle}
        </h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-stone-600">
          {dict.measurement.quickRefItems.map((line, i) => (
            <li key={i} className="flex items-center gap-2">
              <span className="text-amber-500">•</span>
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
