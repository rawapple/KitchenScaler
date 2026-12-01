"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Dictionary, Locale } from "@/dictionaries/get-dictionary";

type Shape = "round" | "square" | "rect";
type PanUnit = "cm" | "in";

function calcArea(shape: Shape, d1: number, d2: number): number {
  if (shape === "round") {
    const r = d1 / 2;
    return Math.PI * r * r;
  }
  if (shape === "square") {
    return d1 * d1;
  }
  return d1 * d2;
}

function formatNumber(val: number): string {
  if (!isFinite(val) || isNaN(val)) return "0";
  if (val >= 100) return Math.round(val).toString();
  if (val >= 10) return Number(val.toFixed(1)).toString();
  return Number(val.toFixed(2)).toString();
}

export default function PanConverter({
  dict,
  lang,
}: {
  dict: Dictionary;
  lang: Locale;
}) {
  const [panUnit, setPanUnit] = useState<PanUnit>("cm");
  const [origShape, setOrigShape] = useState<Shape>("round");
  const [origD1, setOrigD1] = useState<number>(20);
  const [origD2, setOrigD2] = useState<number>(20);

  const [targetShape, setTargetShape] = useState<Shape>("round");
  const [targetD1, setTargetD1] = useState<number>(24);
  const [targetD2, setTargetD2] = useState<number>(24);

  const origArea = calcArea(origShape, origD1 || 0, origD2 || 0);
  const targetArea = calcArea(targetShape, targetD1 || 0, targetD2 || 0);
  const panMultiplier = origArea > 0 ? targetArea / origArea : 1;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-stone-200 p-6 md:p-8 space-y-6">
      <div className="flex justify-end">
        <div className="inline-flex rounded-lg border border-stone-200 p-1 bg-stone-50">
          {(["cm", "in"] as PanUnit[]).map((u) => (
            <button
              key={u}
              onClick={() => setPanUnit(u)}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition ${
                panUnit === u
                  ? "bg-white text-stone-900 shadow-sm"
                  : "text-stone-500 hover:text-stone-900"
              }`}
            >
              {u}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Original Pan */}
        <div className="p-5 rounded-xl bg-stone-50 border border-stone-200 space-y-4">
          <h2 className="font-bold text-stone-800">{dict.pan.original}</h2>
          <div>
            <label className="block text-xs font-medium text-stone-500 mb-1">
              {dict.pan.shape}
            </label>
            <select
              value={origShape}
              onChange={(e) => setOrigShape(e.target.value as Shape)}
              className="w-full px-3 py-2 bg-white border border-stone-300 rounded-lg text-sm"
            >
              <option value="round">{dict.pan.shapes.round}</option>
              <option value="square">{dict.pan.shapes.square}</option>
              <option value="rect">{dict.pan.shapes.rect}</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-stone-500 mb-1">
                {origShape === "round"
                  ? dict.pan.diameter
                  : origShape === "square"
                  ? dict.pan.side
                  : dict.pan.length}{" "}
                ({panUnit})
              </label>
              <input
                type="number"
                min="1"
                step="0.5"
                value={origD1}
                onChange={(e) => setOrigD1(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 bg-white border border-stone-300 rounded-lg text-sm"
              />
            </div>
            {origShape === "rect" && (
              <div>
                <label className="block text-xs font-medium text-stone-500 mb-1">
                  {dict.pan.width} ({panUnit})
                </label>
                <input
                  type="number"
                  min="1"
                  step="0.5"
                  value={origD2}
                  onChange={(e) => setOrigD2(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 bg-white border border-stone-300 rounded-lg text-sm"
                />
              </div>
            )}
          </div>
        </div>

        {/* Target Pan */}
        <div className="p-5 rounded-xl bg-amber-50/60 border border-amber-200 space-y-4">
          <h2 className="font-bold text-stone-800">{dict.pan.target}</h2>
          <div>
            <label className="block text-xs font-medium text-stone-500 mb-1">
              {dict.pan.shape}
            </label>
            <select
              value={targetShape}
              onChange={(e) => setTargetShape(e.target.value as Shape)}
              className="w-full px-3 py-2 bg-white border border-stone-300 rounded-lg text-sm"
            >
              <option value="round">{dict.pan.shapes.round}</option>
              <option value="square">{dict.pan.shapes.square}</option>
              <option value="rect">{dict.pan.shapes.rect}</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-stone-500 mb-1">
                {targetShape === "round"
                  ? dict.pan.diameter
                  : targetShape === "square"
                  ? dict.pan.side
                  : dict.pan.length}{" "}
                ({panUnit})
              </label>
              <input
                type="number"
                min="1"
                step="0.5"
                value={targetD1}
                onChange={(e) => setTargetD1(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 bg-white border border-stone-300 rounded-lg text-sm"
              />
            </div>
            {targetShape === "rect" && (
              <div>
                <label className="block text-xs font-medium text-stone-500 mb-1">
                  {dict.pan.width} ({panUnit})
                </label>
                <input
                  type="number"
                  min="1"
                  step="0.5"
                  value={targetD2}
                  onChange={(e) => setTargetD2(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 bg-white border border-stone-300 rounded-lg text-sm"
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Result Banner */}
      <div className="p-6 rounded-2xl bg-stone-900 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="text-xs uppercase tracking-wider text-stone-400">
            {dict.pan.resultTitle}
          </div>
          <div className="text-4xl font-extrabold mt-1">
            {formatNumber(panMultiplier)}x
          </div>
        </div>
        <Link
          href={`/${lang}/recipe-scaler?multiplier=${panMultiplier.toFixed(2)}`}
          className="inline-flex items-center gap-2 px-5 py-3 bg-amber-400 hover:bg-amber-300 text-stone-900 font-bold rounded-xl text-sm transition"
        >
          {dict.pan.applyBtn}
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Baking Tip */}
      <div className="p-4 rounded-xl bg-stone-100 text-stone-700 text-sm leading-relaxed">
        💡{" "}
        {Math.abs(panMultiplier - 1) < 0.05
          ? dict.pan.tipSame
          : panMultiplier > 1
          ? dict.pan.tipLarger
          : dict.pan.tipSmaller}
      </div>
    </div>
  );
}
