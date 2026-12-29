import Link from "next/link";
import Menu from "./Menu";

export default function Header() {
  return (
    <header className="relative border-b border-line bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="text-xl font-bold text-blueprint">
          CodeBlueprint
        </Link>
        <Menu />
      </div>
    </header>
  );
}
