import type { Answer, Group, Problem } from "../types";

export const SEED_GROUPS: Group[] = [
  {
    id: 0,
    department: "Civil Engineering",
    subject: "Structural Analysis",
    name: "Civil Engineering / Structural Analysis",
    memberIds: ["demo_alice", "demo_bob", "demo_carol"],
  },
  {
    id: 1,
    department: "Civil Engineering",
    subject: "Fluid Mechanics",
    name: "Civil Engineering / Fluid Mechanics",
    memberIds: ["demo_alice", "demo_dave"],
  },
  {
    id: 2,
    department: "Mechanical Engineering",
    subject: "Thermodynamics",
    name: "Mechanical Engineering / Thermodynamics",
    memberIds: ["demo_bob", "demo_carol", "demo_eve"],
  },
  {
    id: 3,
    department: "Mechanical Engineering",
    subject: "Machine Design",
    name: "Mechanical Engineering / Machine Design",
    memberIds: ["demo_bob", "demo_frank"],
  },
  {
    id: 4,
    department: "Electrical Engineering",
    subject: "Circuit Theory",
    name: "Electrical Engineering / Circuit Theory",
    memberIds: ["demo_carol", "demo_dave", "demo_grace"],
  },
  {
    id: 5,
    department: "Electrical Engineering",
    subject: "Power Systems",
    name: "Electrical Engineering / Power Systems",
    memberIds: ["demo_dave", "demo_eve"],
  },
  {
    id: 6,
    department: "Computer Engineering",
    subject: "Data Structures & Algorithms",
    name: "Computer Engineering / Data Structures & Algorithms",
    memberIds: ["demo_eve", "demo_frank", "demo_grace", "demo_henry"],
  },
  {
    id: 7,
    department: "Computer Engineering",
    subject: "Operating Systems",
    name: "Computer Engineering / Operating Systems",
    memberIds: ["demo_frank", "demo_grace"],
  },
];

const now = Date.now();
const hr = 3600000;

export const SEED_PROBLEMS: Problem[] = [
  // Group 0 - Structural Analysis
  {
    id: "p001",
    groupId: 0,
    authorId: "demo_alice",
    authorName: "Alice Okonkwo",
    title: "Finding the reactions at supports for a continuous beam",
    description:
      "I have a 3-span continuous beam with UDL of 20 kN/m on the middle span. How do I use the three-moment theorem to find the support reactions at B and C? I've tried applying it but keep getting inconsistent results.",
    bounty: 15,
    status: "answered",
    createdAt: now - 5 * hr,
  },
  {
    id: "p002",
    groupId: 0,
    authorId: "demo_bob",
    authorName: "Bob Mensah",
    title: "Bending moment diagram for a propped cantilever",
    description:
      "Can someone help me draw the bending moment diagram for a propped cantilever of length 6m with a point load of 30 kN at 2m from the fixed end? I need to find the prop reaction first.",
    bounty: 10,
    status: "open",
    createdAt: now - 2 * hr,
  },
  {
    id: "p003",
    groupId: 0,
    authorId: "demo_carol",
    authorName: "Carol Nkemdirim",
    title: "Shear force for a simply supported beam with overhangs",
    description:
      "My beam is 8m with 1m overhangs on each side, carrying 50 kN point loads at each support point. I need the complete SFD and BMD. Where do I start with the overhang calculations?",
    bounty: 8,
    status: "open",
    createdAt: now - 1 * hr,
  },

  // Group 1 - Fluid Mechanics
  {
    id: "p004",
    groupId: 1,
    authorId: "demo_alice",
    authorName: "Alice Okonkwo",
    title: "Bernoulli equation: pipe constriction velocity",
    description:
      "Water flows through a pipe that narrows from 200mm diameter to 100mm diameter. If the velocity in the wider section is 2 m/s, what is the velocity in the narrower section and the pressure difference?",
    bounty: 12,
    status: "answered",
    createdAt: now - 8 * hr,
  },
  {
    id: "p005",
    groupId: 1,
    authorId: "demo_dave",
    authorName: "David Asante",
    title: "Reynolds number calculation for turbulent flow",
    description:
      "I need to determine if flow in a 50mm pipe carrying oil (kinematic viscosity 0.0002 m²/s) at 3 m/s is laminar or turbulent. Also, what velocity would make it exactly at the transition boundary?",
    bounty: 7,
    status: "open",
    createdAt: now - 3 * hr,
  },
  {
    id: "p006",
    groupId: 1,
    authorId: "demo_alice",
    authorName: "Alice Okonkwo",
    title: "Hydrostatic force on a submerged vertical gate",
    description:
      "Calculate the hydrostatic force and centre of pressure on a rectangular gate (3m × 2m) submerged vertically with its top edge at 5m below the free surface.",
    bounty: 9,
    status: "open",
    createdAt: now - 30 * 60000,
  },

  // Group 2 - Thermodynamics
  {
    id: "p007",
    groupId: 2,
    authorId: "demo_bob",
    authorName: "Bob Mensah",
    title: "Carnot cycle efficiency calculation",
    description:
      "A Carnot heat engine operates between 800K and 300K. If it produces 50 kW of power, what is the rate of heat rejection to the cold reservoir? I'm confused about the relationship between efficiency and heat transfer rates.",
    bounty: 20,
    status: "answered",
    createdAt: now - 12 * hr,
  },
  {
    id: "p008",
    groupId: 2,
    authorId: "demo_carol",
    authorName: "Carol Nkemdirim",
    title: "Steam quality in a throttling calorimeter",
    description:
      "Steam at 10 bar passes through a throttling calorimeter and the outlet condition is 100°C at 1 bar. What is the dryness fraction of the original steam?",
    bounty: 15,
    status: "open",
    createdAt: now - 4 * hr,
  },
  {
    id: "p009",
    groupId: 2,
    authorId: "demo_eve",
    authorName: "Eve Quartey",
    title: "Entropy change in irreversible mixing process",
    description:
      "1 kg of water at 80°C is mixed with 2 kg of water at 20°C in an adiabatic vessel. Calculate the entropy change of the universe for this process.",
    bounty: 18,
    status: "open",
    createdAt: now - 2 * hr,
  },

  // Group 3 - Machine Design
  {
    id: "p010",
    groupId: 3,
    authorId: "demo_bob",
    authorName: "Bob Mensah",
    title: "Shaft design under combined bending and torsion",
    description:
      "A solid circular shaft transmits 50 kW at 500 rpm and also carries a bending moment of 200 Nm. Using maximum shear stress theory with a factor of safety of 2 and allowable shear stress of 60 MPa, what diameter do I need?",
    bounty: 25,
    status: "answered",
    createdAt: now - 10 * hr,
  },
  {
    id: "p011",
    groupId: 3,
    authorId: "demo_frank",
    authorName: "Frank Acheampong",
    title: "Welded joint under eccentric loading",
    description:
      "A bracket is welded to a column and carries a load of 20 kN at an eccentricity of 150 mm from the weld group centroid. How do I find the resultant force per unit length on the most stressed weld?",
    bounty: 22,
    status: "open",
    createdAt: now - 6 * hr,
  },
  {
    id: "p012",
    groupId: 3,
    authorId: "demo_bob",
    authorName: "Bob Mensah",
    title: "Spring deflection and stress calculation",
    description:
      "Design a close-coiled helical spring with 10 active coils, mean coil diameter 80mm, wire diameter 8mm under a load of 500N. What is the deflection and the maximum shear stress?",
    bounty: 16,
    status: "open",
    createdAt: now - 1 * hr,
  },

  // Group 4 - Circuit Theory
  {
    id: "p013",
    groupId: 4,
    authorId: "demo_carol",
    authorName: "Carol Nkemdirim",
    title: "Thevenin equivalent circuit analysis",
    description:
      "Find the Thevenin equivalent circuit seen by the 4Ω load in my circuit: 12V source in series with 3Ω, connected to a parallel combination of 6Ω and the 4Ω load. I keep getting the wrong Vth.",
    bounty: 14,
    status: "answered",
    createdAt: now - 7 * hr,
  },
  {
    id: "p014",
    groupId: 4,
    authorId: "demo_dave",
    authorName: "David Asante",
    title: "AC circuit phasor analysis with RLC",
    description:
      "A series RLC circuit has R=10Ω, L=50mH, C=100μF connected to a 240V, 50Hz supply. Find the current, power factor and draw the phasor diagram. I'm struggling with the impedance calculation.",
    bounty: 18,
    status: "open",
    createdAt: now - 3 * hr,
  },
  {
    id: "p015",
    groupId: 4,
    authorId: "demo_grace",
    authorName: "Grace Amponsah",
    title: "Nodal analysis with dependent current source",
    description:
      "How do I apply nodal analysis when there's a dependent current source (2Vx) in the circuit? I have 3 nodes and I'm confused about how to express Vx in terms of node voltages.",
    bounty: 20,
    status: "open",
    createdAt: now - 45 * 60000,
  },

  // Group 5 - Power Systems
  {
    id: "p016",
    groupId: 5,
    authorId: "demo_dave",
    authorName: "David Asante",
    title: "Per-unit system conversion for transformer",
    description:
      "A 10 MVA, 11kV/33kV transformer has 10% impedance on its own base. Convert this to a system base of 100 MVA, 11kV. I don't understand when to use voltage squared ratios.",
    bounty: 16,
    status: "answered",
    createdAt: now - 9 * hr,
  },
  {
    id: "p017",
    groupId: 5,
    authorId: "demo_eve",
    authorName: "Eve Quartey",
    title: "Load flow analysis: Newton-Raphson method",
    description:
      "I have a 3-bus system and need to do load flow by Newton-Raphson. My Jacobian matrix looks correct but the power mismatches don't converge. Could someone check my formulation of P and Q equations?",
    bounty: 30,
    status: "open",
    createdAt: now - 5 * hr,
  },
  {
    id: "p018",
    groupId: 5,
    authorId: "demo_dave",
    authorName: "David Asante",
    title: "Fault current calculation for 3-phase short circuit",
    description:
      "Calculate the 3-phase fault current at a 33kV bus where the source impedance is j0.05 pu on a 100 MVA base. The pre-fault voltage is 1.0 pu. What is the fault MVA?",
    bounty: 22,
    status: "open",
    createdAt: now - 2 * hr,
  },

  // Group 6 - Data Structures & Algorithms
  {
    id: "p019",
    groupId: 6,
    authorId: "demo_eve",
    authorName: "Eve Quartey",
    title: "Dynamic programming: minimum edit distance",
    description:
      "I need to implement the Levenshtein distance algorithm but my DP table isn't filling correctly. The base cases seem right (empty string = length), but my recurrence relation gives wrong results for 'kitten' vs 'sitting'.",
    bounty: 18,
    status: "answered",
    createdAt: now - 6 * hr,
  },
  {
    id: "p020",
    groupId: 6,
    authorId: "demo_frank",
    authorName: "Frank Acheampong",
    title: "Red-Black tree insertion: rebalancing rules",
    description:
      "After inserting nodes into a Red-Black tree, I'm confused about which rotation to perform. When do I do a left-right case vs left-left case? My uncle node check isn't working correctly.",
    bounty: 25,
    status: "open",
    createdAt: now - 4 * hr,
  },
  {
    id: "p021",
    groupId: 6,
    authorId: "demo_grace",
    authorName: "Grace Amponsah",
    title: "Dijkstra's algorithm implementation with priority queue",
    description:
      "My Dijkstra's implementation gives correct shortest paths but is O(V²). How do I modify it to use a min-heap priority queue to achieve O((V+E) log V)? Specifically, how to handle the decrease-key operation?",
    bounty: 20,
    status: "open",
    createdAt: now - 1 * hr,
  },

  // Group 7 - Operating Systems
  {
    id: "p022",
    groupId: 7,
    authorId: "demo_frank",
    authorName: "Frank Acheampong",
    title: "Deadlock detection using banker's algorithm",
    description:
      "I have 4 processes and 3 resource types. Allocation matrix and Max matrix are given. How do I apply the Banker's algorithm to determine if the current state is safe? I keep getting the wrong safe sequence.",
    bounty: 22,
    status: "answered",
    createdAt: now - 11 * hr,
  },
  {
    id: "p023",
    groupId: 7,
    authorId: "demo_grace",
    authorName: "Grace Amponsah",
    title: "Page replacement: Optimal vs LRU comparison",
    description:
      "Given reference string 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5 with 3 frames, compare page faults for FIFO, LRU, and Optimal algorithms. I'm getting different page fault counts than the textbook.",
    bounty: 12,
    status: "open",
    createdAt: now - 3 * hr,
  },
  {
    id: "p024",
    groupId: 7,
    authorId: "demo_frank",
    authorName: "Frank Acheampong",
    title: "Producer-consumer with semaphores in C",
    description:
      "I'm implementing the producer-consumer problem using POSIX semaphores. My code works for a single producer/consumer but deadlocks with multiple. Is there an issue with my mutex ordering around sem_wait calls?",
    bounty: 28,
    status: "open",
    createdAt: now - 45 * 60000,
  },
];

export const SEED_ANSWERS: Answer[] = [
  // Answers for p001
  {
    id: "a001",
    problemId: "p001",
    authorId: "demo_bob",
    authorName: "Bob Mensah",
    text: "For the three-moment theorem (Clapeyron's equation), apply it to spans AB and BC. The equation is: M_A * L₁ + 2M_B(L₁+L₂) + M_C * L₂ = -6EI(θ_AB + θ_BC). With UDL on the middle span only, θ_BC = wL₃²/24EI. Set boundary conditions M_A = M_C = 0 for simply supported ends. You'll get two equations from applying the theorem at supports B and C which gives you M_B and M_C directly.",
    votes: 4,
    votedBy: ["demo_alice", "demo_carol", "demo_dave", "demo_eve"],
    isAccepted: true,
    createdAt: now - 4 * hr,
  },
  {
    id: "a002",
    problemId: "p001",
    authorId: "demo_carol",
    authorName: "Carol Nkemdirim",
    text: "Also remember to check your sign convention! The three-moment theorem gives hogging moments as negative. Once you have the moments, use statics: sum moments about each support to get the vertical reactions. Don't forget to split the UDL reaction between the adjacent supports.",
    votes: 2,
    votedBy: ["demo_alice", "demo_dave"],
    isAccepted: false,
    createdAt: now - 3.5 * hr,
  },

  // Answers for p004
  {
    id: "a003",
    problemId: "p004",
    authorId: "demo_dave",
    authorName: "David Asante",
    text: "Using continuity equation: A₁V₁ = A₂V₂. A₁ = π(0.1)² = 0.03142 m², A₂ = π(0.05)² = 0.00785 m². So V₂ = V₁(A₁/A₂) = 2 × (0.03142/0.00785) = 8 m/s. For pressure difference using Bernoulli: P₁/ρg + V₁²/2g = P₂/ρg + V₂²/2g. ΔP = ρ/2 × (V₂² - V₁²) = 1000/2 × (64-4) = 30,000 Pa = 30 kPa.",
    votes: 3,
    votedBy: ["demo_alice", "demo_bob", "demo_carol"],
    isAccepted: true,
    createdAt: now - 7 * hr,
  },
  {
    id: "a004",
    problemId: "p004",
    authorId: "demo_bob",
    authorName: "Bob Mensah",
    text: "Good solution above! Just to add: this is assuming horizontal flow (no elevation change). If there's a height difference between the pipe sections, add the ρgh term to the Bernoulli equation. Also note that the pressure in the narrower section is lower (higher velocity = lower pressure), which is the Venturi effect.",
    votes: 1,
    votedBy: ["demo_alice"],
    isAccepted: false,
    createdAt: now - 6.5 * hr,
  },

  // Answers for p007
  {
    id: "a005",
    problemId: "p007",
    authorId: "demo_carol",
    authorName: "Carol Nkemdirim",
    text: "Carnot efficiency η = 1 - T_L/T_H = 1 - 300/800 = 0.625 (62.5%). Power output W = 50 kW. Since η = W/Q_H, heat input rate Q_H = W/η = 50/0.625 = 80 kW. Heat rejected Q_L = Q_H - W = 80 - 50 = 30 kW. So the cold reservoir receives heat at 30 kW. This makes physical sense: more than half the input becomes work since η > 50%.",
    votes: 4,
    votedBy: ["demo_bob", "demo_dave", "demo_alice", "demo_frank"],
    isAccepted: true,
    createdAt: now - 11 * hr,
  },
  {
    id: "a006",
    problemId: "p007",
    authorId: "demo_eve",
    authorName: "Eve Quartey",
    text: "Building on the answer above: you can verify using Q_L/Q_H = T_L/T_H = 300/800 = 0.375. So Q_L = 0.375 × 80 = 30 kW ✓. This temperature ratio relationship only holds exactly for Carnot (reversible) cycles — any real engine would reject more heat.",
    votes: 2,
    votedBy: ["demo_bob", "demo_carol"],
    isAccepted: false,
    createdAt: now - 10.5 * hr,
  },

  // Answers for p010
  {
    id: "a007",
    problemId: "p010",
    authorId: "demo_frank",
    authorName: "Frank Acheampong",
    text: "Power: P = Tω, so T = P/ω = 50000/(500×2π/60) = 955 Nm. Using maximum shear stress theory (Tresca): τ_max = 16/πd³ × √(M² + T²). With FOS=2, τ_allow = 60/2 = 30 MPa. So 30×10⁶ = 16/(πd³) × √(200² + 955²) = 16×977/(πd³). Solving: d³ = 16×977/(π×30×10⁶) = 1.66×10⁻⁴ m³. d = 0.0549 m ≈ 55 mm. Use standard 60mm shaft.",
    votes: 3,
    votedBy: ["demo_bob", "demo_carol", "demo_alice"],
    isAccepted: true,
    createdAt: now - 9 * hr,
  },

  // Answers for p013
  {
    id: "a008",
    problemId: "p013",
    authorId: "demo_grace",
    authorName: "Grace Amponsah",
    text: "To find Vth: remove the 4Ω load. The circuit is 12V in series with 3Ω and 6Ω. Current I = 12/(3+6) = 1.333 A. Vth = voltage across 6Ω = 1.333 × 6 = 8V. For Rth: zero the voltage source (short circuit). Looking from the load terminals: 3Ω in parallel with 6Ω = (3×6)/(3+6) = 2Ω. So Thevenin: Vth=8V, Rth=2Ω. Current through load = 8/(2+4) = 1.333 A.",
    votes: 4,
    votedBy: ["demo_carol", "demo_dave", "demo_alice", "demo_bob"],
    isAccepted: true,
    createdAt: now - 6.5 * hr,
  },
  {
    id: "a009",
    problemId: "p013",
    authorId: "demo_dave",
    authorName: "David Asante",
    text: "Also you can verify using Norton equivalent: IN = Vth/Rth = 8/2 = 4A, and load current = IN × Rth/(Rth+RL) = 4 × 2/(2+4) = 1.333 A ✓. Both methods agree.",
    votes: 2,
    votedBy: ["demo_carol", "demo_grace"],
    isAccepted: false,
    createdAt: now - 6 * hr,
  },

  // Answers for p016
  {
    id: "a010",
    problemId: "p016",
    authorId: "demo_grace",
    authorName: "Grace Amponsah",
    text: "Per-unit impedance conversion: Z_new = Z_old × (MVA_new/MVA_old) × (kV_old/kV_new)². Here kV_old = 11kV (LV side), kV_new = 11kV (same base), so voltage ratio = 1. Z_new = 0.10 × (100/10) × 1² = 1.0 pu. The 100 MVA base has impedance 10× larger because the base current is 10× larger, so the per-unit value scales proportionally with the MVA ratio.",
    votes: 3,
    votedBy: ["demo_dave", "demo_alice", "demo_frank"],
    isAccepted: true,
    createdAt: now - 8 * hr,
  },

  // Answers for p019
  {
    id: "a011",
    problemId: "p019",
    authorId: "demo_henry",
    authorName: "Henry Owusu",
    text: "Your DP table should be: dp[i][j] = min of 3 options: dp[i-1][j]+1 (delete), dp[i][j-1]+1 (insert), dp[i-1][j-1] + (0 if chars match, 1 if not). For 'kitten'→'sitting': result is 3. Check your initialization: dp[0][j]=j and dp[i][0]=i. The issue is likely in the substitution cost — make sure you add 1 when characters don't match, not 0.",
    votes: 4,
    votedBy: ["demo_eve", "demo_frank", "demo_grace", "demo_alice"],
    isAccepted: true,
    createdAt: now - 5.5 * hr,
  },
  {
    id: "a012",
    problemId: "p019",
    authorId: "demo_grace",
    authorName: "Grace Amponsah",
    text: "Here's the key insight: the recurrence is dp[i][j] = (s1[i] == s2[j]) ? dp[i-1][j-1] : 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]). Many implementations accidentally always add 1 even when characters match. For 'kitten' vs 'sitting' the operations are: k→s (sub), e→i (sub), n→ng (insert) = 3 operations.",
    votes: 2,
    votedBy: ["demo_eve", "demo_frank"],
    isAccepted: false,
    createdAt: now - 5 * hr,
  },

  // Answers for p022
  {
    id: "a013",
    problemId: "p022",
    authorId: "demo_henry",
    authorName: "Henry Owusu",
    text: "Banker's algorithm steps: 1) Calculate Need = Max - Allocation. 2) Initialize Work = Available, Finish = false for all. 3) Find process i where Finish[i]=false AND Need[i] <= Work. 4) If found: Work += Allocation[i], Finish[i]=true, add i to safe sequence. 5) Repeat until all Finish=true (safe) or no process found (unsafe). Show your matrices here and I can trace through the specific safe sequence.",
    votes: 4,
    votedBy: ["demo_frank", "demo_grace", "demo_alice", "demo_bob"],
    isAccepted: true,
    createdAt: now - 10.5 * hr,
  },
];

export const ENGINEERING_DEPARTMENTS = [
  "Civil Engineering",
  "Mechanical Engineering",
  "Electrical Engineering",
  "Computer Engineering",
];

export const DEGREE_LEVELS = [
  "Year 1",
  "Year 2",
  "Year 3",
  "Year 4",
  "Year 5",
  "Postgraduate",
];

export const COUNTRIES = [
  "Ghana",
  "Nigeria",
  "Kenya",
  "South Africa",
  "Egypt",
  "Ethiopia",
  "Uganda",
  "Tanzania",
  "Rwanda",
  "Senegal",
  "Côte d'Ivoire",
  "Cameroon",
  "United Kingdom",
  "United States",
  "Canada",
  "Germany",
  "France",
  "India",
  "Other",
];
