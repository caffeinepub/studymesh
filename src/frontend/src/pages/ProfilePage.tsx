import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Calendar,
  Coins,
  Edit3,
  GraduationCap,
  MapPin,
  Save,
  User,
  Users,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { Navbar } from "../components/Navbar";
import { useApp } from "../context/AppContext";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

export function ProfilePage() {
  const { identity } = useInternetIdentity();
  const { state, getStudent, updateStudent } = useApp();

  const principalId = identity?.getPrincipal().toString() ?? "";
  const student = getStudent(principalId);

  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(student?.name ?? "");

  if (!student) return null;

  const myProblems = state.problems.filter((p) => p.authorId === principalId);
  const myAnswers = state.answers.filter((a) => a.authorId === principalId);
  const acceptedAnswers = myAnswers.filter((a) => a.isAccepted);
  const myGroups = state.groups.filter((g) =>
    g.memberIds.includes(principalId),
  );

  const handleSave = () => {
    if (!name.trim()) {
      toast.error("Name cannot be empty.");
      return;
    }
    updateStudent(principalId, { name: name.trim() });
    setEditing(false);
    toast.success("Profile updated!");
  };

  const handleCancel = () => {
    setName(student.name);
    setEditing(false);
  };

  const initials = student.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="min-h-screen bg-mesh">
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="font-display text-4xl font-black mb-2">
            My <span className="gradient-text">Profile</span>
          </h1>
        </motion.div>

        {/* Profile card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card rounded-2xl p-7 mb-6"
        >
          <div className="flex items-start gap-5 mb-6">
            <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center flex-shrink-0">
              <span className="font-display text-2xl font-black text-primary">
                {initials}
              </span>
            </div>
            <div className="flex-1">
              {editing ? (
                <div className="flex items-center gap-2">
                  <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="bg-secondary/50 h-9 text-lg font-bold"
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleSave();
                      if (e.key === "Escape") handleCancel();
                    }}
                    autoFocus
                  />
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={handleSave}
                    className="text-emerald-400 hover:text-emerald-300 hover:bg-emerald-400/10"
                  >
                    <Save className="h-4 w-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={handleCancel}
                    className="text-muted-foreground"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <h2 className="font-display text-xl font-bold">
                    {student.name}
                  </h2>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => {
                      setName(student.name);
                      setEditing(true);
                    }}
                    className="h-7 w-7 text-muted-foreground hover:text-foreground"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              )}
              <p className="text-muted-foreground text-sm mt-0.5">
                {student.email}
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <InfoRow
              icon={GraduationCap}
              label="Qualification"
              value={`${student.qualification} — ${student.degreeLevel}`}
            />
            <InfoRow
              icon={MapPin}
              label="Location"
              value={`${student.region}, ${student.country}`}
            />
            <InfoRow
              icon={Coins}
              label="Token Balance"
              value={`${student.balance} tokens`}
            />
            <InfoRow
              icon={Calendar}
              label="Member Since"
              value={new Date(student.joinedAt).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            />
          </div>

          {/* Departments */}
          <div className="mt-5 pt-5 border-t border-border/40">
            <Label className="text-xs text-muted-foreground uppercase tracking-wider mb-3 block">
              Departments
            </Label>
            <div className="flex flex-wrap gap-2">
              {student.departments.map((d) => (
                <Badge
                  key={d}
                  className="bg-primary/10 text-primary border-primary/30"
                >
                  {d}
                </Badge>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card rounded-xl p-6 mb-6"
        >
          <h2 className="font-display font-bold text-lg mb-4 flex items-center gap-2">
            <User className="h-5 w-5 text-primary" />
            Activity
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              {
                label: "Problems Posted",
                value: myProblems.length,
                color: "text-primary",
              },
              {
                label: "Answers Given",
                value: myAnswers.length,
                color: "text-emerald-400",
              },
              {
                label: "Accepted Answers",
                value: acceptedAnswers.length,
                color: "text-amber-400",
              },
              {
                label: "Groups Joined",
                value: myGroups.length,
                color: "text-violet-400",
              },
            ].map(({ label, value, color }) => (
              <div
                key={label}
                className="text-center p-3 rounded-lg bg-secondary/30"
              >
                <div className={`font-display text-2xl font-black ${color}`}>
                  {value}
                </div>
                <div className="text-muted-foreground text-xs mt-0.5">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* My groups */}
        {myGroups.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card rounded-xl p-6"
          >
            <h2 className="font-display font-bold text-lg mb-4 flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              My Groups
            </h2>
            <div className="flex flex-wrap gap-2">
              {myGroups.map((g) => (
                <Badge
                  key={g.id}
                  className="bg-secondary text-muted-foreground border-border/60"
                >
                  {g.subject}
                </Badge>
              ))}
            </div>
          </motion.div>
        )}

        {/* Principal ID */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-6 p-4 rounded-xl bg-secondary/30 border border-border/40"
        >
          <Label className="text-xs text-muted-foreground uppercase tracking-wider mb-2 block">
            Identity (Principal ID)
          </Label>
          <code className="font-mono-code text-xs text-muted-foreground break-all">
            {principalId}
          </code>
        </motion.div>
      </main>
    </div>
  );
}

function InfoRow({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof User;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
        <Icon className="h-4 w-4 text-muted-foreground" />
      </div>
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-sm font-medium">{value}</p>
      </div>
    </div>
  );
}
