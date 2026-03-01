import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowDownLeft,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Coins,
  Gift,
  Play,
  Plus,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { Navbar } from "../components/Navbar";
import { useApp } from "../context/AppContext";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import type { Transaction } from "../types";
import { timeAgo } from "../utils/format";

const txIcons: Record<Transaction["type"], typeof Coins> = {
  membership_fee: ArrowDownLeft,
  bounty_posted: TrendingDown,
  payout_received: TrendingUp,
  deposit: Plus,
};

const txColors: Record<Transaction["type"], string> = {
  membership_fee: "text-red-400",
  bounty_posted: "text-orange-400",
  payout_received: "text-emerald-400",
  deposit: "text-blue-400",
};

const txLabels: Record<Transaction["type"], string> = {
  membership_fee: "Membership Fee",
  bounty_posted: "Bounty Posted",
  payout_received: "Payout Received",
  deposit: "Token Deposit",
};

export function WalletPage() {
  const { identity } = useInternetIdentity();
  const { state, getStudent, addTokens, processPayouts } = useApp();

  const principalId = identity?.getPrincipal().toString() ?? "";
  const student = getStudent(principalId);
  if (!student) return null;

  const pendingPayouts = state.payouts.filter(
    (p) => !p.paid && p.recipientId === principalId,
  );
  const paidPayouts = state.payouts.filter(
    (p) => p.paid && p.recipientId === principalId,
  );

  const totalEarned = student.transactionHistory
    .filter((t) => t.type === "payout_received")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalSpent = student.transactionHistory
    .filter((t) => t.type === "bounty_posted" || t.type === "membership_fee")
    .reduce((sum, t) => sum + t.amount, 0);

  const handleAddTokens = () => {
    addTokens(principalId, 50);
    toast.success("50 tokens added to your balance!", { icon: "💰" });
  };

  const handleProcessPayouts = () => {
    if (pendingPayouts.length === 0) {
      toast.info("No pending payouts to process.");
      return;
    }
    processPayouts();
    const total = pendingPayouts.reduce((s, p) => s + p.amount, 0);
    toast.success(
      `Received ${total} tokens from ${pendingPayouts.length} payout(s)!`,
      {
        icon: "🎉",
      },
    );
  };

  return (
    <div className="min-h-screen bg-mesh">
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="font-display text-4xl font-black mb-2">
            My <span className="gradient-text">Wallet</span>
          </h1>
          <p className="text-muted-foreground">
            Track your tokens, payouts, and history.
          </p>
        </motion.div>

        {/* Balance card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="glass-card rounded-2xl p-8 mb-6 glow-gold"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="text-muted-foreground text-sm mb-1">
                Current Balance
              </p>
              <div className="flex items-center gap-3">
                <Coins className="h-8 w-8 text-amber-400" />
                <span className="font-display text-5xl font-black gradient-text-gold">
                  {student.balance}
                </span>
                <span className="text-muted-foreground text-lg">tokens</span>
              </div>
            </div>
            <Button
              size="lg"
              onClick={handleAddTokens}
              className="bg-amber-600 hover:bg-amber-500 text-white border-0 gap-2"
            >
              <Plus className="h-5 w-5" />
              Add 50 Tokens
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-border/40">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 text-emerald-400 mb-1">
                <ArrowUpRight className="h-4 w-4" />
                <span className="font-display font-bold text-xl">
                  {totalEarned}
                </span>
              </div>
              <p className="text-muted-foreground text-xs">Total Earned</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 text-orange-400 mb-1">
                <ArrowDownLeft className="h-4 w-4" />
                <span className="font-display font-bold text-xl">
                  {totalSpent}
                </span>
              </div>
              <p className="text-muted-foreground text-xs">Total Spent</p>
            </div>
          </div>
        </motion.div>

        {/* Pending payouts */}
        {pendingPayouts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="glass-card rounded-xl p-5 mb-6 border-amber-600/30"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-lg flex items-center gap-2">
                <Clock className="h-5 w-5 text-amber-400" />
                Pending Payouts
              </h2>
              <Button
                size="sm"
                onClick={handleProcessPayouts}
                className="bg-amber-600 hover:bg-amber-500 text-white border-0 gap-2"
              >
                <Play className="h-4 w-4" />
                Process Now
              </Button>
            </div>
            <div className="space-y-3">
              {pendingPayouts.map((payout) => {
                const problem = state.problems.find(
                  (p) => p.id === payout.problemId,
                );
                return (
                  <div
                    key={payout.id}
                    className="flex items-center justify-between py-2 border-b border-border/40 last:border-0"
                  >
                    <div>
                      <p className="text-sm font-medium">
                        Accepted answer payout
                      </p>
                      {problem && (
                        <p className="text-xs text-muted-foreground truncate max-w-xs">
                          {problem.title}
                        </p>
                      )}
                      <p className="text-xs text-muted-foreground">
                        {timeAgo(payout.scheduledAt)}
                      </p>
                    </div>
                    <Badge className="bg-amber-900/40 text-amber-300 border-amber-600/50 font-mono-code">
                      +{payout.amount} tokens
                    </Badge>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Paid payouts */}
        {paidPayouts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card rounded-xl p-5 mb-6"
          >
            <h2 className="font-display font-bold text-lg mb-4 flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              Paid Payouts
            </h2>
            <div className="space-y-3">
              {paidPayouts.map((payout) => {
                const problem = state.problems.find(
                  (p) => p.id === payout.problemId,
                );
                return (
                  <div
                    key={payout.id}
                    className="flex items-center justify-between py-2 border-b border-border/40 last:border-0"
                  >
                    <div>
                      <p className="text-sm font-medium">Payout received</p>
                      {problem && (
                        <p className="text-xs text-muted-foreground truncate max-w-xs">
                          {problem.title}
                        </p>
                      )}
                    </div>
                    <Badge className="bg-emerald-900/40 text-emerald-400 border-emerald-600/50 font-mono-code">
                      +{payout.amount} tokens
                    </Badge>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Transaction history */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="glass-card rounded-xl p-5"
        >
          <h2 className="font-display font-bold text-lg mb-4 flex items-center gap-2">
            <Gift className="h-5 w-5 text-primary" />
            Transaction History
          </h2>

          {student.transactionHistory.length === 0 ? (
            <div className="text-center py-8">
              <Coins className="h-10 w-10 text-muted-foreground/40 mx-auto mb-3" />
              <p className="text-muted-foreground text-sm">
                No transactions yet.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {student.transactionHistory.map((tx) => {
                const Icon = txIcons[tx.type];
                const color = txColors[tx.type];
                const isPositive =
                  tx.type === "payout_received" || tx.type === "deposit";
                return (
                  <div
                    key={tx.id}
                    className="flex items-center gap-3 py-3 border-b border-border/40 last:border-0"
                  >
                    <div
                      className={`w-9 h-9 rounded-lg bg-secondary/60 flex items-center justify-center ${color}`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">{txLabels[tx.type]}</p>
                      <p className="text-xs text-muted-foreground truncate">
                        {tx.description}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {timeAgo(tx.timestamp)}
                      </p>
                    </div>
                    <span
                      className={`font-mono-code font-semibold text-sm ${
                        isPositive ? "text-emerald-400" : "text-orange-400"
                      }`}
                    >
                      {isPositive ? "+" : "-"}
                      {tx.amount}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </motion.div>
      </main>
    </div>
  );
}
