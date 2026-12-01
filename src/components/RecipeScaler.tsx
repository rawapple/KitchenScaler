"use client";

import React, { useEffect, useState } from "react";
import { Printer, Plus, Trash2, Eraser, BookOpen } from "lucide-react";
import type { Dictionary, Locale } from "@/dictionaries/get-dictionary";
import { PRESET_RECIPES, type PresetRecipe } from "@/data/preset-recipes";

interface Ingredient {
  id: string;
  name: string;
  amount: number | string;
  unit: string;
}

const UNITS = ["g", "kg", "ml", "L", "oz", "lb", "cup", "tbsp", "tsp", "pcs"];

function createEmptyIngredients(): Ingredient[] {
  return [
    { id: "empty-1", name: "", amount: "", unit: "g" },
    { id: "empty-2", name: "", amount: "", unit: "g" },
    { id: "empty-3", name: "", amount: "", unit: "g" },
  ];
}

function formatNumber(val: number): string {
  if (!isFinite(val) || isNaN(val)) return "0";
  if (val >= 100) return Math.round(val).toString();
  if (val >= 10) return Number(val.toFixed(1)).toString();
  return Number(val.toFixed(2)).toString();
}

export default function RecipeScaler({
  dict,
  lang,
}: {
  dict: Dictionary;
  lang: Locale;
}) {
  const [selectedPresetId, setSelectedPresetId] = useState<string | null>(null);
  const [recipeName, setRecipeName] = useState<string>("");
  const [scaleMode, setScaleMode] = useState<"servings" | "multiplier">(
    "servings"
  );
  const [origServings, setOrigServings] = useState<number>(4);
  const [targetServings, setTargetServings] = useState<number>(4);
  const [customMultiplier, setCustomMultiplier] = useState<number>(1);
  const [ingredients, setIngredients] = useState<Ingredient[]>(
    createEmptyIngredients
  );

  // Read ?multiplier= from URL if redirected from Pan Converter
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const mult = params.get("multiplier");
    if (mult) {
      const parsed = parseFloat(mult);
      if (!isNaN(parsed) && parsed > 0) {
        setScaleMode("multiplier");
        setCustomMultiplier(parsed);
      }
    }
  }, []);

  const activeMultiplier =
    scaleMode === "servings"
      ? origServings > 0
        ? targetServings / origServings
        : 1
      : customMultiplier || 1;

  const handleLoadPreset = (preset: PresetRecipe) => {
    setSelectedPresetId(preset.id);
    setRecipeName(preset.name[lang]);
    setScaleMode("servings");
    setOrigServings(preset.servings);
    setTargetServings(preset.servings);
    setCustomMultiplier(1);
    setIngredients(
      preset.ingredients.map((item, idx) => ({
        id: `${preset.id}-${idx}-${Date.now()}`,
        name: item.name[lang],
        amount: item.amount,
        unit: item.unit,
      }))
    );
  };

  const handleAddIngredient = () => {
    setIngredients((prev) => [
      ...prev,
      { id: crypto.randomUUID(), name: "", amount: "", unit: "g" },
    ]);
  };

  const handleUpdateIngredient = (
    id: string,
    field: keyof Ingredient,
    value: string
  ) => {
    setIngredients((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const handleRemoveIngredient = (id: string) => {
    setIngredients((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClear = () => {
    setSelectedPresetId(null);
    setRecipeName("");
    setScaleMode("servings");
    setOrigServings(4);
    setTargetServings(4);
    setCustomMultiplier(1);
    setIngredients(createEmptyIngredients());
  };

  return (
    <div className="space-y-6">
      {/* Preset Recipes Bar */}
      <div className="no-print bg-white rounded-2xl shadow-sm border border-stone-200 p-5">
        <div className="flex items-center gap-2 mb-1.5">
          <BookOpen className="w-4 h-4 text-amber-600" />
          <h2 className="text-sm font-bold text-stone-800">
            {dict.recipe.presetsTitle}
          </h2>
        </div>
        <p className="text-xs text-stone-500 mb-3">{dict.recipe.presetsHint}</p>
        <div className="flex flex-wrap gap-2">
          {PRESET_RECIPES.map((preset) => {
            const isSelected = selectedPresetId === preset.id;
            return (
              <button
                key={preset.id}
                onClick={() => handleLoadPreset(preset)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${
                  isSelected
                    ? "bg-amber-100 border-amber-400 text-stone-900"
                    : "bg-stone-50 border-stone-200 text-stone-700 hover:bg-stone-100"
                }`}
              >
                🥧 {preset.name[lang]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Scaler Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-stone-200 p-6 md:p-8 space-y-6">
        {/* Print-only Header */}
        <div className="hidden print-only border-b-2 border-stone-900 pb-4 mb-6">
          <div className="text-xs uppercase tracking-widest text-stone-500">
            {dict.recipe.prepSheetTitle} — {dict.brand}
          </div>
          <h1 className="text-2xl font-bold mt-1">
            {recipeName.trim() || dict.recipe.untitledRecipe}
          </h1>
          <div className="text-sm text-stone-600 mt-1">
            {dict.recipe.scaleFactor}:{" "}
            <strong>{formatNumber(activeMultiplier)}x</strong>
            {scaleMode === "servings" &&
              ` (${origServings} → ${targetServings})`}
          </div>
        </div>

        {/* Controls */}
        <div className="no-print space-y-4">
          <input
            type="text"
            value={recipeName}
            onChange={(e) => setRecipeName(e.target.value)}
            placeholder={dict.recipe.recipeNamePlaceholder}
            className="w-full text-xl font-bold px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-900"
          />

          <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-stone-50 rounded-xl border border-stone-200">
            <div className="inline-flex rounded-lg border border-stone-200 p-1 bg-white">
              <button
                onClick={() => setScaleMode("servings")}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition ${
                  scaleMode === "servings"
                    ? "bg-stone-900 text-white"
                    : "text-stone-600"
                }`}
              >
                {dict.recipe.modeServings}
              </button>
              <button
                onClick={() => setScaleMode("multiplier")}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition ${
                  scaleMode === "multiplier"
                    ? "bg-stone-900 text-white"
                    : "text-stone-600"
                }`}
              >
                {dict.recipe.modeMultiplier}
              </button>
            </div>

            {scaleMode === "servings" ? (
              <div className="flex items-center gap-3">
                <div>
                  <label className="block text-[11px] text-stone-500">
                    {dict.recipe.origServings}
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={origServings}
                    onChange={(e) =>
                      setOrigServings(parseFloat(e.target.value) || 1)
                    }
                    className="w-20 px-2.5 py-1.5 bg-white border border-stone-300 rounded-lg text-sm font-semibold"
                  />
                </div>
                <span className="text-stone-400 mt-4">→</span>
                <div>
                  <label className="block text-[11px] text-stone-500">
                    {dict.recipe.targetServings}
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={targetServings}
                    onChange={(e) =>
                      setTargetServings(parseFloat(e.target.value) || 1)
                    }
                    className="w-20 px-2.5 py-1.5 bg-white border border-amber-400 rounded-lg text-sm font-bold"
                  />
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <label className="text-xs font-medium text-stone-600">
                  {dict.recipe.multiplier}:
                </label>
                <input
                  type="number"
                  min="0.1"
                  step="0.1"
                  value={customMultiplier}
                  onChange={(e) =>
                    setCustomMultiplier(parseFloat(e.target.value) || 0)
                  }
                  className="w-24 px-2.5 py-1.5 bg-white border border-amber-400 rounded-lg text-sm font-bold"
                />
                <span className="text-sm font-bold text-stone-500">x</span>
              </div>
            )}

            <div className="text-sm font-semibold text-stone-700 bg-amber-100 px-3 py-1.5 rounded-lg">
              {formatNumber(activeMultiplier)}x
            </div>
          </div>
        </div>

        {/* Ingredients Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-stone-200 text-xs uppercase text-stone-500">
                <th className="py-2 pr-2 w-8 hidden print-only">✓</th>
                <th className="py-2 pr-3">{dict.recipe.colName}</th>
                <th className="py-2 px-2 w-24 no-print">
                  {dict.recipe.colOrig}
                </th>
                <th className="py-2 px-2 w-24 no-print">
                  {dict.recipe.colUnit}
                </th>
                <th className="py-2 pl-3 text-right">{dict.recipe.colNew}</th>
                <th className="py-2 pl-2 w-8 no-print"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {ingredients.map((item) => {
                const hasAmount =
                  item.amount !== "" &&
                  !isNaN(parseFloat(String(item.amount)));
                const scaled = hasAmount
                  ? parseFloat(String(item.amount)) * activeMultiplier
                  : 0;
                const isEmptyRow = !item.name.trim() && !hasAmount;

                return (
                  <tr
                    key={item.id}
                    className={`group ${isEmptyRow ? "no-print" : ""}`}
                  >
                    <td className="py-2.5 pr-2 hidden print-only">
                      <span className="inline-block w-4 h-4 border border-stone-400 rounded-sm"></span>
                    </td>
                    <td className="py-2 pr-3">
                      <input
                        type="text"
                        value={item.name}
                        onChange={(e) =>
                          handleUpdateIngredient(
                            item.id,
                            "name",
                            e.target.value
                          )
                        }
                        placeholder={dict.recipe.ingredientPlaceholder}
                        className="w-full px-2 py-1 bg-transparent border border-transparent hover:border-stone-200 focus:border-stone-400 focus:bg-white rounded text-sm font-medium placeholder:text-stone-300 focus:outline-none"
                      />
                    </td>
                    <td className="py-2 px-2 no-print">
                      <input
                        type="number"
                        step="any"
                        value={item.amount}
                        placeholder={dict.recipe.amountPlaceholder}
                        onChange={(e) =>
                          handleUpdateIngredient(
                            item.id,
                            "amount",
                            e.target.value
                          )
                        }
                        className="w-full px-2 py-1 bg-stone-50 border border-stone-200 rounded text-sm placeholder:text-stone-300"
                      />
                    </td>
                    <td className="py-2 px-2 no-print">
                      <select
                        value={item.unit}
                        onChange={(e) =>
                          handleUpdateIngredient(
                            item.id,
                            "unit",
                            e.target.value
                          )
                        }
                        className="w-full px-1.5 py-1 bg-stone-50 border border-stone-200 rounded text-sm"
                      >
                        {UNITS.map((u) => (
                          <option key={u} value={u}>
                            {u}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-2 pl-3 text-right font-bold text-stone-900 whitespace-nowrap">
                      {hasAmount ? (
                        <>
                          {formatNumber(scaled)}{" "}
                          <span className="text-stone-500 font-normal text-xs">
                            {item.unit}
                          </span>
                        </>
                      ) : (
                        <span className="text-stone-300 font-normal">—</span>
                      )}
                    </td>
                    <td className="py-2 pl-2 text-right no-print">
                      <button
                        onClick={() => handleRemoveIngredient(item.id)}
                        className="text-stone-300 hover:text-red-500 transition"
                        aria-label="Remove"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Action Buttons */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-stone-100">
          <div className="flex gap-2">
            <button
              onClick={handleAddIngredient}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-xl transition"
            >
              <Plus className="w-4 h-4" />
              {dict.recipe.addIngredient}
            </button>
            <button
              onClick={handleClear}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-stone-500 hover:text-stone-800 transition"
            >
              <Eraser className="w-4 h-4" />
              {dict.recipe.clearBtn}
            </button>
          </div>

          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-stone-900 hover:bg-stone-800 text-white font-semibold text-sm rounded-xl shadow-sm transition"
          >
            <Printer className="w-4 h-4" />
            {dict.recipe.printBtn}
          </button>
        </div>
      </div>
    </div>
  );
}
