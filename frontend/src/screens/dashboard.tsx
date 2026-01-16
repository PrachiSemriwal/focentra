import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Api from "../app/api";
import { LOCAL_USER_ID } from "../app/constant";
import TodaySummaryDialog from "../components/ui/todaysummarydialog";

/* ================= TYPES ================= */

interface IUser {
  _id: string;
  fullname: string;
  email: string;
}

interface IStudy {
  _id: string;
  studyDate: string;
  goal?: string;
  focusSessions: number;
  totalSeconds: number;
}

interface ITodo {
  _id: string;
  title: string;
  target?: string;
  isCompleted: boolean;
}

/* ================= CONSTANTS ================= */

const FOCUS_TIME = 25 * 60;
const TODAY = new Date().toISOString().slice(0, 10);

/* ================= COMPONENT ================= */

export default function Dashboard() {
  const navigate = useNavigate();
  const timerRef = useRef<number | null>(null);

  const userId = localStorage.getItem(LOCAL_USER_ID);

  /* ---------- DATA ---------- */
  const [user, setUser] = useState<IUser | null>(null);
  const [study, setStudy] = useState<IStudy | null>(null);
  const [todos, setTodos] = useState<ITodo[]>([]);
  const [loading, setLoading] = useState(true);

  /* ---------- CLOCK ---------- */
  const [currentTime, setCurrentTime] = useState(new Date());

  /* ---------- TIMER ---------- */
  const [seconds, setSeconds] = useState(FOCUS_TIME);
  const [running, setRunning] = useState(false);

  /* ---------- STUDY ---------- */
  const [goal, setGoal] = useState("");
  const [focusSessions, setFocusSessions] = useState(0);
  const [totalSeconds, setTotalSeconds] = useState(0);

  /* ---------- TODO ---------- */
  const [todoTitle, setTodoTitle] = useState("");
  const [todoTarget, setTodoTarget] = useState("");

  /* ---------- UI ---------- */
  const [showSummary, setShowSummary] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  /* ================= LIVE CLOCK ================= */

  useEffect(() => {
    const id = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  /* ================= INIT LOAD ================= */

  useEffect(() => {
    async function init() {
      try {
        if (!userId) {
          setLoading(false);
          return;
        }

        const uRes = await Api.get(`/user/${userId}`);
        setUser(uRes.data.data);

        const sRes = await Api.get(`/study/user/${userId}`);
        let todayStudy = sRes.data.data.find(
          (s: IStudy) => s.studyDate.slice(0, 10) === TODAY
        );

        if (!todayStudy) {
          const cRes = await Api.post("/study/create", {
            user: userId,
            studyDate: TODAY,
            goal: "",
          });
          todayStudy = cRes.data.data;
        }

        setStudy(todayStudy);
        setGoal(todayStudy.goal || "");
        setFocusSessions(todayStudy.focusSessions);
        setTotalSeconds(todayStudy.totalSeconds);

        const tRes = await Api.get(`/todo/user/${userId}`);
        setTodos(tRes.data.data);
      } catch {
        console.warn("Guest or invalid session");
      } finally {
        setLoading(false);
      }
    }

    init();
  }, [userId]);

  /* ================= TIMER ================= */

  useEffect(() => {
    if (!running || !user) return;

    timerRef.current = window.setInterval(() => {
      setSeconds((s) => {
        if (s <= 1) {
          completeSession();
          return FOCUS_TIME;
        }
        return s - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [running, user]);

  async function completeSession() {
    if (!study) return;

    setRunning(false);

    const res = await Api.put(`/study/update/${study._id}`, {
      seconds: FOCUS_TIME,
      addSession: true,
    });

    setStudy(res.data.data);
    setFocusSessions(res.data.data.focusSessions);
    setTotalSeconds(res.data.data.totalSeconds);
  }

  /* ================= AUTH ================= */

  const requireLogin = () => navigate("/login");

  const logout = () => {
    const ok = window.confirm("Are you sure you want to logout?");
    if (!ok) return;
    localStorage.clear();
    navigate("/login");
  };

  /* ================= STUDY ================= */

  async function saveGoal() {
    if (!user || !study) return requireLogin();

    const res = await Api.put(`/study/update/${study._id}`, { goal });
    setStudy(res.data.data);
    setGoal(res.data.data.goal || "");
  }

  /* ================= TODOS ================= */

  async function addTodo() {
    if (!user || !todoTitle) return requireLogin();

    const res = await Api.post("/todo/create", {
      user: user._id,
      study: study?._id,
      title: todoTitle,
      target: todoTarget,
    });

    setTodos((p) => [res.data.data, ...p]);
    setTodoTitle("");
    setTodoTarget("");
  }

  async function toggleTodo(id: string) {
    if (!user) return requireLogin();

    const res = await Api.put(`/todo/toggle/${id}`);
    setTodos((p) => p.map((t) => (t._id === id ? res.data.data : t)));
  }

  /* ================= HELPERS ================= */

  const studiedMinutes = Math.floor(totalSeconds / 60);
  const completion = Math.min(100, Math.floor((studiedMinutes / 90) * 100));

  const formatTime = (s: number) =>
    `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}`;

  /* ================= LOADING ================= */

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        Loading…
      </div>
    );
  }

  /* ================= UI ================= */

  return (
    <div className="relative min-h-screen text-white max-w-[1100px] mx-auto">
      {/* BG */}
      <video
        src="/shaper.mp4"
        autoPlay
        loop
        muted
        className="fixed inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/60 -z-10" />

      <div className="relative z-10 px-4 py-6">
        {/* HEADER */}
        <div className="mb-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="text-center md:text-left">
              <h1 className="text-4xl font-extrabold bg-linear-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
                Focentra ✦
              </h1>
              <p className="text-white/60">
                Center your focus. Control your day.
              </p>
            </div>

            <div className="flex items-center justify-between gap-4 md:justify-end">
              <div className="text-center md:text-right">
                <p className="text-sm text-white/70">
                  {currentTime.toLocaleDateString("en-IN", {
                    weekday: "long",
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
                <p className="text-lg font-semibold text-teal-300">
                  {currentTime.toLocaleTimeString("en-IN")}
                </p>
              </div>

              <button
                onClick={() => setShowMenu(true)}
                className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20"
              >
                ☰
              </button>
            </div>
          </div>
        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-2 gap-6">
          <HoverCard title="⏱ Focus Timer">
            <p className="text-5xl text-center font-bold my-6">
              {formatTime(seconds)}
            </p>
            <div className="flex justify-center gap-4">
              <button
                onClick={() =>
                  user ? setRunning((p) => !p) : requireLogin()
                }
                className="px-5 py-2 bg-teal-400 text-black rounded-xl"
              >
                {running ? "Pause" : "Start"}
              </button>
              <button
                onClick={() => {
                  setSeconds(FOCUS_TIME);
                  setRunning(false);
                }}
                className="px-5 py-2 bg-white/20 rounded-xl"
              >
                Reset
              </button>
            </div>
          </HoverCard>

          <HoverCard title="🎯 Daily Goal">
            <textarea
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="w-full p-3 rounded-xl bg-black/40 border border-white/20"
              placeholder="ex. complete science chapter 2"
            />
            <button
              onClick={saveGoal}
              className="mt-3 px-4 py-2 bg-pink-400 text-black rounded-xl"
            >
              Save Goal
            </button>
          </HoverCard>

          <HoverCard title="📊 Today’s Progress" full>
            <div className="grid grid-cols-3 gap-4">
              <Stat label="Sessions" value={focusSessions} />
              <Stat label="Minutes" value={studiedMinutes} />
              <Stat label="Completion" value={`${completion}%`} />
            </div>
            <button
              onClick={() => (user ? setShowSummary(true) : requireLogin())}
              className="mt-4 px-4 py-2 bg-white/10 rounded-xl"
            >
              View Summary
            </button>
          </HoverCard>

          <HoverCard title="✅ Todos" full>
            <input
              value={todoTitle}
              onChange={(e) => setTodoTitle(e.target.value)}
              placeholder="Todo title"
              className="w-full p-3 rounded-xl bg-black/40"
            />
            <input
              value={todoTarget}
              onChange={(e) => setTodoTarget(e.target.value)}
              placeholder="Target (optional)"
              className="w-full p-3 mt-2 rounded-xl bg-black/40"
            />
            <button
              onClick={addTodo}
              className="mt-3 px-4 py-2 bg-teal-400 text-black rounded-xl"
            >
              Add Todo
            </button>

            <div className="mt-4 space-y-3">
              {todos.map((t) => (
                <div
                  key={t._id}
                  className={`p-3 rounded-xl flex gap-3 ${
                    t.isCompleted
                      ? "bg-green-500/20"
                      : "bg-white/10"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={t.isCompleted}
                    onChange={() => toggleTodo(t._id)}
                  />
                  <div>
                    <p className={t.isCompleted ? "line-through" : ""}>
                      {t.title}
                    </p>
                    {t.target && (
                      <p className="text-sm text-white/60">
                        🎯 {t.target}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </HoverCard>
        </div>

        {/* FOOTER */}
        <hr className="my-8 border-white/20" />
        <div className="flex justify-between items-center text-sm text-white/70">
          <div className="flex gap-4 items-center">
            {user ? (
              <>
                <span>Welcome, {user.fullname}</span>
                <button
                  onClick={logout}
                  className="border px-2 py-1 hover:text-red-400"
                >
                  Logout
                </button>
              </>
            ) : (
              <button
                onClick={() => navigate("/login")}
                className="px-3 py-1 bg-pink-400 text-black rounded-lg hover:bg-teal-400"
              >
                Login
              </button>
            )}
          </div>
          <span className="font-semibold">Focentra ✦</span>
        </div>
      </div>

      {/* SUMMARY */}
      <TodaySummaryDialog
        open={showSummary}
        onClose={() => setShowSummary(false)}
        goal={goal}
        focusSessions={focusSessions}
        totalSeconds={totalSeconds}
        todos={todos}
      />

      {/* MENU */}
      <AnimatePresence>
        {showMenu && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-50 flex justify-end"
          >
            <motion.div
              initial={{ x: 300 }}
              animate={{ x: 0 }}
              exit={{ x: 300 }}
              className="w-64 bg-[#0f172a] p-6"
            >
              <button
                onClick={() => navigate("/history")}
                className="w-full mb-3 p-3 bg-white/10 rounded-xl"
              >
                📜 History
              </button>
              <button
                onClick={() => navigate("/todos")}
                className="w-full mb-6 p-3 bg-white/10 rounded-xl"
              >
                ✅ Todos
              </button>
              <button
                onClick={() => setShowMenu(false)}
                className="w-full p-2 bg-pink-400 text-black rounded-xl"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ================= UI ================= */

const HoverCard = ({ title, children, full }: any) => (
  <motion.div
    whileHover={{ scale: 1.03, borderColor: "#2dd4bf" }}
    transition={{ duration: 0.2 }}
    className={`bg-white/10 p-6 rounded-3xl border border-pink-200 
      hover:shadow-xl hover:shadow-teal-500/20
      ${
      full ? "md:col-span-2" : ""
    }`}
  >
    <h2 className="text-xl font-semibold mb-3">{title}</h2>
    {children}
  </motion.div>
);

const Stat = ({ label, value }: any) => (
  <div className="bg-white/10 p-4 rounded-2xl text-center">
    <p className="text-2xl font-bold">{value}</p>
    <p className="text-white/60 text-sm">{label}</p>
  </div>
);
