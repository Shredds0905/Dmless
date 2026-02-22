"use client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function ApplyPage() {
  const { id } = useParams();

  const [job, setJob] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState(null);
  const [time, setTime] = useState(300); // 5 min timer

  /* LOAD JOB */
  useEffect(() => {
  fetch(`/api/jobs/${id}`)
    .then(res => res.json())
    .then(data => setJob(data));
}, [id]);

  /* TIMER */
  useEffect(() => {
    const timer = setInterval(() => {
      setTime((t) => {
        if (t <= 1) {
          clearInterval(timer);
          setSubmitted(true);
          setResult("fail");
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  /* ANSWERS */
  function updateAnswer(i, value) {
    const arr = [...answers];
    arr[i] = value;
    setAnswers(arr);
  }

  /* SUBMIT */
  async function submitTest() {
  if (!name) return alert("Enter your name");

  const pass = job.answers.every(
    (ans, i) => ans.toLowerCase() === (answers[i] || "").toLowerCase()
  );

  await fetch(`/api/jobs/${id}/apply`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name,
      status: pass ? "pass" : "fail"
    })
  });

  setResult(pass ? "pass" : "fail");
  setSubmitted(true);
}

  /* LOADING */
  if (!job)
    return (
      <div className="h-screen flex items-center justify-center text-xl font-semibold">
        Loading...
      </div>
    );

  /* RESULT PAGE */
  if (submitted)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-cyan-100 via-white to-cyan-200 p-10">

        <div className="bg-white w-[550px] rounded-3xl shadow-2xl border p-12 text-center">

          <div className="text-6xl mb-6">
            {result === "pass" ? "🎉" : "❌"}
          </div>

          <h1 className="text-4xl font-bold mb-3">
            {result === "pass" ? "Shortlisted!" : "Not Selected"}
          </h1>

          <p className="text-gray-800 text-lg mb-8">
            {result === "pass"
              ? "Congratulations! Upload your resume."
              : "You didn’t meet the screening criteria."}
          </p>

          {/* PASS */}
          {result === "pass" && (
            <div className="space-y-6">

              <label className="block">

                <div className="border-2 border-black rounded-xl p-6 hover:bg-gray-100 transition">

                  <p className="font-semibold mb-2">
                    Upload Resume
                  </p>

                  <p className="text-sm text-gray-700">
                    PDF, DOC, DOCX allowed
                  </p>

                  <input
                    type="file"
                    className="mt-4 block w-full font-medium"
                    onChange={(e) => {
                      const fileName = e.target.files[0]?.name;

                      const jobs = JSON.parse(localStorage.getItem("jobs") || "[]");
                      const job = jobs.find(j => j.id === id);
                      const candidate = job.candidates[job.candidates.length - 1];

                      candidate.resume = fileName;

                      localStorage.setItem("jobs", JSON.stringify(jobs));

                      alert("Resume uploaded successfully!");
                    }}
                  />

                </div>
              </label>

              <div className="bg-green-100 border border-green-400 text-green-800 font-semibold py-3 rounded-xl">
                ✔ Application Completed
              </div>

            </div>
          )}

          {/* FAIL */}
          {result === "fail" && (
            <div className="bg-red-100 border border-red-400 text-red-800 font-semibold py-3 rounded-xl">
              Application Closed
            </div>
          )}

        </div>
      </div>
    );

  /* TEST PAGE */
  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-cyan-100 via-white to-cyan-200 p-10">

      <div className="bg-white rounded-3xl shadow-2xl w-[750px] p-12 border border-gray-300">

        {/* TIMER */}
        <div className="text-right mb-4 font-bold text-red-600">
          Time Left: {Math.floor(time/60)}:{String(time%60).padStart(2,"0")}
        </div>

        <h1 className="text-3xl font-bold mb-10 text-center text-black">
          {job.title}
        </h1>

        {/* NAME */}
        <div className="mb-10">
          <label className="font-bold text-lg text-black">
            Your Name
          </label>

          <input
            className="w-full mt-3 p-4 rounded-xl border-2 border-black placeholder-gray-600
            focus:border-cyan-500 focus:ring-2 focus:ring-cyan-300 outline-none"
            placeholder="Enter your name"
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        {/* QUESTIONS */}
        {job.questions.map((q, i) => (
          <div key={i} className="mb-8">

            <p className="font-bold text-lg mb-3 text-gray-900">
              {i + 1}. {q}
            </p>

            <input
              className="w-full p-4 rounded-xl border-2 border-black placeholder-gray-600
              focus:border-cyan-500 focus:ring-2 focus:ring-cyan-300 outline-none"
              placeholder="Type your answer"
              onChange={(e) => updateAnswer(i, e.target.value)}
            />

          </div>
        ))}

        <button
          onClick={submitTest}
          className="w-full bg-black text-white py-5 rounded-xl text-lg font-semibold hover:scale-[1.02] transition"
        >
          Submit Test
        </button>

      </div>
    </div>
  );
}