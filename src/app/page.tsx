export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 pb-20">
      <div className="flex max-w-3xl flex-col items-center text-center">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
          Welcome to{" "}
          <span className="text-blue-400">Flashy Cardy Course</span>
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
          Master any subject with our interactive flashcard learning system.
          <br />
          Create, study, and track your progress all in one place.
        </p>

        <div className="mt-12 w-full max-w-xl rounded-xl border border-slate-700/80 bg-slate-800/50 px-8 py-10 shadow-lg">
          <h2 className="text-xl font-bold text-white sm:text-2xl">
            Get Started Today
          </h2>
          <p className="mt-3 text-slate-400">
            Sign up or sign in to start creating your personalized flashcard
            decks.
          </p>
          <p className="mt-6 text-sm text-slate-500">
            Click the buttons in the header above to get started! 👇
          </p>
        </div>
      </div>
    </main>
  );
}
