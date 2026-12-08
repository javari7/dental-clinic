import Link from "next/link"

export default function Home() {
  return (
    <div className="min-h-dvh bg-home-img bg-cover bg-center bg-no-repeat">
      <main className="mx-auto grid min-h-dvh max-w-7xl items-center px-4 py-8 sm:px-10 sm:py-16">
        <section className="w-full max-w-xl rounded-3xl border border-white/70 bg-white/85 p-6 text-slate-800 shadow-xl backdrop-blur-sm sm:p-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-teal-700">
            Dental care for brighter smiles
          </p>
          <h1 className="text-3xl font-bold leading-tight sm:text-6xl">
            Premium Smile Dental Clinic
          </h1>
          <p className="mt-5 text-base text-slate-600 sm:text-lg">
            Welcome to Premium Smile Dental Clinic.
          </p>
          <Link
            href="/login"
            className="mt-8 inline-flex min-h-11 w-full items-center justify-center rounded-md bg-teal-700 px-6 font-semibold text-white shadow transition-colors hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2 sm:w-auto"
          >
            Employee Login
          </Link>
        </section>
      </main>
    </div>
  );
}
