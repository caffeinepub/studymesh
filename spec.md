# StudyMesh – Peer Engineering Problem-Solving Platform

## Current State
New project. No existing files.

## Requested Changes (Diff)

### Add
- **Student Registration & Profiles**: Students register with name, email, qualification (degree/diploma), level of study (Year 1–4+), country, region, and faculty/department. Profile is stored on-chain.
- **Membership Fee**: Students pay a small one-time or recurring membership fee to join the platform.
- **Department Groups**: Groups organized by engineering faculty departments (Civil, Mechanical, Electrical, Computer, Chemical, Industrial, etc.) and sub-grouped by subjects within each department.
- **Group Suggestions**: On registration/login, the system suggests relevant groups based on the student's qualification, level, and subjects.
- **Problem Posts**: Students can post a problem (text + optional image upload of a scribbled/handwritten solution scan) to a group. A bounty amount is attached to each problem post (drawn from their account balance).
- **Answer Submissions**: Other students submit answers (text + optional scanned image). Multiple answers can be submitted per problem.
- **Community Verification**: Other students vote on answers (upvote/mark as correct). The answer with the most verification votes is marked as the accepted solution.
- **Payout Queue**: Accepted solutions are queued for payout. Payouts are disbursed at midnight (end-of-day batch settlement). If a solution is later found incorrect (contested before midnight), payout is withheld.
- **Balance & Wallet**: Each user has an in-app token balance. They deposit tokens to post problems (fund bounties). Correct responders earn token payouts at midnight.
- **Image Upload / Scan Support**: Users can upload images of handwritten solutions directly from camera or file. Blob storage handles uploads.
- **Notifications/Feed**: A live feed per group showing recent problems and answers.
- **Admin/Moderation**: Basic admin flag for dispute resolution.

### Modify
N/A – new project.

### Remove
N/A – new project.

## Implementation Plan

### Backend (Motoko)
1. **User** entity: id, name, email (hashed), qualification, degreeLevel, country, region, departments[], balance (Nat), joinedAt, isAdmin
2. **Group** entity: id, department, subject, name, memberIds[]
3. **Problem** entity: id, groupId, authorId, title, description, imageUrl (optional), bounty (Nat), status (open/answered/closed), createdAt
4. **Answer** entity: id, problemId, authorId, text, imageUrl (optional), votes (Nat), isAccepted (Bool), createdAt
5. **Vote** entity: answerId, voterId (prevent double-voting)
6. **PayoutQueue** entity: answerId, amount, scheduledAt, paid (Bool)
7. **Membership fee**: `registerStudent` deducts membership fee from a seeded starting balance or requires initial deposit (simulated with token grant on registration for demo)
8. **API functions**:
   - `registerStudent(profile)` → UserId
   - `getProfile(userId)` → User
   - `getSuggestedGroups(userId)` → [Group]
   - `joinGroup(userId, groupId)` → Bool
   - `listGroups()` → [Group]
   - `postProblem(userId, groupId, title, desc, imageUrl, bounty)` → ProblemId
   - `getGroupProblems(groupId)` → [Problem]
   - `submitAnswer(userId, problemId, text, imageUrl)` → AnswerId
   - `getProblemAnswers(problemId)` → [Answer]
   - `voteAnswer(userId, answerId)` → Bool
   - `getPendingPayouts()` → [PayoutQueue]
   - `processPayouts()` → Nat (count paid out, callable by admin or scheduler)
   - `getUserBalance(userId)` → Nat
   - `depositBalance(userId, amount)` → Nat
9. **Payout logic**: At midnight (simulated via manual trigger for demo), scan PayoutQueue for accepted answers with paid=false, transfer bounty to responder balance, mark paid=true. Skip if answer was later contested (votes fell below threshold).
10. Seed data: Pre-populate engineering departments and subject groups; seed 3–5 demo student profiles and sample problems.

### Frontend (React + TypeScript)
1. **Landing / Auth page**: Register form and login (by student ID or email).
2. **Registration Wizard**: Multi-step form capturing qualification, level, country, region, department interests.
3. **Dashboard**: Shows balance, suggested groups, recent activity feed.
4. **Groups page**: Browse all groups; join/leave. Grouped by department.
5. **Problem Feed** (per group): List of open problems with bounty amounts. Post new problem button.
6. **Post Problem modal**: Title, description, image upload (scribble/scan), bounty amount input.
7. **Problem Detail page**: Problem statement + image, list of answers with vote counts. Submit answer form (text + image upload). Vote buttons.
8. **Answer Submission**: Text area + image upload (camera/file for scanned handwritten work).
9. **Wallet/Balance page**: Current balance, transaction history, deposit simulated tokens.
10. **Payout Status**: Show pending payouts and past midnight settlement results.
11. **Group Suggestions panel**: On first login, display recommended groups with one-click join.
