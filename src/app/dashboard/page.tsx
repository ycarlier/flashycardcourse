import { auth, currentUser } from "@clerk/nextjs/server";

export const metadata = {
  title: "Dashboard",
  description: "Your FlashyCardy dashboard",
};

export default async function DashboardPage() {
  await auth.protect();

  const user = await currentUser();
  const name =
    user?.firstName ??
    user?.username ??
    user?.primaryEmailAddress?.emailAddress ??
    "there";

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-3 px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Dashboard</h1>
      <p className="text-muted-foreground text-lg">
        Welcome back, {name}. You&apos;re signed in.
      </p>
    </main>
  );
}
