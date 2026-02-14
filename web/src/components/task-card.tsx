"use client";

import { useState, useEffect } from "react";
import { MapPin, Camera, ClipboardList, CheckCircle2, Timer } from "lucide-react";
import { Badge } from "./ui/badge";
import { Task } from "@/types";
import { formatDistance } from "@/lib/utils";
import { cn } from "@/lib/utils";

const taskTypeConfig = {
  photo: { icon: Camera, label: "拍照", color: "text-orange-500", bg: "bg-orange-50", accent: "bg-orange-500" },
  survey: { icon: ClipboardList, label: "问卷", color: "text-blue-500", bg: "bg-blue-50", accent: "bg-blue-500" },
  confirm: { icon: CheckCircle2, label: "确认", color: "text-emerald-500", bg: "bg-emerald-50", accent: "bg-emerald-500" },
};

const statusConfig = {
  accepted: { label: "进行中", variant: "accepted" as const },
  submitted: { label: "待验收", variant: "pending" as const },
  completed: { label: "已完成", variant: "completed" as const },
  appealed: { label: "申诉中", variant: "appealed" as const },
};

// Mock avatar colors for publishers
const avatarColors = ["bg-violet-500", "bg-sky-500", "bg-rose-500", "bg-amber-500", "bg-teal-500"];
const avatarNames = ["小王", "阿杰", "小美", "老李", "大明"];

interface TaskCardProps {
  task: Task;
  onAccept?: (taskId: string) => void;
}

export function TaskCard({ task, onAccept }: TaskCardProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const config = taskTypeConfig[task.type];
  const Icon = config.icon;
  const canAccept = task.status === "pending" && onAccept;
  const status = task.status !== "pending" && task.status !== "cancelled"
    ? statusConfig[task.status as keyof typeof statusConfig]
    : null;

  // Calculate remaining time percentage for urgency indicator
  const now = mounted ? Date.now() : task.createdAt.getTime();
  const total = task.expiresAt.getTime() - task.createdAt.getTime();
  const remaining = Math.max(0, task.expiresAt.getTime() - now);
  const remainingPct = Math.min(100, (remaining / total) * 100);
  const remainingMin = Math.ceil(remaining / 60000);
  const isUrgent = remainingPct < 40;

  // Deterministic avatar based on publisherId
  const avatarIdx = parseInt(task.publisherId.replace(/\D/g, ""), 10) % 5;

  return (
    <button
      type="button"
      onClick={() => canAccept && onAccept(task.id)}
      disabled={!canAccept}
      className={cn(
        "w-full text-left bg-white rounded-2xl ring-1 ring-black/[0.04] shadow-sm overflow-hidden",
        canAccept && "active:scale-[0.98] cursor-pointer"
      )}
      aria-label={canAccept ? `接受任务：${task.title}` : task.title}
    >
      {/* Thin accent top bar */}
      <div className={cn("h-1 w-full", config.accent)} />

      <div className="p-4">
        {/* Top row: publisher + type + status */}
        <div className="flex items-center gap-2 mb-2.5">
          <div className={cn("size-6 rounded-full flex items-center justify-center text-white text-[10px] font-bold", avatarColors[avatarIdx])}>
            {avatarNames[avatarIdx].charAt(0)}
          </div>
          <span className="text-xs text-gray-400">{avatarNames[avatarIdx]}发布</span>
          <div className="flex-1" />
          <span className={cn("inline-flex items-center gap-1 text-xs font-medium", config.color)}>
            <Icon className="size-3" aria-hidden="true" />
            {config.label}
          </span>
          {status && <Badge variant={status.variant}>{status.label}</Badge>}
        </div>

        {/* Title */}
        <h3 className="text-[15px] font-semibold leading-snug line-clamp-2 text-gray-900 mb-3">
          {task.title}
        </h3>

        {/* Description if present */}
        {task.description && (
          <p className="text-xs text-gray-400 line-clamp-1 mb-3">{task.description}</p>
        )}

        {/* Bottom row: meta + reward */}
        <div className="flex items-end justify-between">
          <div className="space-y-1.5">
            <div className="flex items-center gap-1 text-xs text-gray-400">
              <MapPin className="size-3" aria-hidden="true" />
              <span className="truncate max-w-[140px]">{task.location.name}</span>
              {task.distance !== undefined && (
                <>
                  <span className="text-gray-200" aria-hidden="true">·</span>
                  <span>{formatDistance(task.distance)}</span>
                </>
              )}
            </div>
            <div className="flex items-center gap-1 text-xs">
              <Timer className="size-3 text-gray-400" aria-hidden="true" />
              {isUrgent ? (
                <span className="text-red-500 font-medium">剩余 {remainingMin} 分钟</span>
              ) : (
                <span className="text-gray-400">{task.duration}分钟内完成</span>
              )}
            </div>
          </div>

          <div className="text-right">
            <span className="text-xl font-bold tabular-nums text-orange-500">
              {task.reward}
            </span>
            <span className="text-[10px] text-gray-400 ml-0.5">积分</span>
          </div>
        </div>

        {/* Urgency progress bar */}
        {canAccept && (
          <div className="mt-3 h-1 bg-gray-100 rounded-full overflow-hidden">
            <div
              className={cn(
                "h-full rounded-full",
                isUrgent ? "bg-red-400" : "bg-emerald-400"
              )}
              style={{ width: `${remainingPct}%` }}
            />
          </div>
        )}
      </div>
    </button>
  );
}
