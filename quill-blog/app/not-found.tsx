import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-20 text-center">
      <h2 className="text-2xl font-semibold mb-3">Page not found</h2>
      <Link href="/" className="text-rust underline">Back home</Link>
    </div>
  );
}
