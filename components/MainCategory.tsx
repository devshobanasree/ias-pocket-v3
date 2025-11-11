'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { FaPlusCircle } from 'react-icons/fa';
// Import Swiper React components
import { A11y, Autoplay, FreeMode, Navigation, Zoom } from 'swiper/modules';
import { Swiper, SwiperRef, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/zoom';

import {
  Dialog,
  DialogPanel,
  DialogTitle,
  Transition,
  TransitionChild,
} from '@headlessui/react';
import Link from 'next/link';
import { HiBars3, HiXMark } from 'react-icons/hi2';
import {
  IoChevronBackCircleOutline,
  IoChevronForwardCircleOutline,
} from 'react-icons/io5';
import { SwiperOptions } from 'swiper/types';

import ArticleImage1 from '@/public/assets/article-imag1.svg';
import ArticleImage2 from '@/public/assets/article-imag2.svg';
import ArticleImage3 from '@/public/assets/article-imag3.svg';
import ArticleImage4 from '@/public/assets/article-imag4.svg';
import ArticleImage5 from '@/public/assets/article-imag5.svg';
import ArticleImage6 from '@/public/assets/article-imag6.svg';

import CardIcon1 from '@/public/assets/ethics 1.svg';
import CardIcon2 from '@/public/assets/insurance 1.svg';
import CardIcon3 from '@/public/assets/people 1.svg';
import {
  default as CardIcon4,
  default as CardIcon5,
} from '@/public/assets/save 1.svg';

const contents = [
  {
    id: 1,
    title: 'GS1 Today',
    body: 'True wisdom remains agnostic to parties and candidates, recognizing only the button of truth and intrgrity',
    icon: CardIcon1,
    color: '#e4e4e4',
    addIcon: <FaPlusCircle className='size-6' />,
  },
  {
    id: 2,
    title: 'GS2 Today',
    body: 'Healthy citizens build strong nations affordable insurance fuels the motivation.',
    icon: CardIcon2,
    color: '#fff',
    addIcon: <FaPlusCircle className='size-6' />,
  },
  {
    id: 3,
    title: 'GS3 Today',
    body: 'Plant seeds of nutrition, reap fields of vitality; a plate of health, our shared reality.',
    icon: CardIcon3,
    color: '#fff',
    addIcon: <FaPlusCircle className='size-6' />,
  },
  {
    id: 4,
    title: 'GS4 Today',
    body: 'Empower every hand, uplift every heart; prosperity blooms when equality is the art.',
    icon: CardIcon4,
    color: '#c2c2c2',
    addIcon: <FaPlusCircle className='size-6' />,
  },
  {
    id: 5,
    title: 'Essay Today',
    body: "Nature's wisdom, our shield unseen; against viral foes, new defenses convene.",
    icon: CardIcon5,
    color: '#c2c2c2',
    addIcon: <FaPlusCircle className='size-6' />,
  },
];

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(' ');
}

const articles = [
  {
    id: '90f0e25d-3595-47a4-8689-acf131beae41',
    title: 'India reports a record 93% DPT3 immunisation coverage in 2022: WHO',
    subtitle: 'The Enduring India-France Partnership: A Study in Geopolitics',
    image: ArticleImage1,
    link: `today/gs1/90f0e25d-3595-47a4-8689-acf131beae41`,
  },
  {
    id: '106faf63-1c39-4008-855e-6a94659eea68',
    title:
      "Kerala's Railway Rollercoaster: A Tale of Tracks, Activists, and Hilarious Hijinks!",
    subtitle: '',
    image: ArticleImage2,
    link: `today/gs1/106faf63-1c39-4008-855e-6a94659eea68`,
  },
  {
    id: '2dd4d222-bae1-428b-84cc-989dfabed560',
    title: 'UKs illegal migration Bill on its way to becoming law',
    subtitle: '',
    image: ArticleImage3,
    link: `today/gs1/2dd4d222-bae1-428b-84cc-989dfabed560`,
  },
  {
    id: '80211530-618f-412a-a2c3-088deafde0b9',
    title: 'India, France and what keeps their ties ticking',
    subtitle: 'The Enduring India-France Partnership: A Study in Geopolitics',
    image: ArticleImage4,
    link: `today/gs1/80211530-618f-412a-a2c3-088deafde0b9`,
  },
  {
    id: 'f837f37f-c4a7-4fda-aecd-1e39c625ef36',
    title:
      'Online content creators and directors flag issues hurting business Experts say blocking orders of MIB lack appropriate reasoning',
    subtitle: 'The Enduring India-France Partnership: A Study in Geopolitics',
    image: ArticleImage5,
    link: `today/gs1/2dd4d222-bae1-428b-84cc-989dfabed560`,
  },
  {
    id: '1795e9f4-adfd-43df-91f6-27fd7bb90117',
    title: 'A push for GM mustard disregarding science, the law',
    subtitle:
      'Battle in Indian Supreme Court over Genetically Modified Mustard: Examining GM Crops and Concerns',
    image: ArticleImage6,
    link: `today/gs1/1795e9f4-adfd-43df-91f6-27fd7bb90117`,
  },
];

const swiperParams: SwiperOptions = {
  slidesPerView: 3,
  spaceBetween: 50,
  modules: [],
};

export default function MainCategory() {
  const [isMainOpen, setIsMainOpen] = useState(false);
  const swiperRef = useRef<SwiperRef>(null);

  function handleNext() {
    swiperRef?.current.swiper.slideNext();
  }

  function handlePrev() {
    swiperRef?.current.swiper.slidePrev();
  }

  function toggleMainModal() {
    setIsMainOpen((prev) => !prev);
  }

  return (
    <section>
      <div className={'py-3 lg:py-6 px-4 lg:px-8 space-y-6 my-8 bg-white'}>
        <h2 className={'text-2xl font-bold text-stone-700'}>MainCategory</h2>
        {/* SWIPER */}
        <Swiper
          modules={[Navigation, A11y, Zoom, FreeMode, Autoplay]}
          spaceBetween={40}
          slidesPerView={1.2}
          navigation={false}
          grabCursor={true}
          rewind={true}
          zoom={true}
          loop={false}
          // autoplay={{
          //   delay: 2500,
          //   disableOnInteraction: false,
          // }}
          // pagination={{ clickable: true }}
          // scrollbar={{ draggable: true }}
          // effect='fade'
          // onSlideChange={() => console.log('slide change')}
          // onSwiper={(swiper) => console.log(swiper)}
          breakpoints={{
            320: {
              slidesPerView: 1.3,
              spaceBetween: 20,
            },
            480: {
              slidesPerView: 1.3,
              spaceBetween: 20,
            },
            576: {
              slidesPerView: 1.4,
              // spaceBetween: 30,
            },
            640: {
              slidesPerView: 1.8,
              // spaceBetween: 30,
            },
            768: {
              slidesPerView: 2,
              // spaceBetween: 30,
            },
            992: {
              slidesPerView: 2.3,
              // spaceBetween: 50,
            },
            1024: {
              slidesPerView: 3.2,
              // spaceBetween: 50,
            },
          }}
          ref={swiperRef}
          className={''}>
          {contents.map((content) => {
            const { id, title, body, color, addIcon, icon } = content;

            return (
              <SwiperSlide key={id} className={''}>
                <div
                  className={`p-4 md:p-6 hover:scale-95 delay-150 duration-300 transform-gpu hover:cursor-pointer lg:p-4 rounded-3xl lg:h-72 h-60 w-auto shadow-lg grid content-center gap-y-4 ${
                    id === 2 && 'bg-gradient1'
                  } ${id === 3 && 'bg-gradient2'} ${
                    id === 5 && 'bg-gradient3'
                  }`}
                  style={{ backgroundColor: color }}
                  onClick={toggleMainModal}>
                  <div className={'space-y-4 h-full w-full'}>
                    <div className='flex items-center gap-x-4 p-2'>
                      <Image
                        src={icon}
                        alt={`icon-${id}`}
                        // width={30}
                        // height={30}
                        className={'size-10 md:size-14'}
                      />
                      <h4
                        className={classNames(
                          id === 1 ? 'text-stone-800' : '',
                          id === 2 ? 'text-white' : '',
                          id === 3 ? 'text-white' : '',
                          id === 4 ? 'text-stone-800' : '',
                          id === 5 ? 'text-stone-800' : '',
                          'lg:text-3xl md:text-2xl xs:text-lg text-base font-bold w-10'
                        )}>
                        {title}
                      </h4>
                    </div>
                    <p
                      className={classNames(
                        id === 1 ? 'text-stone-800' : '',
                        id === 2 ? 'text-white' : '',
                        id === 3 ? 'text-white' : '',
                        id === 4 ? 'text-stone-800' : '',
                        'lg:text-base text-sm font-normal xs:line-clamp-2 lg:line-clamp-none'
                      )}>
                      {body}
                    </p>
                  </div>
                  <button className='justify-self-end self-center'>
                    {addIcon}
                  </button>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>

        {/* MODAL */}
        <Transition appear show={isMainOpen}>
          <Dialog
            as='div'
            className='relative z-10 focus:outline-none'
            onClose={toggleMainModal}>
            <div className='fixed inset-0 z-10 w-screen overflow-y-clip bg-black/10 backdrop-blur-sm'>
              <div className='flex min-h-full items-center justify-center p-4'>
                <TransitionChild
                  as={'div'}
                  className={'animate__animated animate__fadeInUpBig'}
                  enter='transition-all ease-out duration-200 delay-100'
                  enterFrom='opacity-0 translate-y-4'
                  enterTo='opacity-100 translate-y-0'
                  leave='transition-all ease-in duration-150 delay-100'
                  leaveFrom='opacity-100 translate-y-0'
                  leaveTo='opacity-0 translate-y-4'>
                  <DialogPanel className='w-full max-w-5xl z-[100] rounded-xl mt-10 2xl:mt-0 bg-white overflow-hidden relative'>
                    <DialogTitle
                      as='div'
                      className='flex items-center justify-between bg-[#E4E4E4] px-4'>
                      <div></div>

                      <div className={'hidden md:flex items-center gap-x-2'}>
                        <div className={'flex items-center'}>
                          <span
                            className={
                              'text-white hover:text-stone-700 text-sm font-semibold px-3 py-2 hover:bg-slate-300 rounded-lg inline-flex items-center cursor-pointer'
                            }>
                            GS1
                          </span>
                          <span
                            className={
                              'text-white hover:text-stone-700 text-sm font-semibold px-3 py-2 hover:bg-slate-300 rounded-lg inline-flex items-center cursor-pointer'
                            }>
                            GS2
                          </span>
                          <span
                            className={
                              'text-white hover:text-stone-700 text-sm font-semibold px-3 py-2 hover:bg-slate-300 rounded-lg inline-flex items-center cursor-pointer'
                            }>
                            GS3
                          </span>
                          <span
                            className={
                              'text-white hover:text-stone-700 text-sm font-semibold px-3 py-2 hover:bg-slate-300 rounded-lg inline-flex items-center cursor-pointer'
                            }>
                            GS4
                          </span>
                        </div>
                        <div className={''}>
                          <span
                            className={
                              'text-white hover:text-stone-700 text-sm font-semibold px-3 py-2 hover:bg-slate-300 rounded-lg inline-flex items-center cursor-pointer'
                            }>
                            Essay
                          </span>
                        </div>
                      </div>

                      <div className={'flex items-center gap-x-2 py-4'}>
                        <button>
                          <span className={'sr-only'}>Menu</span>
                          <HiBars3 className={'size-6 cursor-pointer'} />
                        </button>
                        <button
                          type={'button'}
                          onClick={toggleMainModal}
                          className={'cursor-pointer justify-end'}>
                          <span className={'sr-only'}>Close</span>
                          <HiXMark className={'size-6 cursor-pointer'} />
                        </button>
                      </div>
                    </DialogTitle>

                    <div className={'overflow-y-scroll h-[calc(100dvh-6rem)]'}>
                      <div
                        className={'grid gap-y-4 p-4 md:p-6 lg:p-12 xl:mt-28'}>
                        {articles.map((item, idx) => {
                          return (
                            <div
                              key={item.id}
                              className={
                                'grid grid-cols-12 gap-4 items-center'
                              }>
                              <div className={'col-span-1'}>
                                <div className={'size-20'}>
                                  <Image
                                    src={item.image}
                                    alt={''}
                                    width={50}
                                    height={50}
                                    priority={true}
                                    className={'w-full h-full object-contain'}
                                    blurDataURL={item.image}
                                  />
                                </div>
                              </div>

                              <div
                                className={
                                  'col-span-9 self-center grid gap-y-2 ml-14 md:ml-10 lg:ml-8'
                                }>
                                <p
                                  className={
                                    'md:text-base lg:text-2xl font-semibold text-wrap'
                                  }>
                                  {item.title}
                                </p>
                                <p
                                  className={
                                    'text-sm lg:text-lg font-normal text-stone-400'
                                  }>
                                  {item.subtitle}
                                </p>
                                <div
                                  className={
                                    'lg:border-b lg:border-gray-300 mt-2'
                                  }
                                />
                              </div>

                              <div
                                className={
                                  'md:col-span-2 self-center justify-self-center'
                                }>
                                {/* <Button cn='text-nowrap px-2 py-1 md:px-4 md:py-2'>
                                  Read more
                                </Button> */}
                                <Link
                                  href={item.link}
                                  cn='text-nowrap px-2 py-1 md:px-4 md:py-2'>
                                  Read more
                                </Link>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      <div className={'flex items-center justify-center mb-8'}>
                        <Button cn='px-3 py-1.5 md:px-5 py-3 lg:px-10 lg:py-6'>
                          Share articles
                        </Button>
                      </div>
                    </div>
                  </DialogPanel>
                </TransitionChild>
              </div>
            </div>
          </Dialog>
        </Transition>

        {/* SWIPER BUTTON */}
        <div className={'flex justify-end gap-x-2'}>
          <button onClick={handlePrev}>
            <span className={'sr-only'}>Prev</span>
            <span>
              <IoChevronBackCircleOutline className={'size-6 lg:size-8'} />
            </span>
          </button>
          <button onClick={handleNext}>
            <span className={'sr-only'}>Next</span>
            <span>
              <IoChevronForwardCircleOutline className={'size-6 lg:size-8'} />
            </span>
          </button>
        </div>
        <div className={'border-b border-stone-300'}></div>
      </div>
    </section>
  );
}

function Button({ children, cn }: { children: string; cn: string }) {
  return (
    <button
      className={classNames(
        cn ? cn : 'px-4 py-2',
        'inline-flex justify-center rounded-md bg-black/10 font-medium text-blue-500 hover:text-white hover:bg-black/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/75 text-xs lg:text-base'
      )}>
      {children}
    </button>
  );
}
