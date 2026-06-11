import { useState } from "react";
import { useStore } from "./store/useStore";
import Home from "./components/Home";
import GoalCreate from "./components/GoalCreate";
import type { Goal } from "./types";

type Modal = { kind: "create" } | { kind: "edit"; goal: Goal } | null;

export default function App() {
  const goals = useStore((s) => s.goals);
  const [modal, setModal] = useState<Modal>(null);

  return (
    <div className="min-h-full">
      {goals.length === 0 ? (
        <Empty onStart={() => setModal({ kind: "create" })} />
      ) : (
        <Home
          onNewGoal={() => setModal({ kind: "create" })}
          onAdjust={(goal) => setModal({ kind: "edit", goal })}
        />
      )}

      {modal?.kind === "create" && <GoalCreate onClose={() => setModal(null)} />}
      {modal?.kind === "edit" && (
        <GoalCreate editing={modal.goal} onClose={() => setModal(null)} />
      )}
    </div>
  );
}

function Empty({ onStart }: { onStart: () => void }) {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-md flex-col justify-center px-6">
      <div className="mb-8">
        <div className="mb-6 flex flex-wrap gap-[5px]" aria-hidden>
          {Array.from({ length: 24 }).map((_, i) => (
            <span
              key={i}
              className={[
                "h-[18px] w-[18px] rounded-[5px]",
                i < 5 ? "bg-sage" : "bg-line",
              ].join(" ")}
            />
          ))}
        </div>
        <h1 className="font-display text-3xl font-extrabold leading-tight">
          把大目标
          <br />
          拆成每天能完成的小格子
        </h1>
        <p className="mt-4 text-[15px] leading-relaxed text-muted">
          你只负责勾格子。拆解、调整、维护进度，交给它。
          <br />
          没有连续打卡，没有落后提醒。
        </p>
      </div>
      <button
        onClick={onStart}
        className="h-14 w-full rounded-2xl bg-sage text-[17px] font-semibold text-white transition active:scale-[0.99]"
      >
        创建第一个目标
      </button>
    </div>
  );
}
