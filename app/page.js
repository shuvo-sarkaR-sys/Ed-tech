import Navbar from "@/components/Navbar";
import Image from "next/image";
 
export default function Home() {
  return (
    <div className="bg-white text-black">
     <Navbar />
      <main className="min-h-screen hero-img   flex flex-col items-center justify-center p-4">
        <h1 className="text-7xl font-bold mb-6">Welcome to EdTech</h1>
        <p className="text-lg mb-6 text-center">
          Your gateway to quality education and learning resources.
        </p>
        <Image
          src="/education.png"
          alt="Education Image"
          width={400}
          height={300}
        />
      </main>
   
    </div>
  );
}
