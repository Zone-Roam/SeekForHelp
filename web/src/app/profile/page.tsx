"use client";

import { FileText, Shield, HelpCircle, Settings, ChevronRight, Heart, HandHeart, MessageCircle } from "lucide-react";
import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { ThankYouNote } from "@/types";

const menuSections = [
  {
    title: "我的服务",
    items: [
      { icon: FileText, label: "我的求助", desc: "查看已发布的求助", href: "/my-tasks" },
      { icon: HandHeart, label: "帮助记录", desc: "查看帮过的忙", href: "/my-orders" },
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

const mockThankYouNotes: ThankYouNote[] = [
  {
    id: "1",
    fromNickname: "小王",
    content: "太感谢了！你的照片帮了大忙！",
    taskTitle: "三里屯排队情况",
    createdAt: new Date(Date.now() - 2 * 3600 * 1000),
  },
  {
    id: "2",
    fromNickname: "阿杰",
    content: "信息很及时，谢谢！",
    taskTitle: "朝阳大悦城营业状况",
    createdAt: new Date(Date.now() - 24 * 3600 * 1000),
  },
  {
    id: "3",
    fromNickname: "老李",
    content: "帮了大忙，非常感谢你的耐心！",
    taskTitle: "朝阳医院排队人数",
    createdAt: new Date(Date.now() - 3 * 24 * 3600 * 1000),
  },
];

export default function ProfilePage() {
  const user = {
    nickname: "小明同学",
    timesHelped: 23,
    timesChosenAsBest: 15,
    thankYouNotes: 12,
    joinedAt: new Date(Date.now() - 90 * 24 * 3600 * 1000),
  };

  const monthsSinceJoined = Math.max(1, Math.floor((Date.now() - user.joinedAt.getTime()) / (30 * 24 * 3600 * 1000)));

  return (
    <AppShell>
      {/* Header */}
      <header className="sticky top-0 z-header bg-white/80 backdrop-blur-lg border-b border-black/[0.04]">
        <div className="px-5 h-14 flex items-center">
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
              <p className="text-sm text-gray-400 mt-0.5">
                热心邻居 · 加入 {monthsSinceJoined} 个月
              </p>
            </div>
          </div>

          {/* Stats row — gratitude-based */}
          <div className="grid grid-cols-3 gap-4 mt-5 pt-5 border-t border-gray-100">
            <div className="text-center">
              <p className="text-xl font-bold tabular-nums text-gray-900">{user.timesHelped}</p>
              <p className="text-xs text-gray-400 mt-0.5">帮助过</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-bold tabular-nums text-gray-900">{user.timesChosenAsBest}</p>
              <p className="text-xs text-gray-400 mt-0.5">被选为最佳</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-bold tabular-nums text-gray-900">{user.thankYouNotes}</p>
              <p className="text-xs text-gray-400 mt-0.5">收到感谢</p>
            </div>
          </div>
        </section>

        {/* Thank-you notes */}
        {mockThankYouNotes.length > 0 && (
          <section>
            <div className="flex items-center gap-1.5 mb-3 px-1">
              <Heart className="size-4 text-orange-500" aria-hidden="true" />
              <h3 className="text-sm font-medium text-gray-700">最近收到的感谢</h3>
            </div>
            <div className="space-y-2.5">
              {mockThankYouNotes.map((note) => (
                <div
                  key={note.id}
                  className="bg-white rounded-2xl ring-1 ring-black/[0.04] shadow-sm p-4"
                >
                  <div className="flex items-start gap-3">
                    <MessageCircle className="size-4 text-orange-400 mt-0.5 flex-shrink-0" aria-hidden="true" />
                    <div className="flex-1 min-w-0">
                      <p className="text-[15px] text-gray-700 leading-relaxed">
                        &ldquo;{note.content}&rdquo;
                      </p>
                      <p className="text-xs text-gray-400 mt-1.5">
                        —— {note.fromNickname} · {note.taskTitle}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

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
        <p className="text-center text-xs text-gray-300 pb-4">街探 v0.2.0</p>
      </main>
    </AppShell>
  );
}
