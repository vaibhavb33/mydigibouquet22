// Placeholder home page (FS-02). Replaced by the marketing home in FS-12
// once the brand direction (UX-01) and SEO templates (SEO-01/02) are approved.
export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-24 text-center">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        MyDigiBouquet
      </h1>
      <p className="max-w-md text-lg text-zinc-600 dark:text-zinc-400">
        Pick flowers, greenery, a bouquet style and a card, then send a free
        digital bouquet. Coming soon.
      </p>
    </main>
  );
}
