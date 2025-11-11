'use client';

// Import Swiper React components
import {
  IoChevronBackCircleOutline,
  IoChevronForwardCircleOutline,
} from 'react-icons/io5';
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import Image from 'next/image';
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import 'swiper/css/zoom';
// import 'swiper/css/thumbs';
import 'swiper/css/effect-cards';
import 'swiper/css/effect-coverflow';
import 'swiper/css/effect-creative';
import 'swiper/css/effect-fade';

// import Swiper core and required modules
import { useRef } from 'react';
import {
  A11y,
  Autoplay,
  EffectCards,
  EffectCoverflow,
  EffectCreative,
  EffectFade,
  FreeMode,
  // Scrollbar,
  Keyboard,
  Navigation,
  Pagination,
  Zoom,
} from 'swiper/modules';

const images = [
  {
    id: 1,
    link: 'https://s3-alpha-sig.figma.com/img/e14a/3f27/7c8e5f161fd1317ecc5ff8ae5fafbfe2?Expires=1716163200&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=WcNd5witcmRPCsvMQvhXz26NPZXpo6VYuEJ8KR7W1NDJItMde1xERD1FIdksYwFw90r2bQ5DXi6awaUZYanudnBLLHGohtyYuijykBbJ7RtdfmEuQQtqIMpNcOQOKYuxzl5GtQb4lpNCwFh0FlxfJiZTvaIcJkt9d5CS3FhphupEyAA~hlC8fszfrpx288KPlWUWt5xuWIXY84yC9fGFTuGc2-qVqgG0xFzvs2Sxsdtpvn9jZkjme1hYDicb3ALSPNU5JYjpSB7ijVbL6yKmSFEBiU4Mp~xUFje-XsKz-bvnahvjDoxIhd9l5afCnctnw03KxyjbKp4hAE6lIdvO3w__',
    captionImage: '/assets/news-caption.svg',
    tag: 'Mains',
    answer: '/assets/ans-writing.svg',
  },
  {
    id: 2,
    link: 'https://s3-alpha-sig.figma.com/img/cec3/7738/62d5b087de4bbebe565f302e6c2b0a17?Expires=1716163200&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=EJDgo4qmPcCxcppkkYCFjqlLWUq0sfLj7mhi9sL13q5soSCQxizgdLgfDZEjMiti2conXkWRFhCPDBn2nalwUwRX3BhNSkz24MUeo7pwuAONGJbQthVeNjuQwy7sR9vfRhCiYrzvJx8HYrx2UlArQj1UOsowwtLK0LhTszDN4gZ~sI3VXjoHrvmrzBSIrWMuebyOM7a52deU~7FxzJzcdhRuleJYOK6G7pD5gGSK7Ot4dgkXUk8Q0F30HlgTEZw6ZkQYcwmQ3GyjMS6nvXC1aLnuW2-KEKgnrWV5HonZ5p1Y0vfEQ-9L4k~lV3pRqoxaBxT2aI9Nt~cAmIPBKbzykQ__',
    captionImage: '/assets/news-caption.svg',
    tag: 'Mains',
    answer: '/assets/ans-writing.svg',
  },
  {
    id: 3,
    link: 'https://s3-alpha-sig.figma.com/img/e14a/3f27/7c8e5f161fd1317ecc5ff8ae5fafbfe2?Expires=1716163200&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=WcNd5witcmRPCsvMQvhXz26NPZXpo6VYuEJ8KR7W1NDJItMde1xERD1FIdksYwFw90r2bQ5DXi6awaUZYanudnBLLHGohtyYuijykBbJ7RtdfmEuQQtqIMpNcOQOKYuxzl5GtQb4lpNCwFh0FlxfJiZTvaIcJkt9d5CS3FhphupEyAA~hlC8fszfrpx288KPlWUWt5xuWIXY84yC9fGFTuGc2-qVqgG0xFzvs2Sxsdtpvn9jZkjme1hYDicb3ALSPNU5JYjpSB7ijVbL6yKmSFEBiU4Mp~xUFje-XsKz-bvnahvjDoxIhd9l5afCnctnw03KxyjbKp4hAE6lIdvO3w__',
    captionImage: '/assets/news-caption.svg',
    tag: 'Mains',
    answer: '/assets/ans-writing.svg',
  },
  {
    id: 4,
    link: 'https://s3-alpha-sig.figma.com/img/cec3/7738/62d5b087de4bbebe565f302e6c2b0a17?Expires=1716163200&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=EJDgo4qmPcCxcppkkYCFjqlLWUq0sfLj7mhi9sL13q5soSCQxizgdLgfDZEjMiti2conXkWRFhCPDBn2nalwUwRX3BhNSkz24MUeo7pwuAONGJbQthVeNjuQwy7sR9vfRhCiYrzvJx8HYrx2UlArQj1UOsowwtLK0LhTszDN4gZ~sI3VXjoHrvmrzBSIrWMuebyOM7a52deU~7FxzJzcdhRuleJYOK6G7pD5gGSK7Ot4dgkXUk8Q0F30HlgTEZw6ZkQYcwmQ3GyjMS6nvXC1aLnuW2-KEKgnrWV5HonZ5p1Y0vfEQ-9L4k~lV3pRqoxaBxT2aI9Nt~cAmIPBKbzykQ__',
    captionImage: '/assets/news-caption.svg',
    tag: 'Mains',
    answer: '/assets/ans-writing.svg',
  },
  {
    id: 5,
    link: 'https://s3-alpha-sig.figma.com/img/e14a/3f27/7c8e5f161fd1317ecc5ff8ae5fafbfe2?Expires=1716163200&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=WcNd5witcmRPCsvMQvhXz26NPZXpo6VYuEJ8KR7W1NDJItMde1xERD1FIdksYwFw90r2bQ5DXi6awaUZYanudnBLLHGohtyYuijykBbJ7RtdfmEuQQtqIMpNcOQOKYuxzl5GtQb4lpNCwFh0FlxfJiZTvaIcJkt9d5CS3FhphupEyAA~hlC8fszfrpx288KPlWUWt5xuWIXY84yC9fGFTuGc2-qVqgG0xFzvs2Sxsdtpvn9jZkjme1hYDicb3ALSPNU5JYjpSB7ijVbL6yKmSFEBiU4Mp~xUFje-XsKz-bvnahvjDoxIhd9l5afCnctnw03KxyjbKp4hAE6lIdvO3w__',
    captionImage: '/assets/news-caption.svg',
    tag: 'Mains',
    answer: '/assets/ans-writing.svg',
  },
  {
    id: 6,
    link: 'https://s3-alpha-sig.figma.com/img/cec3/7738/62d5b087de4bbebe565f302e6c2b0a17?Expires=1716163200&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=EJDgo4qmPcCxcppkkYCFjqlLWUq0sfLj7mhi9sL13q5soSCQxizgdLgfDZEjMiti2conXkWRFhCPDBn2nalwUwRX3BhNSkz24MUeo7pwuAONGJbQthVeNjuQwy7sR9vfRhCiYrzvJx8HYrx2UlArQj1UOsowwtLK0LhTszDN4gZ~sI3VXjoHrvmrzBSIrWMuebyOM7a52deU~7FxzJzcdhRuleJYOK6G7pD5gGSK7Ot4dgkXUk8Q0F30HlgTEZw6ZkQYcwmQ3GyjMS6nvXC1aLnuW2-KEKgnrWV5HonZ5p1Y0vfEQ-9L4k~lV3pRqoxaBxT2aI9Nt~cAmIPBKbzykQ__',
    captionImage: '/assets/news-caption.svg',
    tag: 'Mains',
    answer: '/assets/ans-writing.svg',
  },
];

export default function HeroCarousel() {
  const swiperRef = useRef();

  function handleNext() {
    if (swiperRef.current) {
      swiperRef.current.swiper.slideNext();
    }
  }

  function handlePrev() {
    if (swiperRef.current) {
      swiperRef?.current.swiper.slidePrev();
    }
  }

  return (
    <section className={''}>
      <div className={'flex items-center justify-between gap-x-4'}>
        <button onClick={handlePrev} className={'2xl:hidden md:block hidden'}>
          <span className={'sr-only'}>Prev</span>
          <span>
            <IoChevronBackCircleOutline className={'size-8'} />
          </span>
        </button>
        <Swiper
          modules={[
            Navigation,
            Pagination,
            Keyboard,
            // Scrollbar,
            A11y,
            Zoom,
            FreeMode,
            Autoplay,
            EffectFade,
            EffectCoverflow,
            EffectCards,
            EffectCreative,
          ]}
          spaceBetween={0}
          freeMode={true}
          // slidesPerView={1}
          slidesPerView={'auto'}
          navigation={false}
          grabCursor={true}
          rewind={true}
          zoom={true}
          keyboard={{
            enabled: true,
          }}
          // lazy={true}
          loop={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          centeredSlides={true}
          pagination={{ clickable: true }}
          effect='fade'
          // scrollbar={{ draggable: true }}
          // effect='fade'
          // coverflowEffect={{
          //   rotate: 50,
          //   stretch: 0,
          //   depth: 100,
          //   modifier: 1,
          //   slideShadows: true,
          // }}
          // effect='cards'
          // effect='creative'
          // creativeEffect={{
          //   // prev: {
          //   //   shadow: true,
          //   //   translate: [0, 0, -400],
          //   //   scale: 0.5,
          //   // },
          //   // next: {
          //   //   translate: ['100%', 0, 0],
          //   //   scale: 0.5,
          //   // },
          //   prev: {
          //     shadow: true,
          //     translate: ['-20%', 0, -1],
          //   },
          //   next: {
          //     translate: ['100%', 0, 0],
          //   },
          // }}
          // onSlideChange={() => console.log('slide change')}
          // onSwiper={(swiper) => console.log(swiper)}

          ref={swiperRef}
          className={''}>
          {images.map((image, idx) => (
            <SwiperSlide key={idx} className={'2xl:mt-0 mt-4 h-screen w-full'}>
              <div
                className={
                  'relative aspect-auto flex w-full justify-center h-[calc(100dvh-15em)] 2xl:aspect-video 2xl:h-[calc(100dvh-6em)]'
                }>
                <Image
                  src={image.link}
                  alt={`slide-image-${image.id + 1}`}
                  width={2070}
                  height={2070}
                  priority={true}
                  className={
                    'w-full h-full object-cover md:rounded-2xl 2xl:rounded-none'
                  }
                />

                <div
                  className={
                    'absolute top-8 w-full px-8 flex justify-between items-center'
                  }>
                  <span
                    className={
                      'font-bold text-white text-base md:text-xl lg:text-3xl'
                    }>
                    {image.tag}
                  </span>
                  <span className={'hidden md:block aspect-video'}>
                    <Image
                      src={image.answer}
                      width={268}
                      height={29}
                      alt={'answer'}
                      className={'object-contain w-full h-full lg:pr-8'}
                    />
                  </span>
                </div>

                <div
                  className={
                    'absolute bottom-0 left-0 lg:translate-x-20 translate-x-48 -translate-y-36'
                  }>
                  <div className={'size-32'}>
                    <Image
                      src={image.captionImage}
                      alt={'news-caption'}
                      width={50}
                      height={40}
                      priority={true}
                      className={'object-cover w-full h-full'}
                    />
                  </div>
                </div>

                {/* banner on carousel */}
                <div
                  className={
                    'absolute bottom-8 right-4 md:right-12 lg:right-20 w-full md:w-11/12'
                  }>
                  <div
                    className={
                      'py-4 px-2 w-full md:bg-white/10 grid grid-cols-12 items-center md:backdrop-blur-xl mx-4 rounded-2xl gap-x-2'
                    }>
                    <div
                      className={
                        'hidden md:block col-span-1 justify-self-center'
                      }>
                      <Image
                        src={'/assets/banner-logo.jpeg'}
                        alt={''}
                        width={60}
                        height={30}
                        className={'object-cover w-full h-full rounded-lg'}
                      />
                    </div>
                    <div
                      className={
                        'md:col-span-9 col-span-full grid gap-y-1 justify-items-center md:justify-items-start md:gap-y-2'
                      }>
                      <h3
                        className={
                          'font-semibold text-sm md:text-base flex gap-x-1'
                        }>
                        <span
                          className={
                            'text-xs bg-red-500 px-1 py-1 rounded-md text-white '
                          }>
                          GS3
                        </span>
                        <span className={'text-white'}>Conservation</span>
                      </h3>
                      <p
                        className={
                          'text-white text-xs md:text-sm font-semibold'
                        }>
                        Analysis of campaign songs and newspaper ads of the BJP
                        and Congress during
                      </p>
                    </div>
                    <div
                      className={
                        'hidden md:block col-span-2 justify-self-center'
                      }>
                      <button
                        className={
                          'bg-stone-800 rounded-full px-4 py-2 text-white font-normal md:text-sm text-xs'
                        }>
                        Read more
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <button onClick={handleNext} className={'2xl:hidden md:block hidden'}>
          <span className={'sr-only'}>Next</span>
          <span>
            <IoChevronForwardCircleOutline className={'size-8'} />
          </span>
        </button>
      </div>
    </section>
  );
}
