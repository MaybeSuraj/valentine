import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-linear-to-b from-[#ffe4ec] via-[#ffd6e0] to-[#ffc2d1] px-6 text-center text-rose-950">
      <div className="text-6xl">💔</div>
      <h1 className="mt-4 text-3xl font-bold">Valentine Not Found</h1>
      <p className="mt-2 text-rose-600">
        This valentine link doesn&apos;t exist or has been removed.
      </p>
      <Link
        href="/create"
        className="mt-6 rounded-full bg-rose-500 px-8 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-rose-600"
      >
        Create Your Own 💝
      </Link>
    </div>
  );
}
