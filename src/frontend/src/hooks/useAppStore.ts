import { useCallback, useEffect, useState } from "react";
import { SEED_ANSWERS, SEED_GROUPS, SEED_PROBLEMS } from "../data/seedData";
import type {
  Answer,
  AppState,
  Group,
  PayoutRecord,
  Problem,
  StudentData,
  Transaction,
} from "../types";

const STORAGE_KEY = "studymesh_data";

function genId(): string {
  return `${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

function getInitialState(): AppState {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    try {
      const parsed = JSON.parse(raw) as AppState;
      if (parsed?.groups) return parsed;
    } catch {
      // corrupted - reset
    }
  }
  return {
    students: {},
    groups: SEED_GROUPS,
    problems: SEED_PROBLEMS,
    answers: SEED_ANSWERS,
    payouts: [],
    seeded: true,
  };
}

function saveState(state: AppState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function useAppStore() {
  const [state, setStateRaw] = useState<AppState>(getInitialState);

  const setState = useCallback((updater: (prev: AppState) => AppState) => {
    setStateRaw((prev) => {
      const next = updater(prev);
      saveState(next);
      return next;
    });
  }, []);

  // Ensure seed groups always exist
  useEffect(() => {
    if (!state.groups || state.groups.length === 0) {
      setState((prev) => ({ ...prev, groups: SEED_GROUPS }));
    }
  }, [state.groups, setState]);

  // ─── Student ────────────────────────────────────────────────
  const getStudent = useCallback(
    (principalId: string): StudentData | null => {
      return state.students[principalId] ?? null;
    },
    [state.students],
  );

  const createStudent = useCallback(
    (principalId: string, data: Omit<StudentData, "principalId">) => {
      setState((prev) => ({
        ...prev,
        students: {
          ...prev.students,
          [principalId]: { ...data, principalId },
        },
      }));
    },
    [setState],
  );

  const updateStudent = useCallback(
    (principalId: string, updates: Partial<StudentData>) => {
      setState((prev) => {
        const existing = prev.students[principalId];
        if (!existing) return prev;
        return {
          ...prev,
          students: {
            ...prev.students,
            [principalId]: { ...existing, ...updates },
          },
        };
      });
    },
    [setState],
  );

  const addTransaction = useCallback(
    (principalId: string, tx: Omit<Transaction, "id">) => {
      setState((prev) => {
        const student = prev.students[principalId];
        if (!student) return prev;
        const newTx: Transaction = { ...tx, id: genId() };
        const balanceDelta =
          tx.type === "bounty_posted" || tx.type === "membership_fee"
            ? -tx.amount
            : tx.amount;
        return {
          ...prev,
          students: {
            ...prev.students,
            [principalId]: {
              ...student,
              balance: student.balance + balanceDelta,
              transactionHistory: [newTx, ...student.transactionHistory],
            },
          },
        };
      });
    },
    [setState],
  );

  // ─── Groups ──────────────────────────────────────────────────
  const joinGroup = useCallback(
    (groupId: number, principalId: string) => {
      setState((prev) => ({
        ...prev,
        groups: prev.groups.map((g) =>
          g.id === groupId && !g.memberIds.includes(principalId)
            ? { ...g, memberIds: [...g.memberIds, principalId] }
            : g,
        ),
      }));
    },
    [setState],
  );

  const leaveGroup = useCallback(
    (groupId: number, principalId: string) => {
      setState((prev) => ({
        ...prev,
        groups: prev.groups.map((g) =>
          g.id === groupId
            ? {
                ...g,
                memberIds: g.memberIds.filter((id) => id !== principalId),
              }
            : g,
        ),
      }));
    },
    [setState],
  );

  // ─── Problems ────────────────────────────────────────────────
  const postProblem = useCallback(
    (problem: Omit<Problem, "id" | "createdAt" | "status">): string => {
      const id = genId();
      const newProblem: Problem = {
        ...problem,
        id,
        status: "open",
        createdAt: Date.now(),
      };
      setState((prev) => ({
        ...prev,
        problems: [newProblem, ...prev.problems],
      }));
      // Deduct bounty from poster
      addTransaction(problem.authorId, {
        type: "bounty_posted",
        amount: problem.bounty,
        description: `Bounty posted: "${problem.title}"`,
        timestamp: Date.now(),
      });
      return id;
    },
    [setState, addTransaction],
  );

  // ─── Answers ─────────────────────────────────────────────────
  const submitAnswer = useCallback(
    (
      answer: Omit<
        Answer,
        "id" | "createdAt" | "votes" | "votedBy" | "isAccepted"
      >,
    ): string => {
      const id = genId();
      const newAnswer: Answer = {
        ...answer,
        id,
        votes: 0,
        votedBy: [],
        isAccepted: false,
        createdAt: Date.now(),
      };
      setState((prev) => ({
        ...prev,
        answers: [...prev.answers, newAnswer],
      }));
      return id;
    },
    [setState],
  );

  const voteAnswer = useCallback(
    (answerId: string, voterId: string) => {
      setState((prev) => {
        const answer = prev.answers.find((a) => a.id === answerId);
        if (
          !answer ||
          answer.votedBy.includes(voterId) ||
          answer.authorId === voterId
        ) {
          return prev;
        }

        const newVotes = answer.votes + 1;
        const newVotedBy = [...answer.votedBy, voterId];
        const becameAccepted = !answer.isAccepted && newVotes >= 3;

        const updatedAnswers = prev.answers.map((a) =>
          a.id === answerId
            ? {
                ...a,
                votes: newVotes,
                votedBy: newVotedBy,
                isAccepted: newVotes >= 3,
              }
            : a,
        );

        let updatedProblems = prev.problems;
        let updatedPayouts = prev.payouts;

        if (becameAccepted) {
          // Mark problem as answered
          updatedProblems = prev.problems.map((p) =>
            p.id === answer.problemId && p.status === "open"
              ? { ...p, status: "answered" as const }
              : p,
          );

          // Create payout record
          const problem = prev.problems.find((p) => p.id === answer.problemId);
          if (problem) {
            const payout: PayoutRecord = {
              id: genId(),
              answerId,
              problemId: problem.id,
              recipientId: answer.authorId,
              recipientName: answer.authorName,
              amount: problem.bounty,
              paid: false,
              scheduledAt: Date.now(),
            };
            updatedPayouts = [...prev.payouts, payout];
          }
        }

        return {
          ...prev,
          answers: updatedAnswers,
          problems: updatedProblems,
          payouts: updatedPayouts,
        };
      });
    },
    [setState],
  );

  // ─── Payouts ─────────────────────────────────────────────────
  const processPayouts = useCallback(() => {
    setState((prev) => {
      const pendingPayouts = prev.payouts.filter((p) => !p.paid);
      if (pendingPayouts.length === 0) return prev;

      let updatedStudents = { ...prev.students };
      const updatedPayouts = prev.payouts.map((payout) => {
        if (payout.paid) return payout;

        const recipient = updatedStudents[payout.recipientId];
        if (recipient) {
          const newTx: Transaction = {
            id: genId(),
            type: "payout_received",
            amount: payout.amount,
            description: "Payout received for accepted answer",
            timestamp: Date.now(),
          };
          updatedStudents = {
            ...updatedStudents,
            [payout.recipientId]: {
              ...recipient,
              balance: recipient.balance + payout.amount,
              transactionHistory: [newTx, ...recipient.transactionHistory],
            },
          };
        }

        return { ...payout, paid: true };
      });

      return { ...prev, payouts: updatedPayouts, students: updatedStudents };
    });
  }, [setState]);

  const addTokens = useCallback(
    (principalId: string, amount: number) => {
      addTransaction(principalId, {
        type: "deposit",
        amount,
        description: "Token deposit",
        timestamp: Date.now(),
      });
    },
    [addTransaction],
  );

  return {
    state,
    getStudent,
    createStudent,
    updateStudent,
    addTransaction,
    joinGroup,
    leaveGroup,
    postProblem,
    submitAnswer,
    voteAnswer,
    processPayouts,
    addTokens,
  };
}
