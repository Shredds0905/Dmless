"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { v4 as uuid } from "uuid";

export default function CreateJob() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [questions, setQuestions] = useState(Array(5).fill(""));
  const [answers, setAnswers] = useState(Array(5).fill(""));

  function updateQuestion(i, value) {
    const arr = [...questions];
    arr[i] = value;
    setQuestions(arr);
  }

  function updateAnswer(i, value) {
    const arr = [...answers];
    arr[i] = value;
    setAnswers(arr);
  }

  async function createJob() {
  const res = await fetch("/api/jobs", {
    method: "POST",
    body: JSON.stringify({
  title,
  questions,
  answers,
  userId: JSON.parse(localStorage.getItem("recruiter"))._id,
  candidates: []
})
  });

  if (res.ok) {
    alert("Job Created!");
    router.push("/dashboard");
  }
}

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-cyan-100 via-white to-cyan-200 p-10 relative overflow-hidden">

      {/* BACKGROUND BLOBS */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-cyan-300 rounded-full blur-3xl opacity-30"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-blue-300 rounded-full blur-3xl opacity-30"></div>

      {/* MAIN CARD */}
      <div className="relative bg-white/90 backdrop-blur-xl border shadow-2xl rounded-3xl w-[820px] p-12">

        {/* HEADER */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-black mb-2">
            Create Hiring Link
          </h1>
          <p className="text-gray-700">
            Build a smart screening test for candidates.
          </p>
        </div>

        {/* JOB TITLE */}
        <div className="mb-10">

          <label className="font-semibold text-black text-lg">
            Job Title
          </label>

          <input
            className="w-full mt-3 p-4 rounded-xl border-2 border-black text-black
            focus:border-cyan-500 focus:ring-2 focus:ring-cyan-300 outline-none transition"
            placeholder="Frontend Developer Intern"
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        {/* QUESTIONS */}
        <div className="space-y-8 mb-10">

          {questions.map((q, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl border border-black/20 shadow-sm bg-white hover:shadow-md transition"
            >

              <p className="font-semibold text-black mb-4 text-lg">
                Question {i + 1}
              </p>

              <input
                className="w-full p-4 mb-4 rounded-xl border-2 border-black text-black
                focus:border-cyan-500 focus:ring-2 focus:ring-cyan-300 outline-none"
                placeholder="Enter question"
                onChange={(e) => updateQuestion(i, e.target.value)}
              />

              <input
                className="w-full p-4 rounded-xl border-2 border-black text-black
                focus:border-cyan-500 focus:ring-2 focus:ring-cyan-300 outline-none"
                placeholder="Correct answer"
                onChange={(e) => updateAnswer(i, e.target.value)}
              />

            </div>
          ))}

        </div>

        {/* BUTTON */}
        <button
          onClick={createJob}
          className="w-full bg-black text-white py-5 rounded-xl text-lg font-semibold hover:scale-[1.02] transition"
        >
          Generate Hiring Link →
        </button>

      </div>
    </div>
  );
}