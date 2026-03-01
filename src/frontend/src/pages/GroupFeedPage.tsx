import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Link, useParams } from "@tanstack/react-router";
import { ArrowLeft, Clock, Coins, Plus, Users } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { ImageUpload } from "../components/ImageUpload";
import { Navbar } from "../components/Navbar";
import { useApp } from "../context/AppContext";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import type { Group } from "../types";
import {
  getBountyBadgeStyle,
  getBountyClass,
  getStatusBadgeStyle,
  timeAgo,
} from "../utils/format";

export function GroupFeedPage() {
  const params = useParams({ from: "/groups/$groupId" });
  const groupId = Number.parseInt(params.groupId, 10);

  const { identity } = useInternetIdentity();
  const { state, getStudent, postProblem } = useApp();

  const [postOpen, setPostOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [bounty, setBounty] = useState(10);
  const [image, setImage] = useState<string | undefined>();
  const [submitting, setSubmitting] = useState(false);

  const principalId = identity?.getPrincipal().toString() ?? "";
  const student = getStudent(principalId);

  const group: Group | undefined = state.groups.find((g) => g.id === groupId);
  const problems = state.problems
    .filter((p) => p.groupId === groupId)
    .sort((a, b) => b.createdAt - a.createdAt);

  const isMember = group?.memberIds.includes(principalId) ?? false;

  if (!group) {
    return (
      <div className="min-h-screen bg-mesh">
        <Navbar />
        <main className="max-w-7xl mx-auto px-4 py-16 text-center">
          <h2 className="font-display text-2xl font-bold">Group not found</h2>
          <Link to="/groups">
            <Button className="mt-4">Back to Groups</Button>
          </Link>
        </main>
      </div>
    );
  }

  const handlePost = async () => {
    if (!student) return;
    if (!title.trim() || !description.trim()) {
      toast.error("Please fill in all required fields.");
      return;
    }
    if (bounty < 5) {
      toast.error("Minimum bounty is 5 tokens.");
      return;
    }
    if (student.balance < bounty) {
      toast.error("Insufficient token balance.");
      return;
    }

    setSubmitting(true);
    try {
      postProblem({
        groupId,
        authorId: principalId,
        authorName: student.name,
        title: title.trim(),
        description: description.trim(),
        imageUrl: image,
        bounty,
      });
      toast.success("Problem posted! Students can now submit solutions.");
      setPostOpen(false);
      setTitle("");
      setDescription("");
      setBounty(10);
      setImage(undefined);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-mesh">
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        {/* Back + header */}
        <div className="mb-8">
          <Link to="/groups">
            <Button
              variant="ghost"
              size="sm"
              className="mb-4 text-muted-foreground gap-2 -ml-2"
            >
              <ArrowLeft className="h-4 w-4" />
              All Groups
            </Button>
          </Link>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
            <div>
              <Badge className="bg-secondary text-muted-foreground mb-2">
                {group.department}
              </Badge>
              <h1 className="font-display text-3xl font-black">
                {group.subject}
              </h1>
              <div className="flex items-center gap-2 mt-1 text-muted-foreground text-sm">
                <Users className="h-4 w-4" />
                <span>{group.memberIds.length} members</span>
                <span>·</span>
                <span>{problems.length} problems</span>
              </div>
            </div>

            {isMember && student && (
              <Button
                onClick={() => setPostOpen(true)}
                className="bg-primary text-primary-foreground glow-teal gap-2 self-start sm:self-auto"
              >
                <Plus className="h-4 w-4" />
                Post Problem
              </Button>
            )}
          </div>
        </div>

        {/* Problems list */}
        {problems.length === 0 ? (
          <div className="text-center py-20 glass-card rounded-2xl">
            <div className="text-5xl mb-4">📐</div>
            <h3 className="font-display font-bold text-xl mb-2">
              No problems yet
            </h3>
            <p className="text-muted-foreground mb-6">
              Be the first to post a problem in this group!
            </p>
            {isMember && (
              <Button onClick={() => setPostOpen(true)} className="gap-2">
                <Plus className="h-4 w-4" />
                Post the First Problem
              </Button>
            )}
            {!isMember && (
              <p className="text-muted-foreground text-sm">
                Join the group to post problems.
              </p>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {problems.map((problem, i) => {
              const answerCount = state.answers.filter(
                (a) => a.problemId === problem.id,
              ).length;
              const acceptedCount = state.answers.filter(
                (a) => a.problemId === problem.id && a.isAccepted,
              ).length;

              return (
                <motion.div
                  key={problem.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <Link
                    to="/problems/$problemId"
                    params={{ problemId: problem.id }}
                  >
                    <div
                      className={`glass-card rounded-xl p-5 hover:shadow-card-hover transition-all cursor-pointer ${getBountyClass(problem.bounty)}`}
                    >
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <h3 className="font-display font-bold text-base leading-tight flex-1">
                          {problem.title}
                        </h3>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${getBountyBadgeStyle(problem.bounty)}`}
                          >
                            <Coins className="h-3 w-3" />
                            {problem.bounty}
                          </span>
                        </div>
                      </div>

                      <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
                        {problem.description}
                      </p>

                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <div className="flex items-center gap-2">
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs ${getStatusBadgeStyle(problem.status)}`}
                          >
                            {problem.status.charAt(0).toUpperCase() +
                              problem.status.slice(1)}
                          </span>
                          <span className="text-muted-foreground text-xs">
                            {answerCount} answer{answerCount !== 1 ? "s" : ""}
                            {acceptedCount > 0 && (
                              <span className="text-emerald-400 ml-1">
                                · {acceptedCount} accepted
                              </span>
                            )}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          {timeAgo(problem.createdAt)}
                          <span className="mx-1">·</span>
                          <span>{problem.authorName}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        )}
      </main>

      {/* Post Problem Dialog */}
      <Dialog open={postOpen} onOpenChange={setPostOpen}>
        <DialogContent className="max-w-lg bg-card border-border">
          <DialogHeader>
            <DialogTitle className="font-display text-xl font-bold">
              Post a Problem
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 mt-2">
            <div>
              <Label className="text-sm font-medium mb-2 block">
                Problem Title <span className="text-destructive">*</span>
              </Label>
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Finding Thevenin equivalent circuit"
                className="bg-secondary/50"
              />
            </div>

            <div>
              <Label className="text-sm font-medium mb-2 block">
                Description <span className="text-destructive">*</span>
              </Label>
              <Textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe your problem in detail. Include any relevant values, equations, or context..."
                rows={4}
                className="bg-secondary/50 resize-none"
              />
            </div>

            <div>
              <Label className="text-sm font-medium mb-2 block">
                Attach Image (optional)
              </Label>
              <ImageUpload
                value={image}
                onChange={setImage}
                label="Upload diagram / photo"
              />
            </div>

            <div>
              <Label className="text-sm font-medium mb-2 block">
                Bounty (tokens) <span className="text-destructive">*</span>
              </Label>
              <div className="flex items-center gap-3">
                <Input
                  type="number"
                  value={bounty}
                  onChange={(e) =>
                    setBounty(Math.max(5, Number.parseInt(e.target.value) || 5))
                  }
                  min={5}
                  max={student?.balance ?? 100}
                  className="bg-secondary/50 w-32"
                />
                <span className="text-muted-foreground text-sm">
                  Balance: {student?.balance ?? 0} tokens
                </span>
              </div>
              {student && bounty > student.balance && (
                <p className="text-destructive text-xs mt-1">
                  Insufficient balance. You have {student.balance} tokens.
                </p>
              )}
              <p className="text-muted-foreground text-xs mt-1">
                Minimum 5 tokens.
              </p>
            </div>
          </div>

          <div className="flex gap-3 mt-2">
            <Button
              variant="outline"
              onClick={() => setPostOpen(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              onClick={handlePost}
              disabled={
                submitting ||
                !title.trim() ||
                !description.trim() ||
                bounty < 5 ||
                (student ? bounty > student.balance : true)
              }
              className="flex-1 bg-primary text-primary-foreground gap-2"
            >
              <Coins className="h-4 w-4" />
              {submitting ? "Posting..." : `Post (${bounty} tokens)`}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
