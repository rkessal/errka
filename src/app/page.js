import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center dark:bg-black">
      <main className="text-2xl flex min-h-screen w-full px-8 max-w-480 flex-col items-center justify-between py-32 dark:bg-black sm:items-start">
        <article className="max-w-xl text-balance">
          <p className="mb-4">
            ERRKA is a French creative web developer collaborating with designers and studios to transform ambitious concepts into refined, high-performance digital experiences.
          </p>
          <p className="mb-8">
            He crafts distinctive websites where detail is never accidental.
          </p>
          <p><Link href="mailto:hello@errka.com" className="hover:underline">hello@errka.dev</Link></p>
        </article>
      </main>
    </div>
  );
}
