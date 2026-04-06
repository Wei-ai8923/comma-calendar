import { Link } from "wouter";
 
export default function NotFound() {
  return (
    <div className="container py-20 text-center">
      <h1 className="text-6xl font-bold text-gray-200 mb-4">404</h1>
      <p className="text-gray-500 mb-6">找不到此頁面</p>
      <Link href="/" className="text-sm text-[#38b900] hover:underline">
        回到首頁
      </Link>
    </div>
  );
}
