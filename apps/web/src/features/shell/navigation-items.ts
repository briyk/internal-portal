export const navigationItems = [
  { key: "services", href: "/" },
  { key: "myRequests", href: "/requests" },
  { key: "pendingApprovals", href: "/approvals" },
  { key: "leaveBalance", href: "/leave-balance" },
] as const;

export type NavigationKey = (typeof navigationItems)[number]["key"];
