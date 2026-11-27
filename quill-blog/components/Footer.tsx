export default function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="max-w-6xl mx-auto px-5 py-8 flex flex-col sm:flex-row gap-2 justify-between text-sm text-gray-500">
        <span>© {new Date().getFullYear()} Quill Labs</span>
        <span>Made by the Quill team, mostly on Fridays.</span>
      </div>
    </footer>
  );
}
