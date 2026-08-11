import type { Metadata } from "next";
import Link from "next/link";
import { Poppins } from "next/font/google";
import {
  ClerkProvider,
  SignInButton,
  SignUpButton,
  Show,
  UserButton,
} from "@clerk/nextjs";
import { dark } from "@clerk/themes";
import "./globals.css";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Flashy Cardy Course",
  description:
    "Master any subject with our interactive flashcard learning system.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("dark", "h-full", "antialiased", poppins.variable, poppins.className)}
      style={{ colorScheme: "dark" }}
    >
      <body className="flex min-h-full flex-col bg-slate-950 text-white">
        <ClerkProvider appearance={{ theme: dark }}>
          <header className="flex items-center justify-between px-6 py-5 sm:px-8">
            <Link
              href="/"
              className="text-lg font-bold tracking-tight text-white"
            >
              Flashy Cardy Course
            </Link>
            <div className="flex items-center gap-3">
              <Show when="signed-out">
                <SignInButton mode="modal">
                  <Button variant="outline">Sign In</Button>
                </SignInButton>
                <SignUpButton mode="modal">
                  <Button>Sign Up</Button>
                </SignUpButton>
              </Show>
              <Show when="signed-in">
                <Button
                  variant="ghost"
                  nativeButton={false}
                  render={<Link href="/dashboard" />}
                  className="rounded-md text-white hover:bg-slate-800"
                >
                  Dashboard
                </Button>
                <UserButton />
              </Show>
            </div>
          </header>
          {children}
        </ClerkProvider>
      </body>
    </html>
  );
}
