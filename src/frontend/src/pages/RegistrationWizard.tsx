import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useNavigate } from "@tanstack/react-router";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Coins,
  Users,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useApp } from "../context/AppContext";
import {
  COUNTRIES,
  DEGREE_LEVELS,
  ENGINEERING_DEPARTMENTS,
  SEED_GROUPS,
} from "../data/seedData";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

interface FormData {
  name: string;
  email: string;
  qualification: string;
  degreeLevel: string;
  country: string;
  region: string;
  departments: string[];
}

const STEPS = [
  "Personal Info",
  "Academic Details",
  "Departments",
  "Confirm & Join",
];

export function RegistrationWizard() {
  const { identity } = useInternetIdentity();
  const { createStudent, joinGroup } = useApp();
  const navigate = useNavigate();

  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    qualification: "",
    degreeLevel: "",
    country: "",
    region: "",
    departments: [],
  });
  const [submitting, setSubmitting] = useState(false);

  const principalId = identity?.getPrincipal().toString() ?? "";

  const update = (key: keyof FormData, value: string | string[]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const toggleDept = (dept: string) => {
    setForm((prev) => ({
      ...prev,
      departments: prev.departments.includes(dept)
        ? prev.departments.filter((d) => d !== dept)
        : [...prev.departments, dept],
    }));
  };

  const canProceed = () => {
    if (step === 0) return form.name.trim() && form.email.trim();
    if (step === 1)
      return (
        form.qualification.trim() &&
        form.degreeLevel &&
        form.country &&
        form.region.trim()
      );
    if (step === 2) return form.departments.length > 0;
    return true;
  };

  const suggestedGroups = SEED_GROUPS.filter((g) =>
    form.departments.includes(g.department),
  );

  const handleSubmit = async () => {
    if (!principalId) return;
    setSubmitting(true);
    try {
      const MEMBERSHIP_FEE = 10;
      const STARTING_BALANCE = 100;
      createStudent(principalId, {
        name: form.name,
        email: form.email,
        qualification: form.qualification,
        degreeLevel: form.degreeLevel,
        country: form.country,
        region: form.region,
        departments: form.departments,
        balance: STARTING_BALANCE - MEMBERSHIP_FEE,
        joinedAt: Date.now(),
        registrationComplete: true,
        transactionHistory: [
          {
            id: `tx_${Date.now()}`,
            type: "membership_fee",
            amount: MEMBERSHIP_FEE,
            description: "StudyMesh membership fee",
            timestamp: Date.now(),
          },
        ],
      });

      // Auto-join suggested groups
      for (const g of suggestedGroups) {
        joinGroup(g.id, principalId);
      }

      toast.success(
        "Welcome to StudyMesh! You've joined your department groups.",
      );
      navigate({ to: "/dashboard" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-mesh flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-4">
            <img
              src="/assets/generated/studymesh-logo-transparent.dim_200x200.png"
              alt="StudyMesh"
              className="w-10 h-10 object-contain"
            />
            <span className="font-display font-bold text-2xl tracking-tight">
              Study<span className="gradient-text">Mesh</span>
            </span>
          </div>
          <h1 className="font-display text-3xl font-black mb-2">
            Complete Your Profile
          </h1>
          <p className="text-muted-foreground">
            Just a few steps to get you connected with your peers.
          </p>
        </div>

        {/* Progress */}
        <div className="flex items-center gap-2 mb-8">
          {STEPS.map((label, i) => (
            <div key={label} className="flex items-center gap-2 flex-1">
              <div className="flex flex-col items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                    i < step
                      ? "bg-primary text-primary-foreground"
                      : i === step
                        ? "bg-primary/20 text-primary border-2 border-primary"
                        : "bg-secondary text-muted-foreground"
                  }`}
                >
                  {i < step ? <CheckCircle2 className="h-4 w-4" /> : i + 1}
                </div>
                <span className="text-xs text-muted-foreground mt-1 hidden sm:block text-center whitespace-nowrap">
                  {label}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div
                  className={`flex-1 h-0.5 mb-5 transition-colors ${i < step ? "bg-primary" : "bg-border"}`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Card */}
        <div className="glass-card rounded-2xl p-8 shadow-card">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
            >
              {/* Step 1: Personal */}
              {step === 0 && (
                <div className="space-y-5">
                  <h2 className="font-display text-xl font-bold mb-6">
                    Personal Information
                  </h2>
                  <div>
                    <Label
                      htmlFor="name"
                      className="text-sm font-medium mb-2 block"
                    >
                      Full Name
                    </Label>
                    <Input
                      id="name"
                      value={form.name}
                      onChange={(e) => update("name", e.target.value)}
                      placeholder="e.g. Kwame Asante"
                      className="bg-secondary/50"
                    />
                  </div>
                  <div>
                    <Label
                      htmlFor="email"
                      className="text-sm font-medium mb-2 block"
                    >
                      Email Address
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => update("email", e.target.value)}
                      placeholder="e.g. kwame@university.edu"
                      className="bg-secondary/50"
                    />
                  </div>
                </div>
              )}

              {/* Step 2: Academic */}
              {step === 1 && (
                <div className="space-y-5">
                  <h2 className="font-display text-xl font-bold mb-6">
                    Academic Details
                  </h2>
                  <div>
                    <Label
                      htmlFor="qualification"
                      className="text-sm font-medium mb-2 block"
                    >
                      Qualification / Programme
                    </Label>
                    <Input
                      id="qualification"
                      value={form.qualification}
                      onChange={(e) => update("qualification", e.target.value)}
                      placeholder="e.g. BEng Computer Engineering"
                      className="bg-secondary/50"
                    />
                  </div>
                  <div>
                    <Label className="text-sm font-medium mb-2 block">
                      Year / Level
                    </Label>
                    <Select
                      value={form.degreeLevel}
                      onValueChange={(v) => update("degreeLevel", v)}
                    >
                      <SelectTrigger className="bg-secondary/50">
                        <SelectValue placeholder="Select your year" />
                      </SelectTrigger>
                      <SelectContent>
                        {DEGREE_LEVELS.map((l) => (
                          <SelectItem key={l} value={l}>
                            {l}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className="text-sm font-medium mb-2 block">
                      Country
                    </Label>
                    <Select
                      value={form.country}
                      onValueChange={(v) => update("country", v)}
                    >
                      <SelectTrigger className="bg-secondary/50">
                        <SelectValue placeholder="Select your country" />
                      </SelectTrigger>
                      <SelectContent>
                        {COUNTRIES.map((c) => (
                          <SelectItem key={c} value={c}>
                            {c}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label
                      htmlFor="region"
                      className="text-sm font-medium mb-2 block"
                    >
                      Region / State / Province
                    </Label>
                    <Input
                      id="region"
                      value={form.region}
                      onChange={(e) => update("region", e.target.value)}
                      placeholder="e.g. Greater Accra, Lagos State..."
                      className="bg-secondary/50"
                    />
                  </div>
                </div>
              )}

              {/* Step 3: Departments */}
              {step === 2 && (
                <div>
                  <h2 className="font-display text-xl font-bold mb-2">
                    Select Your Departments
                  </h2>
                  <p className="text-muted-foreground text-sm mb-6">
                    Choose the engineering departments relevant to your studies.
                    We'll suggest the right study groups for you.
                  </p>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {ENGINEERING_DEPARTMENTS.map((dept) => (
                      <label
                        key={dept}
                        htmlFor={`dept-${dept}`}
                        className={`flex items-center gap-3 p-4 rounded-xl cursor-pointer border transition-all ${
                          form.departments.includes(dept)
                            ? "border-primary bg-primary/10"
                            : "border-border/60 bg-secondary/30 hover:border-border"
                        }`}
                      >
                        <Checkbox
                          id={`dept-${dept}`}
                          checked={form.departments.includes(dept)}
                          onCheckedChange={() => toggleDept(dept)}
                          className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                        />
                        <span className="text-sm font-medium">{dept}</span>
                      </label>
                    ))}
                  </div>
                  {form.departments.length > 0 && (
                    <div className="mt-4 p-4 rounded-xl bg-primary/5 border border-primary/20">
                      <div className="flex items-center gap-2 text-primary text-sm font-medium mb-2">
                        <Users className="h-4 w-4" />
                        {suggestedGroups.length} groups suggested for you
                      </div>
                      <ul className="text-muted-foreground text-sm space-y-1">
                        {suggestedGroups.map((g) => (
                          <li key={g.id} className="flex items-center gap-2">
                            <span className="text-primary">→</span> {g.name}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {/* Step 4: Confirm */}
              {step === 3 && (
                <div>
                  <h2 className="font-display text-xl font-bold mb-6">
                    Confirm & Join
                  </h2>

                  <div className="space-y-3 mb-8">
                    {[
                      { label: "Name", value: form.name },
                      { label: "Email", value: form.email },
                      { label: "Qualification", value: form.qualification },
                      { label: "Year / Level", value: form.degreeLevel },
                      { label: "Country", value: form.country },
                      { label: "Region", value: form.region },
                      {
                        label: "Departments",
                        value: form.departments.join(", "),
                      },
                    ].map(({ label, value }) => (
                      <div
                        key={label}
                        className="flex justify-between py-2 border-b border-border/40 last:border-0"
                      >
                        <span className="text-muted-foreground text-sm">
                          {label}
                        </span>
                        <span className="text-sm font-medium text-right max-w-xs">
                          {value}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-xl bg-amber-900/20 border border-amber-600/30 p-5 mb-6">
                    <div className="flex items-center gap-3 mb-3">
                      <Coins className="h-5 w-5 text-amber-400" />
                      <h3 className="font-semibold text-amber-300">
                        Membership Fee
                      </h3>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between text-muted-foreground">
                        <span>Starting balance (free)</span>
                        <span className="text-foreground">+100 tokens</span>
                      </div>
                      <div className="flex justify-between text-muted-foreground">
                        <span>Membership fee</span>
                        <span className="text-destructive">-10 tokens</span>
                      </div>
                      <div className="flex justify-between font-semibold border-t border-amber-600/30 pt-2 mt-2">
                        <span>Your balance after joining</span>
                        <span className="text-amber-300">90 tokens</span>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground mt-3">
                      You will be automatically added to{" "}
                      {suggestedGroups.length} groups matching your departments.
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex gap-3 mt-8 pt-6 border-t border-border/60">
            {step > 0 && (
              <Button
                variant="outline"
                onClick={() => setStep((s) => s - 1)}
                className="gap-2"
              >
                <ChevronLeft className="h-4 w-4" />
                Back
              </Button>
            )}
            <Button
              className={`gap-2 flex-1 sm:flex-none sm:ml-auto ${step === 3 ? "glow-gold bg-amber-600 hover:bg-amber-500 text-white border-0" : "bg-primary text-primary-foreground"}`}
              onClick={step === 3 ? handleSubmit : () => setStep((s) => s + 1)}
              disabled={!canProceed() || submitting}
            >
              {step === 3 ? (
                <>
                  <Coins className="h-4 w-4" />
                  {submitting ? "Joining..." : "Pay & Join"}
                </>
              ) : (
                <>
                  Next
                  <ChevronRight className="h-4 w-4" />
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
