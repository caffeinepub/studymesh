import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Link, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Coins,
  MessageSquare,
  Send,
  ThumbsUp,
  User,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { ImageUpload } from "../components/ImageUpload";
import { Navbar } from "../components/Navbar";
import { useApp } from "../context/AppContext";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  getBountyBadgeStyle,
  getBountyClass,
  getStatusBadgeStyle,
  timeAgo,
} from "../utils/format";

export function ProblemDetailPage() {
  const params = useParams({ from: "/problems/$problemId" });
  const { problemId } = params;

  const { identity } = useInternetIdentity();
  const { state, getStudent, submitAnswer, voteAnswer } = useApp();

  const [answerText, setAnswerText] = useState("");
  const [answerImage, setAnswerImage] = useState<string | undefined>();
  const [submitting, setSubmitting] = useState(false);

  const principalId = identity?.getPrincipal().toString() ?? "";
  const student = getStudent(principalId);

  const problem = state.problems.find((p) => p.id === problemId);
  const answers = state.answers
    .filter((a) => a.problemId === problemId)
    .sort((a, b) => b.votes - a.votes);

  const group = problem
    ? state.groups.find((g) => g.id === problem.groupId)
    : null;
  const isMember = group?.memberIds.includes(principalId) ?? false;
  const hasAnswered = answers.some((a) => a.authorId === principalId);

  if (!problem) {
    return (
      <div className="min-h-screen bg-mesh">
        <Navbar />
        <main className="max-w-4xl mx-auto px-4 py-16 text-center">
          <h2 className="font-display text-2xl font-bold">Problem not found</h2>
          <Link to="/groups">
            <Button className="mt-4">Back to Groups</Button>
          </Link>
        </main>
      </div>
    );
  }

  const handleSubmitAnswer = async () => {
    if (!student || !answerText.trim()) return;
    setSubmitting(true);
    try {
      submitAnswer({
        problemId,
        authorId: principalId,
        authorName: student.name,
        text: answerText.trim(),
        imageUrl: answerImage,
      });
      toast.success("Answer submitted! Community will vote on your solution.");
      setAnswerText("");
      setAnswerImage(undefined);
    } finally {
      setSubmitting(false);
    }
  };

  const handleVote = (answerId: string) => {
    const answer = answers.find((a) => a.id === answerId);
    if (!answer) return;
    if (answer.authorId === principalId) {
      toast.error("You can't vote on your own answer.");
      return;
    }
    if (answer.votedBy.includes(principalId)) {
      toast.error("You've already voted on this answer.");
      return;
    }
    voteAnswer(answerId, principalId);
    const newVotes = answer.votes + 1;
    if (newVotes >= 3 && !answer.isAccepted) {
      toast.success("Answer accepted! Payout scheduled for midnight.", {
        icon: "🏆",
      });
    } else {
      toast.success("Vote recorded!");
    }
  };

  return (
    <div className="min-h-screen bg-mesh">
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        {/* Back link */}
        {group && (
          <Link to="/groups/$groupId" params={{ groupId: String(group.id) }}>
            <Button
              variant="ghost"
              size="sm"
              className="mb-4 text-muted-foreground gap-2 -ml-2"
            >
              <ArrowLeft className="h-4 w-4" />
              {group.subject}
            </Button>
          </Link>
        )}

        {/* Problem card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className={`glass-card rounded-2xl p-6 mb-8 ${getBountyClass(problem.bounty)}`}
        >
          <div className="flex items-start justify-between gap-3 mb-4">
            <h1 className="font-display text-2xl font-black leading-tight flex-1">
              {problem.title}
            </h1>
            <div className="flex flex-col items-end gap-2 flex-shrink-0">
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-bold ${getBountyBadgeStyle(problem.bounty)}`}
              >
                <Coins className="h-3.5 w-3.5" />
                {problem.bounty} tokens
              </span>
              <span
                className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs ${getStatusBadgeStyle(problem.status)}`}
              >
                {problem.status.charAt(0).toUpperCase() +
                  problem.status.slice(1)}
              </span>
            </div>
          </div>

          <p className="text-foreground/80 leading-relaxed mb-4 whitespace-pre-wrap">
            {problem.description}
          </p>

          {problem.imageUrl && (
            <div className="rounded-xl overflow-hidden mb-4 border border-border/60">
              <img
                src={problem.imageUrl}
                alt="Problem attachment"
                className="w-full max-h-64 object-contain bg-black"
              />
            </div>
          )}

          <div className="flex items-center gap-3 text-xs text-muted-foreground pt-3 border-t border-border/40">
            <div className="flex items-center gap-1">
              <User className="h-3 w-3" />
              {problem.authorName}
            </div>
            <span>·</span>
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {timeAgo(problem.createdAt)}
            </div>
          </div>
        </motion.div>

        {/* Answers */}
        <div className="mb-8">
          <h2 className="font-display font-bold text-xl mb-5 flex items-center gap-2">
            <MessageSquare className="h-5 w-5 text-primary" />
            {answers.length} Solution{answers.length !== 1 ? "s" : ""}
          </h2>

          {answers.length === 0 ? (
            <div className="text-center py-12 glass-card rounded-2xl">
              <div className="text-4xl mb-3">💡</div>
              <h3 className="font-display font-bold text-lg mb-1">
                No solutions yet
              </h3>
              <p className="text-muted-foreground text-sm">
                Be the first to help! Submit your solution below.
              </p>
            </div>
          ) : (
            <AnimatePresence>
              <div className="space-y-4">
                {answers.map((answer, i) => {
                  const canVote =
                    answer.authorId !== principalId &&
                    !answer.votedBy.includes(principalId);
                  const votesNeeded = Math.max(0, 3 - answer.votes);

                  return (
                    <motion.div
                      key={answer.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className={`glass-card rounded-xl p-5 transition-all ${
                        answer.isAccepted
                          ? "answer-accepted border-emerald-600/40"
                          : "border-border/60"
                      }`}
                    >
                      {/* Answer header */}
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full bg-secondary flex items-center justify-center">
                            <User className="h-3.5 w-3.5 text-muted-foreground" />
                          </div>
                          <div>
                            <span className="text-sm font-semibold">
                              {answer.authorName}
                            </span>
                            <span className="text-muted-foreground text-xs ml-2">
                              {timeAgo(answer.createdAt)}
                            </span>
                          </div>
                        </div>

                        {answer.isAccepted && (
                          <Badge className="bg-emerald-900/40 text-emerald-400 border-emerald-600/50 gap-1 glow-green">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Accepted
                          </Badge>
                        )}
                      </div>

                      {/* Answer text */}
                      <p className="text-foreground/80 text-sm leading-relaxed mb-3 whitespace-pre-wrap">
                        {answer.text}
                      </p>

                      {answer.imageUrl && (
                        <div className="rounded-lg overflow-hidden mb-3 border border-border/60">
                          <img
                            src={answer.imageUrl}
                            alt="Answer attachment"
                            className="w-full max-h-48 object-contain bg-black"
                          />
                        </div>
                      )}

                      {/* Vote section */}
                      <div className="flex items-center justify-between pt-3 border-t border-border/40">
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleVote(answer.id)}
                            disabled={!canVote || !isMember}
                            className={`gap-2 text-xs transition-all ${
                              answer.votedBy.includes(principalId)
                                ? "border-primary/60 text-primary bg-primary/10"
                                : canVote
                                  ? "hover:border-primary/60 hover:text-primary hover:bg-primary/10"
                                  : "opacity-50"
                            }`}
                          >
                            <ThumbsUp className="h-3.5 w-3.5" />
                            {answer.votes} vote{answer.votes !== 1 ? "s" : ""}
                          </Button>

                          {!answer.isAccepted && votesNeeded > 0 && (
                            <span className="text-xs text-muted-foreground">
                              {votesNeeded} more vote
                              {votesNeeded !== 1 ? "s" : ""} to accept
                            </span>
                          )}
                        </div>

                        {!answer.isAccepted &&
                          answer.authorId !== principalId &&
                          !isMember && (
                            <span className="text-xs text-muted-foreground italic">
                              Join group to vote
                            </span>
                          )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </AnimatePresence>
          )}
        </div>

        {/* Submit answer */}
        {isMember && !hasAnswered && problem.status !== "closed" && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card rounded-2xl p-6"
          >
            <h3 className="font-display font-bold text-lg mb-4 flex items-center gap-2">
              <Send className="h-5 w-5 text-primary" />
              Submit Your Solution
            </h3>

            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium mb-2 block">
                  Solution <span className="text-destructive">*</span>
                </Label>
                <Textarea
                  value={answerText}
                  onChange={(e) => setAnswerText(e.target.value)}
                  placeholder="Write your step-by-step solution here. Be clear and thorough — the community will vote on correctness."
                  rows={5}
                  className="bg-secondary/50 resize-none"
                />
              </div>

              <div>
                <Label className="text-sm font-medium mb-2 block">
                  Attach Solution Image (optional)
                </Label>
                <ImageUpload
                  value={answerImage}
                  onChange={setAnswerImage}
                  label="Upload worked solution / scan"
                />
              </div>

              <Button
                onClick={handleSubmitAnswer}
                disabled={submitting || !answerText.trim()}
                className="w-full bg-primary text-primary-foreground gap-2"
              >
                <Send className="h-4 w-4" />
                {submitting ? "Submitting..." : "Submit Solution"}
              </Button>
            </div>
          </motion.div>
        )}

        {hasAnswered && (
          <div className="glass-card rounded-2xl p-5 text-center text-muted-foreground">
            <CheckCircle2 className="h-6 w-6 mx-auto mb-2 text-primary" />
            <p className="text-sm font-medium">You've submitted a solution.</p>
            <p className="text-xs mt-1">
              Awaiting community votes. Payout at midnight if accepted.
            </p>
          </div>
        )}

        {!isMember && (
          <div className="glass-card rounded-2xl p-5 text-center text-muted-foreground">
            <p className="text-sm">
              <Link to="/groups" className="text-primary hover:underline">
                Join {group?.subject}
              </Link>{" "}
              to submit solutions and vote.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
