import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowRight,
  BookOpen,
  Coins,
  MessageSquare,
  Play,
  Trophy,
  Users,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { Navbar } from "../components/Navbar";
import { useApp } from "../context/AppContext";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { timeAgo } from "../utils/format";

export function DashboardPage() {
  const { identity } = useInternetIdentity();
  const { state, getStudent, joinGroup, processPayouts } = useApp();

  const principalId = identity?.getPrincipal().toString() ?? "";
  const student = getStudent(principalId);
  if (!student) return null;

  const myProblems = state.problems.filter((p) => p.authorId === principalId);
  const myAnswers = state.answers.filter((a) => a.authorId === principalId);
  const myGroups = state.groups.filter((g) =>
    g.memberIds.includes(principalId),
  );
  const suggestedGroups = state.groups
    .filter(
      (g) =>
        student.departments.includes(g.department) &&
        !g.memberIds.includes(principalId),
    )
    .slice(0, 3);

  const pendingPayouts = state.payouts.filter(
    (p) => !p.paid && p.recipientId === principalId,
  );

  const recentActivity = [
    ...myProblems.map((p) => ({
      type: "problem" as const,
      text: `Posted problem: "${p.title}"`,
      time: p.createdAt,
    })),
    ...myAnswers.map((a) => {
      const problem = state.problems.find((p) => p.id === a.problemId);
      return {
        type: "answer" as const,
        text: `Answered: "${problem?.title ?? "a problem"}"`,
        time: a.createdAt,
      };
    }),
  ]
    .sort((a, b) => b.time - a.time)
    .slice(0, 8);

  const tokensEarned = student.transactionHistory
    .filter((t) => t.type === "payout_received")
    .reduce((sum, t) => sum + t.amount, 0);

  const handleProcessPayouts = () => {
    const pending = state.payouts.filter((p) => !p.paid);
    if (pending.length === 0) {
      toast.info("No pending payouts at this time.");
      return;
    }
    processPayouts();
    toast.success(`${pending.length} payout(s) processed successfully!`);
  };

  const stats = [
    {
      icon: BookOpen,
      label: "Problems Posted",
      value: myProblems.length,
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      icon: MessageSquare,
      label: "Answers Given",
      value: myAnswers.length,
      color: "text-emerald-400",
      bg: "bg-emerald-400/10",
    },
    {
      icon: Trophy,
      label: "Tokens Earned",
      value: tokensEarned,
      color: "text-amber-400",
      bg: "bg-amber-400/10",
    },
    {
      icon: Users,
      label: "Groups Joined",
      value: myGroups.length,
      color: "text-violet-400",
      bg: "bg-violet-400/10",
    },
  ];

  return (
    <div className="min-h-screen bg-mesh">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div>
            <h1 className="font-display text-3xl sm:text-4xl font-black">
              Welcome back,{" "}
              <span className="gradient-text">
                {student.name.split(" ")[0]}
              </span>
            </h1>
            <p className="text-muted-foreground mt-1">
              {student.qualification} · {student.degreeLevel} ·{" "}
              {student.country}
            </p>
          </div>

          {/* Balance */}
          <div className="flex items-center gap-3">
            <div className="glass-card rounded-2xl px-6 py-4 text-center glow-gold">
              <div className="flex items-center gap-2 justify-center">
                <Coins className="h-5 w-5 text-amber-400" />
                <span className="font-display text-3xl font-black gradient-text-gold">
                  {student.balance}
                </span>
              </div>
              <p className="text-muted-foreground text-xs mt-1">
                token balance
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleProcessPayouts}
              className="border-primary/40 text-primary hover:bg-primary/10 gap-2"
            >
              <Play className="h-4 w-4" />
              Process Payouts
            </Button>
          </div>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map(({ icon: Icon, label, value, color, bg }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass-card rounded-xl p-5"
            >
              <div
                className={`w-10 h-10 ${bg} rounded-lg flex items-center justify-center mb-3`}
              >
                <Icon className={`h-5 w-5 ${color}`} />
              </div>
              <div className={`font-display text-2xl font-black ${color}`}>
                {value}
              </div>
              <div className="text-muted-foreground text-sm mt-0.5">
                {label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pending payouts banner */}
        {pendingPayouts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-8 rounded-xl bg-amber-900/20 border border-amber-600/40 p-4 flex items-center gap-4"
          >
            <div className="w-10 h-10 rounded-lg bg-amber-400/20 flex items-center justify-center flex-shrink-0">
              <Coins className="h-5 w-5 text-amber-400" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-amber-300">
                {pendingPayouts.length} pending payout
                {pendingPayouts.length > 1 ? "s" : ""}
              </p>
              <p className="text-muted-foreground text-sm">
                {pendingPayouts.reduce((s, p) => s + p.amount, 0)} tokens ready
                to be claimed
              </p>
            </div>
            <Button
              size="sm"
              onClick={handleProcessPayouts}
              className="bg-amber-600 hover:bg-amber-500 text-white border-0"
            >
              Claim Now
            </Button>
          </motion.div>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Suggested groups */}
          <div className="lg:col-span-2 space-y-6">
            {suggestedGroups.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-display font-bold text-xl flex items-center gap-2">
                    <Zap className="h-5 w-5 text-primary" />
                    Suggested For You
                  </h2>
                  <Link to="/groups">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-primary gap-1"
                    >
                      View all <ArrowRight className="h-3 w-3" />
                    </Button>
                  </Link>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  {suggestedGroups.map((g) => (
                    <div
                      key={g.id}
                      className="glass-card rounded-xl p-5 hover:border-primary/40 transition-all"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <Badge className="bg-secondary text-muted-foreground text-xs mb-2">
                            {g.department}
                          </Badge>
                          <h3 className="font-semibold text-sm leading-tight">
                            {g.subject}
                          </h3>
                        </div>
                        <div className="flex items-center gap-1 text-muted-foreground text-xs">
                          <Users className="h-3 w-3" />
                          {g.memberIds.length}
                        </div>
                      </div>
                      <Button
                        size="sm"
                        className="w-full bg-primary/15 text-primary hover:bg-primary/25 border border-primary/30"
                        onClick={() => {
                          joinGroup(g.id, principalId);
                          toast.success(`Joined ${g.subject}!`);
                        }}
                      >
                        Join Now
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* My groups */}
            {myGroups.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-display font-bold text-xl flex items-center gap-2">
                    <Users className="h-5 w-5 text-primary" />
                    My Groups
                  </h2>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  {myGroups.slice(0, 4).map((g) => {
                    const openProblems = state.problems.filter(
                      (p) => p.groupId === g.id && p.status === "open",
                    ).length;
                    return (
                      <Link
                        key={g.id}
                        to="/groups/$groupId"
                        params={{ groupId: String(g.id) }}
                      >
                        <div className="glass-card rounded-xl p-5 hover:border-primary/40 transition-all cursor-pointer group">
                          <Badge className="bg-secondary text-muted-foreground text-xs mb-2">
                            {g.department}
                          </Badge>
                          <h3 className="font-semibold text-sm mb-3">
                            {g.subject}
                          </h3>
                          <div className="flex items-center justify-between text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Users className="h-3 w-3" />
                              {g.memberIds.length} members
                            </span>
                            {openProblems > 0 && (
                              <Badge className="bg-emerald-900/40 text-emerald-400 border-emerald-600/50 text-xs">
                                {openProblems} open
                              </Badge>
                            )}
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Activity feed */}
          <div>
            <h2 className="font-display font-bold text-xl mb-4 flex items-center gap-2">
              <Activity className="h-5 w-5 text-primary" />
              Recent Activity
            </h2>
            {recentActivity.length === 0 ? (
              <div className="glass-card rounded-xl p-8 text-center">
                <Activity className="h-10 w-10 text-muted-foreground/40 mx-auto mb-3" />
                <p className="text-muted-foreground text-sm">
                  No activity yet.
                </p>
                <p className="text-muted-foreground text-xs mt-1">
                  Join a group and post your first problem!
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {recentActivity.map((item, i) => (
                  <motion.div
                    key={`${item.type}-${item.time}-${i}`}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="glass-card rounded-lg px-4 py-3 flex items-start gap-3"
                  >
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                        item.type === "problem"
                          ? "bg-primary/15 text-primary"
                          : "bg-emerald-400/15 text-emerald-400"
                      }`}
                    >
                      {item.type === "problem" ? (
                        <BookOpen className="h-3.5 w-3.5" />
                      ) : (
                        <MessageSquare className="h-3.5 w-3.5" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-foreground/80 truncate">
                        {item.text}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {timeAgo(item.time)}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
