export default function Footer() {
  return (
    <footer className="w-full border-t border-white/10 bg-black/40 py-8 mt-12 text-center text-sm text-gray-500">
      <div className="container mx-auto px-4">
        <p className="font-semibold text-gray-400 mb-2">FootballHub Premier League Platform</p>
        <p className="text-xs">&copy; {new Date().getFullYear()} FootballHub. Official Jersey Shop & ticket agent simulator. Built for demo purposes.</p>
      </div>
    </footer>
  );
}
