export const roles = ["owner", "admin", "marketer", "analyst", "reviewer", "viewer"];

const permissions = {
  owner: ["read", "write", "approve", "integrations", "security"],
  admin: ["read", "write", "approve", "integrations"],
  marketer: ["read", "write"],
  analyst: ["read", "generate"],
  reviewer: ["read", "approve"],
  viewer: ["read"],
};

export function can(role, permission) {
  return permissions[role]?.includes(permission) || false;
}
