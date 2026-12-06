import MobileNav from "@/components/MobileNav";
import Sidebar from "@/components/Sidebar";

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <main className="flex min-h-screen w-full flex-col bg-gray-25 font-inter md:flex-row">
      <Sidebar />
      <div className="flex flex-1 flex-col">
        <MobileNav />
        <div className="flex-1 px-5 py-6 lg:px-10 lg:py-8">{children}</div>
      </div>
    </main>
  );
}
