import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const isProtectedRoute = createRouteMatcher([
  "/dashboard(.*)",
  "/agent(.*)",
  "/opportunities(.*)",
  "/campaigns(.*)",
  "/audiences(.*)",
  "/analytics(.*)",
  "/contacts(.*)",
  "/companies(.*)",
  "/deals(.*)",
  "/integrations(.*)",
  "/brand(.*)",
  "/knowledge(.*)",
  "/approvals(.*)",
  "/activity(.*)",
  "/settings(.*)",
  "/onboarding(.*)",
]);

export default clerkMiddleware(async (auth, request) => {
  if (isProtectedRoute(request)) {
    await auth.protect();
  }
});

export const config = {
  matcher: [
    "/dashboard(.*)",
    "/agent(.*)",
    "/opportunities(.*)",
    "/campaigns(.*)",
    "/audiences(.*)",
    "/analytics(.*)",
    "/contacts(.*)",
    "/companies(.*)",
    "/deals(.*)",
    "/integrations(.*)",
    "/brand(.*)",
    "/knowledge(.*)",
    "/approvals(.*)",
    "/activity(.*)",
    "/settings(.*)",
    "/onboarding(.*)",
  ],
};
