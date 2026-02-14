"use client";

import { ArrowUpRight, ArrowDownLeft, Heart, Coins, Clock, ChevronRight } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const mockTransactions = [
  { id: "1", type: "reward" as const, title: "帮助了小王 · 三里屯排队", amount: 50, time: "今天 14:23" },
  { id: "2", type: "expense" as const, title: "求助 · 地铁人流情况", amount: -30, time: "今天 12:05" },
  { id: "3", type: "reward" as const, title: "帮助了阿杰 · 商场营业状态", amount: 80, time: "昨天 18:40" },
  { id: "4", type: "reward" as const, title: "帮助了老李 · 医院排队人数", amount: 60, time: "昨天 15:22" },
  { id: "5", type: "expense" as const, title: "求助 · 停车场情况", amount: -40, time: "2天前" },
];

export default function WalletPage() {
  const balance = 1250;

  return (
    <AppShell>
      {/* Header */}
      <header className="sticky top-0 z-header bg-white/80 backdrop-blur-lg border-b border-black/[0.04]">
        <div className="px-5 h-14 flex items-center">
          <h1 className="text-lg font-semibold">我的钱包</h1>
        </div>
      </header>

      <main className="px-5 py-6 space-y-6">
        {/* Balance card */}
        <section className="bg-orange-500 rounded-3xl p-6 relative overflow-hidden">
          <div className="relative">
            <div className="flex items-center gap-2 mb-4">
              <Coins className="size-5 text-white/70" aria-hidden="true" />
              <span className="text-white/70 text-sm">可用余额</span>
            </div>
            <div className="flex items-baseline gap-1 mb-1">
              <span className="text-5xl font-bold text-white tabular-nums">{balance.toLocaleString()}</span>
              <span className="text-lg font-medium text-white/70">积分</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm text-white/60">
              <Heart className="size-3.5" aria-hidden="true" />
              <span>本周帮助了 3 个人</span>
            </div>
          </div>
        </section>

        {/* Action buttons */}
        <section className="grid grid-cols-2 gap-3">
          <Button variant="secondary" size="lg" className="gap-2.5">
            <div className="size-8 rounded-lg bg-orange-50 flex items-center justify-center">
              <ArrowDownLeft className="size-4 text-orange-500" aria-hidden="true" />
            </div>
            充值
          </Button>
          <Button variant="secondary" size="lg" className="gap-2.5">
            <div className="size-8 rounded-lg bg-emerald-50 flex items-center justify-center">
              <ArrowUpRight className="size-4 text-emerald-500" aria-hidden="true" />
            </div>
            提现
          </Button>
        </section>

        {/* Transactions */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">最近账单</h2>
            <button className="text-sm text-gray-400 flex items-center gap-0.5">
              查看全部
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          </div>

          <div className="bg-white rounded-2xl ring-1 ring-black/[0.04] shadow-sm divide-y divide-gray-100">
            {mockTransactions.map((txn) => (
              <div key={txn.id} className="flex items-center gap-3.5 px-4 py-3.5">
                <div className={cn(
                  "size-10 rounded-xl flex items-center justify-center",
                  txn.type === "reward" ? "bg-emerald-50 text-emerald-500" : "bg-red-50 text-red-500"
                )}>
                  {txn.type === "reward" ? (
                    <ArrowDownLeft className="size-4" aria-hidden="true" />
                  ) : (
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-[15px] font-medium text-gray-900 truncate">{txn.title}</p>
                  <p className="text-xs text-gray-400 flex items-center gap-1 mt-0.5">
                    <Clock className="size-3" aria-hidden="true" />
                    {txn.time}
                  </p>
                </div>

                <p className={cn(
                  "text-[15px] font-semibold tabular-nums",
                  txn.amount > 0 ? "text-emerald-500" : "text-red-500"
                )}>
                  {txn.amount > 0 ? "+" : ""}{txn.amount}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </AppShell>
  );
}
