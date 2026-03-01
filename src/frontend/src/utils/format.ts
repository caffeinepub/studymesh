export function timeAgo(timestamp: number): string {
  const seconds = Math.floor((Date.now() - timestamp) / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(timestamp).toLocaleDateString();
}

export function getBountyClass(bounty: number): string {
  if (bounty >= 20) return "bounty-border-high";
  if (bounty >= 10) return "bounty-border-mid";
  return "bounty-border-low";
}

export function getBountyBadgeStyle(bounty: number): string {
  if (bounty >= 20) {
    return "bg-amber-900/40 text-amber-300 border border-amber-600/50";
  }
  if (bounty >= 10) {
    return "bg-yellow-900/30 text-yellow-400 border border-yellow-600/40";
  }
  return "bg-slate-800 text-slate-400 border border-slate-600/40";
}

export function getStatusBadgeStyle(status: string): string {
  switch (status) {
    case "open":
      return "bg-emerald-900/40 text-emerald-400 border border-emerald-600/50";
    case "answered":
      return "bg-blue-900/40 text-blue-400 border border-blue-600/50";
    case "closed":
      return "bg-slate-800 text-slate-400 border border-slate-600/40";
    default:
      return "bg-slate-800 text-slate-400";
  }
}
