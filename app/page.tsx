import HeroCarousel from '@/components/HeroCarousel';
import MainCategory from '@/components/MainCategory';
import Navbar from '@/components/Navbar';
import PrelimsCategory from '@/components/PrelimsCategory';
import Sidebar from '@/components/Sidebar';

export default function Home() {
  return (
    <main>
      <div className={'grid grid-cols-6'}>
        <Sidebar />
        <div className={'2xl:col-span-5 col-span-full'}>
          <Navbar />
          <HeroCarousel />
          <MainCategory />
          <PrelimsCategory />
        </div>
      </div>
    </main>
  );
}
