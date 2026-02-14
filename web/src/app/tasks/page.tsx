"use client";

import { useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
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
    type: "confirm",
    title: "确认朝阳医院急诊科排队人数",
    location: { name: "朝阳区·朝阳医院", lat: 39.926, lng: 116.443 },
    reward: 60,
    duration: 20,
    distance: 800,
    status: "pending",
    publisherId: "user-4",
    createdAt: new Date(),
    expiresAt: new Date(Date.now() + 20 * 60 * 1000),
  },
];

const filters = ["离我最近", "最新求助", "回应最少"];

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [activeFilter, setActiveFilter] = useState("离我最近");

  const handleAcceptTask = (taskId: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, status: "accepted" as const } : task
      )
    );
  };

  return (
    <AppShell>
      <header className="sticky top-0 z-header bg-background">
        <div className="px-5 pt-6 pb-3">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-gray-900 text-balance">附近求助</h1>
            <Button variant="ghost" size="icon" aria-label="筛选">
              <SlidersHorizontal className="size-5" aria-hidden="true" />
            </Button>
          </div>

          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-gray-400" aria-hidden="true" />
            <Input
              type="search"
              placeholder="搜索关键词或地址..."
              className="pl-11"
              aria-label="搜索求助"
            />
          </div>
        </div>

        <div className="flex gap-2 px-5 pb-4 overflow-x-auto">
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
      </header>

      <main className="px-5 space-y-3 pb-4">
        <p className="text-xs text-gray-400">找到 {tasks.length} 个附近求助</p>
        {tasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="size-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
              <Search className="size-7 text-gray-300" aria-hidden="true" />
            </div>
            <p className="text-gray-400 mb-4 text-pretty">没有找到相关求助</p>
            <Button variant="secondary" size="sm">刷新试试</Button>
          </div>
        ) : (
          tasks.map((task) => (
            <TaskCard key={task.id} task={task} onAccept={handleAcceptTask} />
          ))
        )}
      </main>
    </AppShell>
  );
}
