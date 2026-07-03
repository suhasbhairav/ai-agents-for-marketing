import "server-only";
import { auth, currentUser } from "@clerk/nextjs/server";

export async function getCurrentActor() {
  const session = await auth();
  const user = await currentUser();
  return {
    userId: session.userId || "demo-user",
    role: "owner",
    email: user?.primaryEmailAddress?.emailAddress || "demo@marketingos.ai",
    name: user?.fullName || "Demo Marketer",
  };
}
