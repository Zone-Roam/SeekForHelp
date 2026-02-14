"use client";

import { useState } from "react";
import { ArrowLeft, MapPin, Camera, ClipboardList, CheckCircle2, Info } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

type TaskType = "photo" | "survey" | "confirm";

const taskTypes = [
  { type: "photo" as TaskType, icon: Camera, label: "拍照", desc: "拍摄现场照片" },
  { type: "survey" as TaskType, icon: ClipboardList, label: "问卷", desc: "填写调查表单" },
  { type: "confirm" as TaskType, icon: CheckCircle2, label: "确认", desc: "确认某项事实" },
];

const durations = [
  { value: 10, label: "10分钟" },
  { value: 30, label: "30分钟" },
  { value: 60, label: "1小时" },
];

const rewardPresets = [20, 30, 50, 80];

export default function PublishPage() {
  const [location] = useState("朝阳区·三里屯");
  const [selectedType, setSelectedType] = useState<TaskType>("photo");
  const [description, setDescription] = useState("");
  const [reward, setReward] = useState(50);
  const [duration, setDuration] = useState(30);

  return (
    <div className="mobile-container min-h-dvh bg-background">
      {/* Header */}
      <header className="sticky top-0 z-header bg-white/80 backdrop-blur-lg border-b border-black/[0.04]">
        <div className="flex items-center gap-3 px-5 h-14">
          <Link href="/" className="flex-shrink-0" aria-label="返回">
            <ArrowLeft className="size-5 text-gray-600" aria-hidden="true" />
          </Link>
          <h1 className="text-lg font-semibold">发布任务</h1>
        </div>
      </header>

      <main className="px-5 py-6 space-y-7 pb-32">
        {/* Location */}
        <section>
          <label className="text-sm font-medium text-gray-500 mb-2.5 block">目标地点</label>
          <button className="w-full bg-white rounded-2xl p-4 ring-1 ring-black/[0.04] shadow-sm flex items-center gap-3 active:scale-[0.98]">
            <div className="size-10 rounded-xl bg-orange-50 flex items-center justify-center">
              <MapPin className="size-5 text-orange-500" aria-hidden="true" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-[15px] font-medium text-gray-900">{location}</p>
              <p className="text-xs text-gray-400">点击选择其他位置</p>
            </div>
          </button>
        </section>

        {/* Task type */}
        <section>
          <label className="text-sm font-medium text-gray-500 mb-2.5 block">任务类型</label>
          <div className="grid grid-cols-3 gap-3">
            {taskTypes.map(({ type, icon: Icon, label, desc }) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={cn(
                  "flex flex-col items-center gap-2 p-4 rounded-2xl ring-1 active:scale-[0.97]",
                  selectedType === type
                    ? "bg-orange-50 ring-orange-200 shadow-sm"
                    : "bg-white ring-black/[0.04] shadow-sm"
                )}
                aria-label={`选择${label}任务`}
                aria-pressed={selectedType === type}
              >
                <div className={cn(
                  "size-11 rounded-xl flex items-center justify-center",
                  selectedType === type ? "bg-orange-500 text-white" : "bg-gray-100 text-gray-500"
                )}>
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <span className={cn(
                  "text-sm font-semibold",
                  selectedType === type ? "text-orange-600" : "text-gray-700"
                )}>
                  {label}
                </span>
                <span className="text-[11px] text-gray-400 leading-tight">{desc}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Description */}
        <section>
          <label className="text-sm font-medium text-gray-500 mb-2.5 block">任务描述</label>
          <Textarea
            placeholder="详细描述你想要了解的信息..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="min-h-[100px]"
            aria-label="任务描述"
          />
          <p className="text-xs text-gray-400 mt-2 text-pretty">
            描述越清晰，接单者提交的内容越准确
          </p>
        </section>

        {/* Reward */}
        <section>
          <label className="text-sm font-medium text-gray-500 mb-2.5 block">悬赏积分</label>
          <div className="flex gap-2 mb-3">
            {rewardPresets.map((preset) => (
              <button
                key={preset}
                onClick={() => setReward(preset)}
                className={cn(
                  "flex-1 py-2.5 rounded-xl text-sm font-semibold tabular-nums ring-1 active:scale-[0.97]",
                  reward === preset
                    ? "bg-orange-500 text-white ring-orange-500 shadow-md"
                    : "bg-white text-gray-600 ring-black/[0.06]"
                )}
                aria-pressed={reward === preset}
              >
                {preset}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <Info className="size-3.5" aria-hidden="true" />
            <span>积分越多，任务被接单的速度越快</span>
          </div>
        </section>

        {/* Duration */}
        <section>
          <label className="text-sm font-medium text-gray-500 mb-2.5 block">任务时效</label>
          <div className="flex gap-2">
            {durations.map(({ value, label }) => (
              <button
                key={value}
                onClick={() => setDuration(value)}
                className={cn(
                  "flex-1 py-3 rounded-xl text-sm font-semibold ring-1 active:scale-[0.97]",
                  duration === value
                    ? "bg-orange-500 text-white ring-orange-500 shadow-md"
                    : "bg-white text-gray-600 ring-black/[0.06]"
                )}
                aria-pressed={duration === value}
              >
                {label}
              </button>
            ))}
          </div>
        </section>
      </main>

      {/* Fixed bottom CTA */}
      <div
        className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white/80 backdrop-blur-lg border-t border-black/[0.04] px-5 py-4"
        style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 1rem)" }}
      >
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm text-gray-500">预计花费</span>
          <span className="text-xl font-bold tabular-nums text-orange-500">{reward} <span className="text-sm font-medium text-gray-400">积分</span></span>
        </div>
        <Button
          size="lg"
          className="w-full"
          disabled={!description.trim()}
        >
          确认发布
        </Button>
      </div>
    </div>
  );
}
