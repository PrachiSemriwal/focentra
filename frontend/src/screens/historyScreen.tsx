import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Api from "../app/api";
import { LOCAL_USER_ID } from "../app/constant";

interface IStudy {
  _id: string;
  studyDate: string;
  goal?: string;
  focusSessions: number;
  totalSeconds: number;
}

export default function HistoryScreen() {
  const navigate = useNavigate();
  const [history, setHistory] = useState<IStudy[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadHistory() {
      try {
        const userId = localStorage.getItem(LOCAL_USER_ID);
        if (!userId) throw "";

        const res = await Api.get(`/study/user/${userId}`);
        setHistory(res.data.data);
      } catch {
        localStorage.clear();
        navigate("/login", { replace: true });
      } finally {
        setLoading(false);
      }
    }

    loadHistory();
  }, [navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        Loading history…
      </div>
    );
  }

  return (
    <div className="relative min-h-screen text-white max-w-[900px] mx-auto p-6">

      <video
        src="/shaper.mp4"
        autoPlay
        loop
        muted
        className="fixed inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/60 -z-10" />

      <div className="relative z-10">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">📅 Study History</h1>
          <button
            onClick={() => navigate(-1)}
            className="px-4 py-2 bg-white/10 rounded-xl"
          >
            Back
          </button>
        </div>

        {history.length === 0 && (
          <p className="text-center text-white/70">
            No study history yet.
          </p>
        )}

        <div className="space-y-4">
          {history.map((s) => (
            <div
              key={s._id}
              className="bg-white/10 p-5 rounded-2xl border border-white/20"
            >
              <p className="font-semibold">
                {new Date(s.studyDate).toLocaleDateString("en-IN", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>

              <p className="text-white/70 mt-1">
                🎯 {s.goal || "No goal"}
              </p>

              <div className="flex gap-8 mt-3 text-sm">
                <div>
                  <p className="text-white/50">Sessions</p>
                  <p>{s.focusSessions}</p>
                </div>
                <div>
                  <p className="text-white/50">Time</p>
                  <p>{Math.floor(s.totalSeconds / 60)} min</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
