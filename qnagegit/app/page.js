import Link from "next/link";
export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-[300px] py-2">
      <h1>selamat baca</h1>
      <Link href="/dashboard/user">Login</Link>
      <Link href="/dashboard/user">Register</Link>
    </div>
  );
}
