"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const [jobs, setJobs] = useState([]);
  const [user, setUser] = useState(null);
  const [selectedJob, setSelectedJob] = useState(null);
  const [dark, setDark] = useState(false);
  const router = useRouter();

  /* LOAD USER + JOBS */
  useEffect(() => {
    const storedUser = localStorage.getItem("recruiter");

    if (!storedUser) {
      router.push("/signup");
      return;
    }

    const parsed = JSON.parse(storedUser);
    setUser(parsed);

    fetch(`/api/jobs?userId=${parsed._id}`)
      .then(res => res.json())
      .then(data => setJobs(data))
      .catch(() => setJobs([]));
  }, []);

  /* LOGOUT */
  function logout() {
    localStorage.removeItem("recruiter");
    router.push("/signup");
  }

  /* STATS */
  const totalJobs = jobs.length;

const totalCandidates = jobs.reduce(
  (sum, job) => sum + (Array.isArray(job.candidates) ? job.candidates.length : 0),
  0
);

const shortlisted = jobs.reduce(
  (sum, job) =>
    sum +
    (Array.isArray(job.candidates)
      ? job.candidates.filter(c => c.status === "pass").length
      : 0),
  0
);

const rejected = jobs.reduce(
  (sum, job) =>
    sum +
    (Array.isArray(job.candidates)
      ? job.candidates.filter(c => c.status === "fail").length
      : 0),
  0
);

  return (
    <div
      className={`min-h-screen p-10 transition ${
        dark
          ? "bg-gray-900 text-white"
          : "bg-gradient-to-br from-cyan-100 via-white to-cyan-200"
      }`}
    >
      {/* HEADER */}
      <div className="flex justify-between items-center mb-12">

        <div>
          <h1 className={`text-4xl font-bold mb-1 ${dark ? "text-white" : "text-black"}`}>
            Welcome {user?.name || "Recruiter"} 👋
          </h1>

          <p className={`${dark ? "text-gray-300" : "text-gray-800"} font-medium`}>
            {user?.email}
          </p>
        </div>

        <div className="flex gap-4">

          <Link
            href="/create"
            className="bg-black text-white px-7 py-3 rounded-xl shadow hover:scale-105 transition"
          >
            + Create Job
          </Link>

          <button
            onClick={logout}
            className="border border-black px-7 py-3 rounded-xl text-black font-semibold hover:bg-black hover:text-white transition"
          >
            Logout
          </button>

          <button
            onClick={() => setDark(!dark)}
            className="border px-5 py-3 rounded-xl font-semibold"
          >
            {dark ? "Light" : "Dark"}
          </button>

        </div>
      </div>

      {/* STATS */}
      <div className="grid md:grid-cols-4 gap-6 mb-12">

        <StatCard title="Total Jobs" value={totalJobs} />
        <StatCard title="Candidates" value={totalCandidates} />
        <StatCard title="Shortlisted" value={shortlisted} color="green" />
        <StatCard title="Rejected" value={rejected} color="red" />

      </div>

      {/* SUMMARY */}
      <div className="bg-white rounded-3xl shadow p-8 mb-12 border border-gray-300">

        <h2 className="text-xl font-bold mb-4 text-black">
          Activity Summary
        </h2>

        <p className="text-gray-900 text-lg">
          You created <b>{totalJobs}</b> jobs and received{" "}
          <b>{totalCandidates}</b> candidates.{" "}
          <span className="text-green-700 font-semibold">
            {shortlisted} shortlisted
          </span>{" "}
          and{" "}
          <span className="text-red-700 font-semibold">
            {rejected} rejected
          </span>.
        </p>

      </div>

      {/* TABLE */}
      <div className="bg-white rounded-3xl shadow border border-gray-300 overflow-hidden">

        <div className="p-6 border-b border-gray-300">
          <h2 className="text-xl font-bold text-black">
            Your Hiring Links
          </h2>
        </div>

        {jobs.length === 0 ? (
          <div className="p-16 text-center">

            <div className="text-6xl mb-4">📭</div>

            <h3 className="text-xl font-bold text-black mb-2">
              No jobs yet
            </h3>

            <p className="text-gray-700 mb-6">
              Create your first hiring link to start screening candidates.
            </p>

            <Link
              href="/create"
              className="bg-black text-white px-6 py-3 rounded-xl font-semibold"
            >
              Create First Job
            </Link>

          </div>
        ) : (
          <table className="w-full">

            <thead className="bg-gray-200 text-black">
              <tr className="text-lg">
                <th className="p-4 text-left font-bold">Job Title</th>
                <th className="p-4 text-left font-bold">Candidates</th>
                <th className="p-4 text-left font-bold">Link</th>
              </tr>
            </thead>

            <tbody>
              {jobs.map((job) => (
                <tr
                  key={job._id}
                  className="border-t border-gray-300 hover:bg-gray-100 transition"
                >
                  <td className="p-4 text-gray-800 font-medium">
                    {job.title}
                  </td>

                  <td className="p-4 text-gray-700">
                    {job.candidates?.length || 0}
                  </td>

                  <td className="p-4 flex gap-3">

                    {/* COPY LINK */}
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(
                          `${window.location.origin}/apply/${job._id}`
                        );
                        alert("Link copied!");
                      }}
                      className="px-3 py-1 rounded-lg border border-black text-sm font-semibold text-gray-900 hover:bg-black hover:text-white transition"
                    >
                      Copy Link
                    </button>

                    {/* OPEN MODAL */}
                    <button
                      onClick={() => setSelectedJob(job)}
                      className="px-3 py-1 rounded-lg bg-black text-white text-sm font-semibold hover:opacity-80"
                    >
                      Candidates
                    </button>

                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        )}
      </div>

      {/* MODAL */}
      {selectedJob && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">

          <div className="bg-white w-[520px] rounded-3xl p-8 shadow-2xl">

            <h2 className="text-2xl font-bold mb-4 text-black">
              Candidates — {selectedJob.title}
            </h2>

            {/* EXPORT CSV */}
            <button
              onClick={() => {
                const rows = [
                  ["Name", "Status", "Resume"],
                  ...selectedJob.candidates.map(c => [
                    c.name,
                    c.status,
                    c.resume || "Not uploaded"
                  ])
                ];

                const csv = rows.map(r => r.join(",")).join("\n");
                const blob = new Blob([csv], { type: "text/csv" });
                const url = URL.createObjectURL(blob);

                const a = document.createElement("a");
                a.href = url;
                a.download = "candidates.csv";
                a.click();
              }}
              className="mb-5 px-4 py-2 rounded-lg border border-black text-sm font-semibold text-gray-900 hover:bg-black hover:text-white transition"
            >
              Export CSV
            </button>

            {selectedJob.candidates?.length === 0 ? (
              <p className="text-gray-600">
                No candidates yet.
              </p>
            ) : (
              <div className="space-y-3 max-h-[320px] overflow-y-auto">

                {selectedJob.candidates.map((c, i) => (
                  <div
                    key={c._id || c.name + i}
                    className="border rounded-xl p-4 flex justify-between items-center"
                  >
                    <span className="font-semibold text-gray-800">
                      {c.name}
                    </span>

                    <span
                      className={`font-bold ${
                        c.status === "pass"
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      {c.status}
                    </span>
                  </div>
                ))}

              </div>
            )}

            <button
              onClick={() => setSelectedJob(null)}
              className="mt-6 w-full bg-black text-white py-3 rounded-xl"
            >
              Close
            </button>

          </div>
        </div>
      )}
    </div>
  );
}


/* STATS CARD */
function StatCard({ title, value, color }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (value === 0) {
      setCount(0);
      return;
    }

    let start = 0;

    const interval = setInterval(() => {
      start++;
      setCount(start);

      if (start >= value) clearInterval(interval);
    }, 20);

    return () => clearInterval(interval);
  }, [value]);

  return (
    <div className="bg-white rounded-2xl shadow p-6 text-center border border-gray-300">
      <p className="text-gray-700 font-medium mb-1">{title}</p>

      <h2
        className={`text-3xl font-bold ${
          color === "green"
            ? "text-green-700"
            : color === "red"
            ? "text-red-700"
            : "text-black"
        }`}
      >
        {count}
      </h2>
    </div>
  );
}