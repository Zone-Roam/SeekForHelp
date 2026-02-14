"use client";

import { ArrowLeft, FileText, Shield, HelpCircle, Settings, ChevronRight, Star, Award } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const menuSections = [
  {
    title: "我的服务",
    items: [
      { icon: FileText, label: "我的发布", desc: "查看已发布的任务", href: "/my-tasks" },
      { icon: Award, label: "接单记录", desc: "查看已完成的任务", href: "/my-orders" },
    ],
  },
  {
    title: "账号安全",
    items: [
      { icon: Shield, label: "实名认证", desc: "提升信任度", href: "/verify" },
      { icon: Settings, label: "设置", desc: "账号与隐私", href: "/settings" },
    ],
  },
  {
    title: "更多",
    items: [
      { icon: HelpCircle, label: "帮助中心", desc: "常见问题解答", href: "/help" },
    ],
  },
];

export default function ProfilePage() {
  const user = {
    nickname: "小明同学",
    completedTasks: 23,
    rating: 4.8,
    level: "信赖达人",
  };

  return (
    <div className="mobile-container min-h-dvh bg-background">
      {/* Header */}
      <header className="sticky top-0 z-header bg-white/80 backdrop-blur-lg border-b border-black/[0.04]">
        <div className="flex items-center gap-3 px-5 h-14">
          <Link href="/" className="flex-shrink-0" aria-label="返回">
            <ArrowLeft className="size-5 text-gray-600" aria-hidden="true" />
          </Link>
          <h1 className="text-lg font-semibold">我的</h1>
        </div>
      </header>

      <main className="px-5 py-6 space-y-6">
        {/* Profile card */}
        <section className="bg-white rounded-2xl ring-1 ring-black/[0.04] shadow-sm p-5">
          <div className="flex items-center gap-4">
            <div className="size-16 rounded-2xl bg-orange-500 flex items-center justify-center text-white text-2xl font-bold shadow-md">
              {user.nickname.charAt(0)}
            </div>
            <div className="flex-1">
              <h2 className="text-lg font-semibold text-gray-900">{user.nickname}</h2>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs bg-orange-50 text-orange-600 px-2 py-0.5 rounded-full font-medium">
                  {user.level}
                </span>
                <span className="flex items-center gap-1 text-xs text-gray-400">
                  <Star className="size-3 text-amber-400 fill-amber-400" aria-hidden="true" />
                  {user.rating}
                </span>
              </div>
            </div>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-4 mt-5 pt-5 border-t border-gray-100">
            <div className="text-center">
              <p className="text-xl font-bold tabular-nums text-gray-900">{user.completedTasks}</p>
              <p className="text-xs text-gray-400 mt-0.5">完成任务</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-bold tabular-nums text-gray-900">98%</p>
              <p className="text-xs text-gray-400 mt-0.5">好评率</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-bold tabular-nums text-gray-900">7</p>
              <p className="text-xs text-gray-400 mt-0.5">连续活跃</p>
            </div>
          </div>
        </section>

        {/* Menu sections */}
        {menuSections.map((section) => (
          <section key={section.title}>
            <h3 className="text-sm font-medium text-gray-400 mb-2.5 px-1">{section.title}</h3>
            <div className="bg-white rounded-2xl ring-1 ring-black/[0.04] shadow-sm divide-y divide-gray-100">
              {section.items.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center gap-3.5 px-4 py-3.5 active:bg-gray-50"
                  >
                    <div className="size-10 rounded-xl bg-gray-50 flex items-center justify-center">
                      <Icon className="size-5 text-gray-500" aria-hidden="true" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[15px] font-medium text-gray-900">{item.label}</p>
                      <p className="text-xs text-gray-400">{item.desc}</p>
                    </div>
                    <ChevronRight className="size-4 text-gray-300" aria-hidden="true" />
                  </Link>
                );
              })}
            </div>
          </section>
        ))}

        {/* Version */}
        <p className="text-center text-xs text-gray-300 pb-4">SeekForHelp v0.1.0</p>
      </main>
    </div>
  );
}
