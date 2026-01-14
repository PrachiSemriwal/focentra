import { motion } from "framer-motion";

/* ================= TYPES ================= */

interface ITodo {
  _id: string;
  title: string;
  target?: string;
  isCompleted: boolean;
}

interface TodaySummaryDialogProps {
  open: boolean;
  onClose: () => void;
  goal: string;
  focusSessions: number;
  totalSeconds: number;
  todos: ITodo[];
}

/* ================= COMPONENT ================= */

export default function TodaySummaryDialog({
  open,
  onClose,
  goal,
  focusSessions,
  totalSeconds,
  todos,
}: TodaySummaryDialogProps) {
  if (!open) return null;

  const minutes = Math.floor(totalSeconds / 60);
  const completion = Math.min(100, Math.floor((minutes / 90) * 100));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">

      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/70"
        onClick={onClose}
      />

      {/* Dialog */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative z-10 w-full max-w-lg
                   bg-white/10 backdrop-blur-2xl
                   rounded-3xl p-6 border border-white/20"
      >

        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-teal-200">
            📌 Today Summary
          </h2>
          <button
            onClick={onClose}
            className="text-white/60 hover:text-white"
          >
            ✕
          </button>
        </div>

        {/* CONTENT */}
        <div className="space-y-4 text-sm">

          {/* Goal */}
          <Section title="🎯 Goal">
            {goal || (
              <span className="text-white/40">No goal saved</span>
            )}
          </Section>

          {/* Focus */}
          <Section title="⏱ Focus Progress">
            <div className="flex justify-between">
              <span>Sessions</span>
              <span className="font-semibold">{focusSessions}</span>
            </div>
            <div className="flex justify-between">
              <span>Time Studied</span>
              <span className="font-semibold">{minutes} min</span>
            </div>
            <div className="flex justify-between">
              <span>Completion</span>
              <span className="font-semibold">{completion}%</span>
            </div>
          </Section>

          {/* Todos */}
          <Section title="✅ Todos">
            {todos.length === 0 && (
              <span className="text-white/40">
                No todos added today
              </span>
            )}

            <div className="space-y-2">
              {todos.map((t) => (
                <div
                  key={t._id}
                  className="flex items-start gap-2 p-2 rounded-lg bg-white/10"
                >
                  <span>{t.isCompleted ? "✅" : "⬜"}</span>
                  <div>
                    <p
                      className={`text-sm ${
                        t.isCompleted
                          ? "line-through text-white/50"
                          : ""
                      }`}
                    >
                      {t.title}
                    </p>
                    {t.target && (
                      <p className="text-xs text-white/60">
                        🎯 {t.target}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Section>

        </div>

        {/* Footer */}
        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl
                       bg-white/10 hover:bg-white/20
                       border border-white/20"
          >
            Close
          </button>
        </div>
      </motion.div>
    </div>
  );
}

/* ================= UI ================= */

const Section = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <div>
    <p className="text-white/70 mb-1">{title}</p>
    <div className="bg-black/40 rounded-xl p-3">
      {children}
    </div>
  </div>
);
