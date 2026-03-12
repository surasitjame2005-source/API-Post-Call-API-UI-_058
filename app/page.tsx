import Link from "next/link";
import UsersClientComplete from "./components/UserClientComplete";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-50">

      {/* เมนู */}
      <nav className="max-w-3xl mx-auto flex gap-6 p-6 text-gray-600">
        <Link href="/" className="hover:text-black">Home</Link>
        <Link href="/post" className="hover:text-black">Post</Link>
      </nav>

      {/* เนื้อหา */}
      <div className="max-w-3xl mx-auto px-6">

        <h1 className="text-2xl font-semibold text-gray-800 mb-6">
          หน้าแรก
        </h1>

        <div className="bg-white border rounded-md p-5">
          <UsersClientComplete />
        </div>

      </div>
    </main>
  );
}