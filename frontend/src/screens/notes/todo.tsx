import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Api from "../../app/api";
import { LOCAL_USER_ID } from "../../app/constant";

interface ITodo {
  _id: string;
  title: string;
  target?: string;
  isCompleted: boolean;
  createdOn: string;
  completedOn?: string;
}

export default function MyTodoScreen() {
  const navigate = useNavigate();
  const [todos, setTodos] = useState<ITodo[]>([]);
  const [loading, setLoading] = useState(true);

  /* ================= LOAD TODOS ================= */
  useEffect(() => {
    async function loadTodos() {
      try {
        const userId = localStorage.getItem(LOCAL_USER_ID);
        if (!userId) throw "";

        const res = await Api.get(`/todo/user/${userId}`);
        setTodos(res.data.data);
      } catch {
        localStorage.clear();
        navigate("/login", { replace: true });
      } finally {
        setLoading(false);
      }
    }
    loadTodos();
  }, [navigate]);

  /* ================= HELPERS ================= */
  function isOverdue(todo: ITodo) {
    if (!todo.target || todo.isCompleted) return false;
    return new Date(todo.target) < new Date();
  }

  async function toggleTodo(todo: ITodo) {
    const res = await Api.put(`/todo/toggle/${todo._id}`);
    setTodos((prev) =>
      prev.map((t) => (t._id === todo._id ? res.data.data : t))
    );
  }

  async function deleteTodo(id: string) {
    await Api.delete(`/todo/${id}`);
    setTodos((prev) => prev.filter((t) => t._id !== id));
  }

  /* ================= LOADING ================= */
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        Loading todos…
      </div>
    );
  }

  /* ================= UI ================= */
  return (
    <div className="relative min-h-screen text-white max-w-[1100px] mx-auto">

      {/* BACKGROUND (SAME AS DASHBOARD) */}
      <video
        src="/shaper.mp4"
        autoPlay
        loop
        muted
        className="fixed inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/60 -z-10" />

      <div className="relative z-10 px-4 md:px-6 py-6">

        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-6 mb-10">
          <div>
            <h1 className="text-4xl font-extrabold
              bg-linear-to-r from-pink-400 via-purple-400 to-blue-400
              bg-clip-text text-transparent">
              My Todos ✦
            </h1>
            <p className="text-white/70">
              Stay organised. Track your progress.
            </p>
          </div>

          <button
            onClick={() => navigate(-1)}
            className="px-4 py-2 rounded-xl bg-white/10
                       border border-white/20 hover:bg-white/20 transition"
          >
            Back
          </button>
        </div>

        {/* EMPTY STATE */}
        {todos.length === 0 && (
          <div className="text-center text-white/70 mt-20">
            No todos added yet.
          </div>
        )}

        {/* TODO LIST */}
        <div className="space-y-4">
          {todos.map((t) => (
            <div
              key={t._id}
              className={`bg-white/10 backdrop-blur-xl
                          border border-white/20
                          rounded-3xl p-5
                          transition hover:scale-[1.01]
                          ${
                            t.isCompleted && "bg-green-500/20 border-green-400/40"
                          }
                          ${
                            isOverdue(t) &&
                            !t.isCompleted &&
                            "bg-red-500/20 border-red-400/40"
                          }`}
            >
              <div className="flex justify-between items-start gap-4">

                {/* LEFT */}
                <div className="flex gap-3">
                  <input
                    type="checkbox"
                    checked={t.isCompleted}
                    onChange={() => toggleTodo(t)}
                    className="mt-1 w-4 h-4 accent-teal-400"
                  />

                  <div>
                    <p
                      className={`text-lg font-semibold ${
                        t.isCompleted &&
                        "line-through text-white/50"
                      }`}
                    >
                      {t.title}
                    </p>

                    {t.target && (
                      <p className="text-sm text-white/70 mt-1">
                        🎯 Target:{" "}
                        {new Date(t.target).toLocaleDateString("en-IN")}
                      </p>
                    )}

                    {isOverdue(t) && (
                      <p className="text-xs text-red-400 mt-1">
                        ⚠ Overdue
                      </p>
                    )}
                  </div>
                </div>

                {/* DELETE */}
                <button
                  onClick={() => deleteTodo(t._id)}
                  className="text-red-400 hover:text-red-300 text-sm"
                >
                  Delete
                </button>
              </div>

              {/* FOOTER */}
              <div className="text-xs text-white/50 mt-4">
                Created:{" "}
                {new Date(t.createdOn).toLocaleDateString("en-IN")}
                {t.completedOn && (
                  <> | Completed: {new Date(t.completedOn).toLocaleDateString("en-IN")}</>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
