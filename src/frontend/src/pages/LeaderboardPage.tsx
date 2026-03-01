import { Badge } from "@/components/ui/badge";
import { Coins, Medal, Trophy } from "lucide-react";
import { motion } from "motion/react";
import { Navbar } from "../components/Navbar";
import { useApp } from "../context/AppContext";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

const rankIcons = ["🥇", "🥈", "🥉"];

// Demo students for leaderboard
const DEMO_STUDENTS = [
  {
    principalId: "demo_henry",
    name: "Henry Owusu",
    qualification: "BSc Computer Engineering",
    degreeLevel: "Year 3",
    balance: 185,
  },
  {
    principalId: "demo_grace",
    name: "Grace Amponsah",
    qualification: "BEng Electrical Engineering",
    degreeLevel: "Year 4",
    balance: 162,
  },
  {
    principalId: "demo_frank",
    name: "Frank Acheampong",
    qualification: "BSc Mechanical Engineering",
    degreeLevel: "Year 3",
    balance: 148,
  },
  {
    principalId: "demo_carol",
    name: "Carol Nkemdirim",
    qualification: "BEng Civil Engineering",
    degreeLevel: "Year 2",
    balance: 134,
  },
  {
    principalId: "demo_bob",
    name: "Bob Mensah",
    qualification: "BSc Mechanical Engineering",
    degreeLevel: "Year 4",
    balance: 128,
  },
  {
    principalId: "demo_dave",
    name: "David Asante",
    qualification: "BEng Electrical Engineering",
    degreeLevel: "Year 3",
    balance: 115,
  },
  {
    principalId: "demo_eve",
    name: "Eve Quartey",
    qualification: "BSc Computer Engineering",
    degreeLevel: "Year 2",
    balance: 102,
  },
  {
    principalId: "demo_alice",
    name: "Alice Okonkwo",
    qualification: "BEng Civil Engineering",
    degreeLevel: "Year 3",
    balance: 97,
  },
];

export function LeaderboardPage() {
  const { identity } = useInternetIdentity();
  const { state } = useApp();

  const principalId = identity?.getPrincipal().toString() ?? "";

  // Merge real students with demo students
  const allStudents = [
    ...Object.values(state.students).map((s) => ({
      principalId: s.principalId,
      name: s.name,
      qualification: s.qualification,
      degreeLevel: s.degreeLevel,
      balance: s.balance,
    })),
    ...DEMO_STUDENTS,
  ]
    .filter(
      (s, idx, arr) =>
        arr.findIndex((x) => x.principalId === s.principalId) === idx,
    )
    .sort((a, b) => b.balance - a.balance);

  return (
    <div className="min-h-screen bg-mesh">
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <div className="w-16 h-16 rounded-2xl bg-amber-900/30 border border-amber-600/40 flex items-center justify-center mx-auto mb-4">
            <Trophy className="h-8 w-8 text-amber-400" />
          </div>
          <h1 className="font-display text-4xl font-black mb-2">
            <span className="gradient-text-gold">Leaderboard</span>
          </h1>
          <p className="text-muted-foreground">
            Top students by token balance. Keep helping peers to climb the
            ranks.
          </p>
        </motion.div>

        {/* Top 3 podium */}
        {allStudents.length >= 3 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="flex items-end justify-center gap-4 mb-10"
          >
            {/* 2nd */}
            <div className="text-center flex-1">
              <div className="text-3xl mb-2">{rankIcons[1]}</div>
              <div className="glass-card rounded-xl p-3 h-24 flex flex-col items-center justify-end">
                <div className="font-display font-bold text-sm truncate w-full text-center">
                  {allStudents[1].name.split(" ")[0]}
                </div>
                <div className="flex items-center gap-1 mt-1">
                  <Coins className="h-3 w-3 text-slate-400" />
                  <span className="font-mono-code text-slate-300 text-sm font-bold">
                    {allStudents[1].balance}
                  </span>
                </div>
              </div>
            </div>
            {/* 1st */}
            <div className="text-center flex-1">
              <div className="text-4xl mb-2">{rankIcons[0]}</div>
              <div className="glass-card rounded-xl p-3 h-32 flex flex-col items-center justify-end glow-gold border-amber-600/40">
                <div className="font-display font-bold truncate w-full text-center">
                  {allStudents[0].name.split(" ")[0]}
                </div>
                <div className="flex items-center gap-1 mt-1">
                  <Coins className="h-3.5 w-3.5 text-amber-400" />
                  <span className="font-mono-code gradient-text-gold text-base font-black">
                    {allStudents[0].balance}
                  </span>
                </div>
              </div>
            </div>
            {/* 3rd */}
            <div className="text-center flex-1">
              <div className="text-3xl mb-2">{rankIcons[2]}</div>
              <div className="glass-card rounded-xl p-3 h-20 flex flex-col items-center justify-end">
                <div className="font-display font-bold text-sm truncate w-full text-center">
                  {allStudents[2].name.split(" ")[0]}
                </div>
                <div className="flex items-center gap-1 mt-1">
                  <Coins className="h-3 w-3 text-amber-700" />
                  <span className="font-mono-code text-amber-700 text-sm font-bold">
                    {allStudents[2].balance}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Full list */}
        <div className="glass-card rounded-2xl overflow-hidden">
          {allStudents.map((student, i) => {
            const isCurrentUser = student.principalId === principalId;
            const rank = i + 1;

            return (
              <motion.div
                key={student.principalId}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                className={`flex items-center gap-4 px-5 py-4 border-b border-border/40 last:border-0 transition-colors ${
                  isCurrentUser ? "bg-primary/10" : "hover:bg-secondary/30"
                }`}
              >
                {/* Rank */}
                <div className="w-8 flex justify-center">
                  {rank <= 3 ? (
                    <span className="text-lg">{rankIcons[rank - 1]}</span>
                  ) : (
                    <span className="font-mono-code text-muted-foreground font-bold text-sm">
                      #{rank}
                    </span>
                  )}
                </div>

                {/* Avatar */}
                <div className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                  <span className="font-display font-bold text-sm text-muted-foreground">
                    {student.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .slice(0, 2)
                      .toUpperCase()}
                  </span>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm truncate">
                      {student.name}
                    </span>
                    {isCurrentUser && (
                      <Badge className="bg-primary/20 text-primary border-primary/40 text-xs">
                        You
                      </Badge>
                    )}
                  </div>
                  <div className="text-xs text-muted-foreground truncate">
                    {student.qualification} · {student.degreeLevel}
                  </div>
                </div>

                {/* Balance */}
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <Coins className="h-4 w-4 text-amber-400" />
                  <span className="font-mono-code font-bold text-sm gradient-text-gold">
                    {student.balance}
                  </span>
                </div>

                {rank === 1 && (
                  <Medal className="h-4 w-4 text-amber-400 flex-shrink-0" />
                )}
              </motion.div>
            );
          })}

          {allStudents.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              <Trophy className="h-10 w-10 mx-auto mb-3 opacity-40" />
              <p>No students yet. Be the first to join!</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
