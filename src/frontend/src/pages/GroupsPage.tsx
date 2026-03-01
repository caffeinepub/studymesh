import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Search, Users } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { Navbar } from "../components/Navbar";
import { useApp } from "../context/AppContext";
import { ENGINEERING_DEPARTMENTS } from "../data/seedData";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

export function GroupsPage() {
  const { identity } = useInternetIdentity();
  const { state, joinGroup, leaveGroup } = useApp();

  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");

  const principalId = identity?.getPrincipal().toString() ?? "";

  const filtered = state.groups.filter((g) => {
    const matchesDept = activeTab === "All" || g.department === activeTab;
    const matchesSearch =
      !search ||
      g.subject.toLowerCase().includes(search.toLowerCase()) ||
      g.department.toLowerCase().includes(search.toLowerCase());
    return matchesDept && matchesSearch;
  });

  const tabs = ["All", ...ENGINEERING_DEPARTMENTS];

  const getProblemsCount = (groupId: number) =>
    state.problems.filter((p) => p.groupId === groupId).length;

  const getOpenProblemsCount = (groupId: number) =>
    state.problems.filter((p) => p.groupId === groupId && p.status === "open")
      .length;

  return (
    <div className="min-h-screen bg-mesh">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="font-display text-4xl font-black mb-2">
            Study <span className="gradient-text">Groups</span>
          </h1>
          <p className="text-muted-foreground">
            Join groups to post problems and help your peers.
          </p>
        </motion.div>

        {/* Search + tabs */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search groups..."
              className="pl-9 bg-secondary/50"
            />
          </div>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="bg-secondary h-auto flex-wrap gap-1 p-1">
              {tabs.map((t) => (
                <TabsTrigger
                  key={t}
                  value={t}
                  className="text-xs whitespace-nowrap"
                >
                  {t === "All" ? t : t.split(" ")[0]}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        {/* Groups by department */}
        {ENGINEERING_DEPARTMENTS.filter(
          (dept) => activeTab === "All" || dept === activeTab,
        ).map((dept) => {
          const deptGroups = filtered.filter((g) => g.department === dept);
          if (deptGroups.length === 0) return null;
          return (
            <div key={dept} className="mb-10">
              <h2 className="font-display font-bold text-lg mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary inline-block" />
                {dept}
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {deptGroups.map((group, i) => {
                  const isMember = group.memberIds.includes(principalId);
                  const totalProblems = getProblemsCount(group.id);
                  const openProblems = getOpenProblemsCount(group.id);

                  return (
                    <motion.div
                      key={group.id}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className={`glass-card rounded-xl p-5 hover:shadow-card-hover transition-all border ${
                        isMember ? "border-primary/40" : "border-border/60"
                      }`}
                    >
                      {/* Header */}
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <Badge
                            className={`text-xs mb-2 ${
                              isMember
                                ? "bg-primary/15 text-primary border-primary/30"
                                : "bg-secondary text-muted-foreground"
                            }`}
                          >
                            {isMember
                              ? "Member"
                              : group.department.split(" ")[0]}
                          </Badge>
                          <h3 className="font-display font-bold text-base leading-tight">
                            {group.subject}
                          </h3>
                        </div>
                      </div>

                      {/* Stats */}
                      <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                        <span className="flex items-center gap-1">
                          <Users className="h-3 w-3" />
                          {group.memberIds.length} members
                        </span>
                        <span className="flex items-center gap-1">
                          {totalProblems} problems
                        </span>
                        {openProblems > 0 && (
                          <Badge className="bg-emerald-900/40 text-emerald-400 border-emerald-600/50 text-xs">
                            {openProblems} open
                          </Badge>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2">
                        {isMember ? (
                          <>
                            <Link
                              to="/groups/$groupId"
                              params={{ groupId: String(group.id) }}
                              className="flex-1"
                            >
                              <Button
                                size="sm"
                                className="w-full bg-primary/15 text-primary hover:bg-primary/25 border border-primary/30 gap-1"
                              >
                                Go to Group <ArrowRight className="h-3 w-3" />
                              </Button>
                            </Link>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => {
                                leaveGroup(group.id, principalId);
                                toast.info(`Left ${group.subject}`);
                              }}
                              className="border-destructive/40 text-destructive hover:bg-destructive/10 text-xs"
                            >
                              Leave
                            </Button>
                          </>
                        ) : (
                          <Button
                            size="sm"
                            className="flex-1 bg-primary text-primary-foreground"
                            onClick={() => {
                              joinGroup(group.id, principalId);
                              toast.success(`Joined ${group.subject}!`);
                            }}
                          >
                            Join Group
                          </Button>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <Users className="h-12 w-12 text-muted-foreground/40 mx-auto mb-4" />
            <h3 className="font-display font-bold text-xl mb-2">
              No groups found
            </h3>
            <p className="text-muted-foreground">
              Try a different search or filter.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
