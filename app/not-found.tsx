import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-maroon px-6 text-center text-ivory">
      <span className="label text-gold">Page not found</span>
      <h1 className="mt-5 font-display text-6xl italic text-champagne">Lost in the gallery</h1>
      <Link href="/" className="btn-gold label mt-10">Return Home</Link>
    </main>
  );
}
