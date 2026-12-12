const steps = [
  {
    title: "Next.js",
    text: "Projekts izveidots ar create-next-app, izmantojot App Router un TypeScript.",
  },
  {
    title: "GitHub",
    text: "Pirmkods glabājas GitHub repozitorijā.",
  },
  {
    title: "Vercel",
    text: "Lapa ir publicēta Vercel platformā un pieejama internetā.",
  },
];

export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center bg-zinc-50 px-6 py-24 font-sans dark:bg-black">
      <div className="w-full max-w-2xl">
        <p className="text-sm font-medium uppercase tracking-widest text-zinc-500">
          Mājasdarbs
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
          Mana Next.js lapa uz Vercel
        </h1>
        <p className="mt-4 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          Šī ir vienkārša tīmekļa lapa, kas izveidota ar Next.js un publicēta
          Vercel platformā.
        </p>

        <ol className="mt-10 space-y-4">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="flex gap-4 rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-950 text-sm font-semibold text-white dark:bg-zinc-50 dark:text-black">
                {i + 1}
              </span>
              <div>
                <h2 className="font-semibold text-zinc-950 dark:text-zinc-50">
                  {step.title}
                </h2>
                <p className="mt-1 text-zinc-600 dark:text-zinc-400">
                  {step.text}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </main>
  );
}
