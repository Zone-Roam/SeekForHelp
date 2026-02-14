"use client";

import { useState, useEffect } from "react";
import { Search, MapPin, ChevronDown, Clock, ArrowRight, Sparkles } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { TaskCard } from "@/components/task-card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Task } from "@/types";

const mockTasks: Task[] = [
  {
    id: "1",
    type: "photo",
    title: "拍摄三里屯太古里当前排队情况",
    description: "需要拍摄2-3张现场照片，包含时间水印",
    location: { name: "朝阳区·三里屯太古里", lat: 39.937, lng: 116.456 },
    reward: 50,
    duration: 10,
    distance: 200,
    status: "pending",
    publisherId: "user-1",
    createdAt: new Date(),
    expiresAt: new Date(Date.now() + 10 * 60 * 1000),
  },
  {
    id: "2",
    type: "survey",
    title: "调查朝阳大悦城各楼层店铺营业状况",
    description: "确认目标店铺是否营业，拍摄门头照片",
    location: { name: "朝阳区·朝阳大悦城", lat: 39.921, lng: 116.483 },
    reward: 30,
    duration: 15,
    distance: 500,
    status: "pending",
    publisherId: "user-2",
    createdAt: new Date(),
    expiresAt: new Date(Date.now() + 15 * 60 * 1000),
  },
  {
    id: "3",
    type: "photo",
    title: "拍摄团结湖地铁站实时人流情况",
    description: "需要拍摄站台和出入口的人流照片",
    location: { name: "朝阳区·团结湖站", lat: 39.934, lng: 116.469 },
    reward: 40,
    duration: 10,
    distance: 350,
    status: "pending",
    publisherId: "user-3",
    createdAt: new Date(),
    expiresAt: new Date(Date.now() + 10 * 60 * 1000),
  },
  {
    id: "4",
    type: "confirm",
    title: "确认朝阳医院急诊科排队人数",
    description: "现场确认并拍照记录排队情况",
    location: { name: "朝阳区·朝阳医院", lat: 39.926, lng: 116.443 },
    reward: 60,
    duration: 20,
    distance: 800,
    status: "accepted",
    publisherId: "user-4",
    acceptedBy: "me",
    createdAt: new Date(),
    expiresAt: new Date(Date.now() + 20 * 60 * 1000),
  },
  {
    id: "5",
    type: "photo",
    title: "拍摄国贸商城晚间客流实况",
    description: "记录商城内各层客流密度",
    location: { name: "朝阳区·国贸商城", lat: 39.909, lng: 116.461 },
    reward: 45,
    duration: 15,
    distance: 1200,
    status: "pending",
    publisherId: "user-5",
    createdAt: new Date(),
    expiresAt: new Date(Date.now() + 15 * 60 * 1000),
  },
];

const filters = ["全部", "拍照", "问卷", "确认"];

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 6) return "夜深了";
  if (hour < 11) return "早上好";
  if (hour < 14) return "中午好";
  if (hour < 18) return "下午好";
  return "晚上好";
}

export default function HomePage() {
  const [location] = useState("朝阳区·三里屯");
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [activeFilter, setActiveFilter] = useState("全部");
  const [mounted, setMounted] = useState(false);

  // Prevent hydration mismatch for time-based calculations
  useEffect(() => {
    setMounted(true);
  }, []);

  const handleAcceptTask = (taskId: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, status: "accepted" as const } : task
      )
    );
  };

  const myActiveTask = tasks.find((t) => t.status === "accepted");
  const pendingTasks = tasks.filter((t) => t.status === "pending");

  // Sort by reward desc for "urgent/hot" section — top 2 highest reward
  const hotTasks = [...pendingTasks].sort((a, b) => b.reward - a.reward).slice(0, 2);
  const hotTaskIds = new Set(hotTasks.map((t) => t.id));
  const regularTasks = pendingTasks.filter((t) => !hotTaskIds.has(t.id));

  return (
    <AppShell>
      {/* Header */}
      <header className="px-5 pt-10 pb-6 bg-white">
        {/* Location bar */}
        <div className="flex items-center justify-between mb-5">
          <button className="flex items-center gap-1.5 text-gray-500 text-sm" aria-label="切换位置">
            <MapPin className="size-4 text-orange-500" aria-hidden="true" />
            <span className="font-medium text-gray-700">{location}</span>
            <ChevronDown className="size-3.5" aria-hidden="true" />
          </button>
          <div className="size-9 rounded-full bg-orange-500 flex items-center justify-center text-white text-sm font-bold">
            小
          </div>
        </div>

        {/* Greeting */}
        <h1 className="text-[26px] font-bold text-gray-900 mb-1 text-balance">
          {getGreeting()}，小明
        </h1>
        <p className="text-sm text-gray-400 mb-5 text-pretty">
          附近有 {pendingTasks.length} 个任务等着你
        </p>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-gray-300" aria-hidden="true" />
          <Input
            type="search"
            placeholder="搜索任务或地址..."
            className="pl-11 bg-gray-50 ring-0 focus-visible:ring-2"
            aria-label="搜索任务"
          />
        </div>
      </header>

      <main className="px-5 pb-4">
        {/* My active task — card with progress */}
        {myActiveTask && (
          <section className="mb-5">
            <div className="flex items-center justify-between mb-3 mt-1">
              <h2 className="text-base font-semibold text-gray-900">我的进行中</h2>
              <button className="flex items-center gap-0.5 text-xs text-orange-500 font-medium">
                查看详情
                <ArrowRight className="size-3" aria-hidden="true" />
              </button>
            </div>
            <div className="bg-orange-50 rounded-2xl p-4 ring-1 ring-orange-100">
              <div className="flex items-center gap-3">
                <div className="size-12 rounded-xl bg-orange-500 flex items-center justify-center text-white">
                  <Clock className="size-5" aria-hidden="true" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-gray-900 line-clamp-1">{myActiveTask.title}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-orange-600 font-medium">进行中</span>
                    <span className="text-xs text-gray-400">{myActiveTask.location.name}</span>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <span className="text-lg font-bold tabular-nums text-orange-500">{myActiveTask.reward}</span>
                  <span className="text-[10px] text-gray-400 ml-0.5">积分</span>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Hot / urgent tasks — horizontal scroll */}
        {hotTasks.length > 0 && (
          <section className="mb-5">
            <div className="flex items-center gap-1.5 mb-3">
              <Sparkles className="size-4 text-orange-500" aria-hidden="true" />
              <h2 className="text-base font-semibold text-gray-900">高赏金任务</h2>
            </div>
            <div className="flex gap-3 overflow-x-auto pb-1 -mx-5 px-5">
              {hotTasks.map((task) => {
                const remainingMin = mounted
                  ? Math.ceil(Math.max(0, task.expiresAt.getTime() - Date.now()) / 60000)
                  : 0;
                return (
                  <button
                    key={task.id}
                    type="button"
                    onClick={() => handleAcceptTask(task.id)}
                    className="flex-shrink-0 w-[260px] bg-white rounded-2xl ring-1 ring-black/[0.04] shadow-sm p-4 text-left active:scale-[0.98]"
                    aria-label={`接受任务：${task.title}`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-orange-500 bg-orange-50 px-2 py-0.5 rounded-full">
                        <Sparkles className="size-3" aria-hidden="true" />
                        高赏金
                      </span>
                      <span className="text-xs text-gray-400">
                        {mounted ? `剩 ${remainingMin}min` : "加载中..."}
                      </span>
                    </div>
                    <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 mb-3 leading-snug">
                      {task.title}
                    </h3>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1 text-xs text-gray-400">
                        <MapPin className="size-3" aria-hidden="true" />
                        {task.distance ? `${task.distance}m` : task.location.name}
                      </span>
                      <span className="text-lg font-bold tabular-nums text-orange-500">
                        {task.reward}
                        <span className="text-[10px] text-gray-400 ml-0.5 font-normal">积分</span>
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Filter chips */}
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-semibold text-gray-900">附近任务</h2>
          <span className="text-xs text-gray-400">{pendingTasks.length} 个可接</span>
        </div>
        <div className="flex gap-2 mb-4 overflow-x-auto">
          {filters.map((filter) => (
            <Button
              key={filter}
              variant={activeFilter === filter ? "chip-active" : "chip"}
              size="sm"
              onClick={() => setActiveFilter(filter)}
              className="flex-shrink-0"
            >
              {filter}
            </Button>
          ))}
        </div>

        {/* Task list */}
        <div className="space-y-3">
          {regularTasks.length === 0 && hotTasks.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="size-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                <Search className="size-7 text-gray-300" aria-hidden="true" />
              </div>
              <p className="text-gray-400 mb-4 text-pretty">附近暂无可用任务</p>
              <Button variant="secondary" size="sm">切换位置</Button>
            </div>
          ) : (
            regularTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onAccept={handleAcceptTask}
              />
            ))
          )}
        </div>
      </main>
    </AppShell>
  );
}
