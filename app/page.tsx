"use client";
import { useState } from "react";

export default function Home() {
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (key: string, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const buildPrompt = () => {
    const {
      name = "Anonymous",
      currentRole = "Professional",
      background = "Various experiences",
      biggestChallenge = "Finding purpose",
      aspiredImpact = "Positive contribution",
      values = "Still discovering",
      tone = "Warm & personal",
    } = formData;
    return `You are a professional life coach and values strategist. Craft a deeply personal mission statement and values framework.

Persona:
- Name: ${name}
- Current Role / Life Stage: ${currentRole}
- Background: ${background}
- Biggest Current Challenge: ${biggestChallenge}
- Desired World Impact: ${aspiredImpact}
- Existing Values: ${values}
- Tone: ${tone}

Provide as elegant, thoughtful markdown:

## 🎯 Personal Mission Statement
(1-3 powerful, action-oriented sentences. Make it memorable and authentic. Avoid generic platitudes.)

## 💎 Core Values (5-8)
For each value provide:
- **Value Name**: A one-word or short phrase
- **Definition**: What this value truly means to you
- **In Practice**: A specific example of how this shows up in your daily life

## ⚙️ Operating Principles (3-5)
Daily or weekly habits/behaviors that are non-negotiable because of your values.

## 🌟 North Star Statements
Separate statements for:
- Career / Professional life
- Personal / Family life

## 📋 Quarterly Review Checklist
(A checklist to evaluate whether you are living aligned with your mission — 5-7 questions)

## 🚫 The Avoid List
(Behaviors, environments, or commitments that directly contradict your values and should be declined)

Make this deeply personal and authentic. Write in the voice of ${name}.`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: buildPrompt() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result || data.content || JSON.stringify(data, null, 2));
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen px-4 py-12 flex flex-col items-center">
      <div className="w-full max-w-2xl">
        <header className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-cyan-900/40 border border-cyan-700/40 mb-4">
            <svg className="w-8 h-8 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
            </svg>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">AI Personal Mission & Values Statement Generator</h1>
          <p className="text-gray-400 text-sm">Craft a powerful personal mission statement & values framework</p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-4 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Your Name (optional)</label>
              <input type="text" placeholder="e.g. Alex" className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500" onChange={(e) => handleChange("name", e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Current Role / Life Stage</label>
              <select required className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500" onChange={(e) => handleChange("currentRole", e.target.value)}>
                <option>Student</option><option>Early Career</option>
                <option>Mid-Career Professional</option><option>Senior Leader / Executive</option>
                <option>Entrepreneur / Founder</option><option>Career Transition</option>
                <option>Retired / Semi-Retired</option><option>Creative / Artist</option>
                <option>Parent / Caregiver</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Background / Industry</label>
            <input type="text" placeholder="e.g. Software engineering, 8 years in healthcare" className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500" onChange={(e) => handleChange("background", e.target.value)} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Biggest Current Challenge</label>
              <select className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500" onChange={(e) => handleChange("biggestChallenge", e.target.value)}>
                <option>Work-life balance</option><option>Career direction / purpose</option>
                <option>Leadership effectiveness</option><option>Creative blocks / motivation</option>
                <option>Relationship building</option><option>Health & wellness consistency</option>
                <option>Financial stress</option><option>Imposter syndrome / confidence</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Tone</label>
              <select className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500" onChange={(e) => handleChange("tone", e.target.value)}>
                <option>Warm & personal</option><option>Formal & professional</option>
                <option>Bold & ambitious</option><option>Spiritual & reflective</option>
                <option>Minimalist & direct</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Aspired World Impact</label>
            <input type="text" placeholder="e.g. Empower underrepresented founders to build tech companies" className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500" onChange={(e) => handleChange("aspiredImpact", e.target.value)} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Existing Values (or leave blank)</label>
            <input type="text" placeholder="e.g. Integrity, curiosity, community" className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500" onChange={(e) => handleChange("values", e.target.value)} />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="bg-cyan-600 hover:bg-cyan-500 w-full py-3 px-6 rounded-lg font-semibold text-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Crafting your statement..." : "Generate My Mission Statement"}
          </button>
        </form>

        {error && (
          <div className="p-4 rounded-lg bg-red-900/30 border border-red-700 text-red-300 text-sm mb-6">
            {error}
          </div>
        )}

        {result && (
          <div className="p-6 rounded-xl bg-gray-800/60 border border-gray-700 text-gray-200 whitespace-pre-wrap text-sm leading-relaxed">
            {result}
          </div>
        )}
      </div>
    </main>
  );
}
