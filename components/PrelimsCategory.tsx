import Container1 from './Container1';
import Container2 from './Container2';
import Container3 from './Container3';
import TestModal from './TestModal';

export default function PrelimsCategory() {
  return (
    <section className={'space-y-4 lg:space-y-10 p-3 lg:py-6 px-4 lg:px-8'}>
      <h2
        className={'text-base md:text-lg lg:text-2xl font-bold text-stone-700'}>
        Prelims Category
      </h2>
      <Container1 />
      <Container2 />
      <Container3 />
      <TestModal />
    </section>
  );
}
