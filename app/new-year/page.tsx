import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import NewYear from "@/components/sections/new-year";

export default function NewYearPage() {
  return (
    <div className="flex flex-col min-h-[100dvh]">
      <Navbar />
      <main id="top" className="flex-1">
        <NewYear />
      </main>
      <Footer />
    </div>
  );
}
