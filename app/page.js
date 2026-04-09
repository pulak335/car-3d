import CarScroll from '@/components/CarScroll';

export const metadata = {
  title: "AVENTADOR | Lamborghini SCROLLYTELLING",
  description: "Experience the mechanical essence of the Aventador through a high-performance scroll experience.",
};

export default function Home() {
  return (
    <main className="bg-black">
      <CarScroll />
      
      {/* Absolute minimal footer for high-end boutique feel */}
      <footer className="relative z-20 py-10 text-center bg-black border-t border-white/5">
        <p className="brand-text text-[8px] text-white/20 tracking-[1em]">
          © 2024 LAMBORGHINI AVENTADOR / BOUTIQUE EXPERIENCE
        </p>
      </footer>
    </main>
  );
}
