'use client';

import 'animate.css';
import Image from 'next/image';
import { useState } from 'react';

import {
  Dialog,
  DialogPanel,
  DialogTitle,
  Transition,
  TransitionChild,
} from '@headlessui/react';

import { HiBars3, HiXMark } from 'react-icons/hi2';

import ContentCover from '@/public/assets/image1.jpeg';
import ListImage1 from '@/public/assets/Rectangle1.svg';
import ListImage2 from '@/public/assets/Rectangle2.svg';
import ListImage3 from '@/public/assets/Rectangle3.svg';
import ListImage4 from '@/public/assets/Rectangle4.svg';

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(' ');
}

const data = [
  {
    id: '8ac416bf-71d9-45e6-a1ef-930133da5f9c',
    content: 'The Central Goods and Services Tax (Second Amendment) Bill, 2023',
    image: ListImage1,
    revision: false,
  },
  {
    id: '0b91f9f3-6522-410c-836b-4f3bd9d6c26e',
    content: 'The Motor Vehicles (Amendment) Act, 2019',
    image: ListImage2,
    revision: false,
  },
  {
    id: '929f15c2-0a33-45e3-9f47-50a89921de7e',
    content: 'New Economic Policy (NEP) in 1991',
    image: ListImage3,
    revision: false,
  },
  {
    id: 'c66a0ee8-10ba-4312-9480-f5d7e85006b8',
    content: 'The Central Goods and Services Tax (Second Amendment) Bill, 2023',
    image: ListImage4,
    revision: true,
  },
];

export default function TestModal() {
  return (
    <div
      className={
        'w-full h-full p-2 grid grid-cols-1 lg:grid-cols-3 md:gap-x-10 gap-y-8'
      }>
      <ListItems />
      <ImageModal />
    </div>
  );
}

function ListItems() {
  const [isTestList, setIsTestList] = useState(false);

  function toggleTestListModal() {
    setIsTestList((prev) => !prev);
  }

  return (
    <div
      className={
        'h-full w-full bg-white shadow-2xl cursor-pointer rounded-xl lg:col-span-1 col-span-full p-6 space-y-6'
      }
      onClick={toggleTestListModal}>
      <div className='grid gap-y-2'>
        <h2 className='text-sm'>Indian Economy</h2>
        <h3 className='text-lg font-semibold'>
          GST: Removing Cascading Effects
        </h3>
      </div>

      {/* List items */}
      <div className={'grid gap-y-4'}>
        {data.map((item, idx) => (
          <div
            key={item.id}
            className={'grid grid-cols-4 gap-x-4 cursor-pointer'}>
            <div className={'col-span-1 self-center'}>
              <div className={''}>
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

            <div className={'col-span-3 self-center grid gap-y-1'}>
              {item.revision && (
                <span
                  className={
                    'px-2 py-1 text-xs text-white justify-self-start bg-red-500 rounded-full'
                  }>
                  Revision
                </span>
              )}
              <p className={'text-sm font-semibold'}>{item.content}</p>
              <div className={'lg:border-b lg:border-gray-300 mt-2'} />
            </div>
          </div>
        ))}
      </div>
      <Transition appear show={isTestList}>
        <Dialog
          as='div'
          className='relative z-10 focus:outline-none'
          onClose={toggleTestListModal}>
          <div
            className='fixed inset-0 z-10 w-screen overflow-y-clip bg-black/10 backdrop-blur-sm'
            onClick={toggleTestListModal}>
            <div className='flex min-h-full items-center justify-center p-4'>
              <TransitionChild
                as={'div'}
                className={'animate__animated animate__fadeInTopLeft'}
                enter='transition-all ease-out duration-200'
                enterFrom='opacity-0 translate-y-4'
                enterTo='opacity-100 translate-y-0'
                leave='transition-all ease-in duration-150'
                leaveFrom='opacity-100 translate-y-0'
                leaveTo='opacity-0 translate-y-4'>
                <DialogPanel className='w-full max-w-5xl z-[100] rounded-xl mt-10 2xl:mt-0 bg-white overflow-hidden relative'>
                  <DialogTitle
                    as='div'
                    className='flex items-center justify-end bg-[#E4E4E4] px-4'>
                    <div className={'flex items-center gap-x-2 py-4'}>
                      <button>
                        <span className={'sr-only'}>Menu</span>
                        <HiBars3 className={'size-6 cursor-pointer'} />
                      </button>
                      <button
                        type={'button'}
                        onClick={toggleTestListModal}
                        className={'cursor-pointer justify-end'}>
                        <span className={'sr-only'}>Close</span>
                        <HiXMark className={'size-6 cursor-pointer'} />
                      </button>
                    </div>
                  </DialogTitle>

                  <div className={'overflow-y-scroll h-[calc(100dvh-6rem)]'}>
                    <div className={'grid gap-y-4 p-4 md:p-6 lg:p-14'}>
                      <div className='grid gap-y-2 mt-8'>
                        <h2 className='text-sm lg:text-2xl font-medium text-stone-400'>
                          Indian Economy
                        </h2>
                        <h3 className='text-xl lg:text-4xl font-bold'>
                          GST: Removing Cascading Effects
                        </h3>
                      </div>
                      {data.map((item, idx) => {
                        return (
                          <div
                            key={idx + 1}
                            className={'flex items-center justify-start gap-4'}>
                            <div className={''}>
                              <div className={'size-12 lg:size-24'}>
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
                                'col-span-3 self-center grid gap-y-1 w-full'
                              }>
                              {item.revision && (
                                <span
                                  className={
                                    'px-2 py-1 text-xs text-white justify-self-start bg-red-500 rounded-full'
                                  }>
                                  Revision
                                </span>
                              )}
                              <p
                                className={
                                  'text-base lg:text-lg font-semibold'
                                }>
                                {item.content}
                              </p>
                              <div
                                className={
                                  'lg:border-b lg:border-gray-300 lg:mt-8'
                                }
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className={'flex items-center justify-center mb-8'}>
                      <Button cn='px-3 py-2 lg:px-6 lg:py-4'>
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
    </div>
  );
}

function ImageModal() {
  const [isTestImage, setIsTestImage] = useState(false);

  function toggleTestImageModal() {
    setIsTestImage((prev) => !prev);
  }

  return (
    <div className={'lg:col-span-2 col-span-1 relative'}>
      <div className={'aspect-video md:h-full w-full h-96'}>
        <Image
          src={
            'https://s3-alpha-sig.figma.com/img/5928/523b/5f7a3ecec63ad2a36797cdff892b2e67?Expires=1716163200&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=WHDTZ23MsttiqvQo7o7vGLi2JhrdjyjD9j6c81666spwBmjYRoOWhwvKyjQvwZ8x55Kyk8YLtcBW0zjKOwDoEoADfRI97WEmJ4RHwhi4gWZH3vJ2SLkD9cBVtQXmFozIN9772L51dQ1Z946tHaEHkh1vuFzVM8lFo7wQcd1XRyysk~mo146OFLY9-oKWkK8k38AXbZvzOeQCvu6qBMrFuo8HKzab9bJW2bRSy5EY9IOZAyFLN4nKiVddLZxKnXLz7VvnkwCn9l7tRqTS-WTpP5l6AsEdJi9WNtJLaBSYZkdqgZEMqV-9t8HPINVZPaLxOrT7U9q3rnU7i0nH2p9EPg__'
          }
          alt={'category-image-1'}
          height={1920}
          width={1080}
          priority={true}
          placeholder={'blur'}
          blurDataURL={ContentCover.blurDataURL}
          className={'object-cover w-full h-full cursor-pointer rounded-2xl'}
          onClick={toggleTestImageModal}
        />
      </div>

      <div className={'absolute top-8 left-6'}>
        <h3 className={'text-base font-medium text-white'}>
          International Affairs
        </h3>
      </div>

      <div className={'absolute bottom-40 left-6 w-min'}>
        <h4
          className={'text-base md:text-2xl lg:text-3xl text-white font-bold'}>
          ISRAEL IRAN CONFLICT
        </h4>
      </div>

      <div
        className={
          'absolute left-0 bottom-0 w-full rounded-bl-2xl rounded-br-2xl overflow-y-hidden'
        }>
        <div
          className={
            'py-4 px-4 w-full bg-red-600/90 grid grid-cols-12 items-center backdrop-blur-3xl'
          }>
          <div className={'col-span-1 justify-self-center ml-6 md:ml-0'}>
            <div className={'size-14 md:size-16'}>
              <Image
                src={
                  'https://s3-alpha-sig.figma.com/img/5928/523b/5f7a3ecec63ad2a36797cdff892b2e67?Expires=1716163200&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=WHDTZ23MsttiqvQo7o7vGLi2JhrdjyjD9j6c81666spwBmjYRoOWhwvKyjQvwZ8x55Kyk8YLtcBW0zjKOwDoEoADfRI97WEmJ4RHwhi4gWZH3vJ2SLkD9cBVtQXmFozIN9772L51dQ1Z946tHaEHkh1vuFzVM8lFo7wQcd1XRyysk~mo146OFLY9-oKWkK8k38AXbZvzOeQCvu6qBMrFuo8HKzab9bJW2bRSy5EY9IOZAyFLN4nKiVddLZxKnXLz7VvnkwCn9l7tRqTS-WTpP5l6AsEdJi9WNtJLaBSYZkdqgZEMqV-9t8HPINVZPaLxOrT7U9q3rnU7i0nH2p9EPg__'
                }
                alt={'category-image-1'}
                height={1920}
                width={1080}
                priority={false}
                placeholder={'blur'}
                blurDataURL={ContentCover.blurDataURL}
                className={
                  'object-cover w-full h-full cursor-pointer rounded-lg'
                }
              />
            </div>
          </div>

          <div className={'col-span-11 grid gap-y-1 ml-12 md:ml-4'}>
            <h3
              className={
                'font-semibold text-sm md:text-base text-stone-300 flex gap-x-1'
              }>
              <span
                className={
                  'text-xs hidden bg-red-500 px-1 py-1 rounded-md text-white '
                }>
                GS3
              </span>
              <span>Conservation</span>
            </h3>
            <p className={'text-white text-xs md:text-sm font-semibold'}>
              Analysis of campaign songs and newspaper ads of the BJP and
              Congress during
            </p>
          </div>
        </div>
      </div>
      <Transition appear show={isTestImage}>
        <Dialog
          as='div'
          className='relative z-10 focus:outline-none'
          onClose={toggleTestImageModal}>
          <div className='fixed inset-0 z-10 w-screen overflow-y-clip bg-black/10 backdrop-blur-sm'>
            <div className='flex min-h-full items-center justify-center p-4'>
              <TransitionChild
                as={'div'}
                className={'animate__animated animate__fadeInTopRight'}
                enter='transition-all ease-out duration-200'
                enterFrom='opacity-0 translate-y-4'
                enterTo='opacity-100 translate-y-0'
                leave='transition-all ease-in duration-150'
                leaveFrom='opacity-100 translate-y-0'
                leaveTo='opacity-0 translate-y-4'>
                <DialogPanel className='w-full max-w-5xl z-[100] rounded-xl mt-10 2xl:mt-0 bg-white overflow-hidden relative'>
                  <DialogTitle
                    as='div'
                    className='flex items-center justify-end relative'>
                    <div
                      className={
                        'flex items-center gap-x-2 py-4 absolute right-4 z-50 top-4'
                      }>
                      <button>
                        <span className={'sr-only'}>Menu</span>
                        <HiBars3 className={'size-6 cursor-pointer'} />
                      </button>
                      <button
                        type={'button'}
                        onClick={toggleTestImageModal}
                        className={'cursor-pointer justify-end'}>
                        <span className={'sr-only'}>Close</span>
                        <HiXMark className={'size-6 cursor-pointer'} />
                      </button>
                    </div>
                  </DialogTitle>
                  <div
                    className={
                      'overflow-y-scroll h-[calc(100dvh-20rem)] md:h-screen relative no-scrollbar'
                    }>
                    <div
                      className={
                        'aspect-video md:h-full w-full h-96 overflow-y-hidden rounded-tl-xl rounded-tr-xl'
                      }>
                      <Image
                        src={
                          'https://s3-alpha-sig.figma.com/img/5928/523b/5f7a3ecec63ad2a36797cdff892b2e67?Expires=1716163200&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=WHDTZ23MsttiqvQo7o7vGLi2JhrdjyjD9j6c81666spwBmjYRoOWhwvKyjQvwZ8x55Kyk8YLtcBW0zjKOwDoEoADfRI97WEmJ4RHwhi4gWZH3vJ2SLkD9cBVtQXmFozIN9772L51dQ1Z946tHaEHkh1vuFzVM8lFo7wQcd1XRyysk~mo146OFLY9-oKWkK8k38AXbZvzOeQCvu6qBMrFuo8HKzab9bJW2bRSy5EY9IOZAyFLN4nKiVddLZxKnXLz7VvnkwCn9l7tRqTS-WTpP5l6AsEdJi9WNtJLaBSYZkdqgZEMqV-9t8HPINVZPaLxOrT7U9q3rnU7i0nH2p9EPg__'
                        }
                        alt={'category-image-1'}
                        height={1920}
                        width={1080}
                        priority={false}
                        placeholder={'blur'}
                        blurDataURL={ContentCover.blurDataURL}
                        className={'object-cover w-full h-full cursor-pointer'}
                      />
                    </div>

                    <div className={'absolute top-8 left-6'}>
                      <h3 className={'text-base font-medium text-white'}>
                        International Affairs
                      </h3>
                    </div>

                    <div className={'absolute bottom-40 left-6 w-min'}>
                      <h4
                        className={
                          'text-base md:text-2xl lg:text-3xl text-white font-bold'
                        }>
                        ISRAEL IRAN CONFLICT
                      </h4>
                    </div>

                    <div className={'absolute left-0 bottom-0 w-full'}>
                      <div
                        className={
                          'py-4 px-4 w-full bg-red-600/90 grid grid-cols-12 items-center backdrop-blur-3xl'
                        }>
                        <div
                          className={
                            'col-span-1 justify-self-center ml-6 md:ml-0'
                          }>
                          <div className={'size-14 md:size-16'}>
                            <Image
                              src={
                                'https://s3-alpha-sig.figma.com/img/5928/523b/5f7a3ecec63ad2a36797cdff892b2e67?Expires=1716163200&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=WHDTZ23MsttiqvQo7o7vGLi2JhrdjyjD9j6c81666spwBmjYRoOWhwvKyjQvwZ8x55Kyk8YLtcBW0zjKOwDoEoADfRI97WEmJ4RHwhi4gWZH3vJ2SLkD9cBVtQXmFozIN9772L51dQ1Z946tHaEHkh1vuFzVM8lFo7wQcd1XRyysk~mo146OFLY9-oKWkK8k38AXbZvzOeQCvu6qBMrFuo8HKzab9bJW2bRSy5EY9IOZAyFLN4nKiVddLZxKnXLz7VvnkwCn9l7tRqTS-WTpP5l6AsEdJi9WNtJLaBSYZkdqgZEMqV-9t8HPINVZPaLxOrT7U9q3rnU7i0nH2p9EPg__'
                              }
                              alt={'category-image-1'}
                              height={1920}
                              width={1080}
                              priority={false}
                              placeholder={'blur'}
                              blurDataURL={ContentCover.blurDataURL}
                              className={
                                'object-cover w-full h-full rounded-xl cursor-pointer'
                              }
                            />
                          </div>
                        </div>

                        <div
                          className={'col-span-11 grid gap-y-1 ml-12 md:ml-4'}>
                          <h3
                            className={
                              'font-semibold text-sm md:text-base text-stone-300 flex gap-x-1'
                            }>
                            <span
                              className={
                                'text-xs hidden bg-red-500 px-1 py-1 rounded-md text-white '
                              }>
                              GS3
                            </span>
                            <span>Conservation</span>
                          </h3>
                          <p
                            className={
                              'text-white text-xs md:text-sm font-semibold'
                            }>
                            Analysis of campaign songs and newspaper ads of the
                            BJP and Congress during
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className={'grid gap-y-4 p-4 md:p-6 lg:p-14'}>
                      <div className='grid gap-y-2 mt-8'>
                        <h2 className='text-sm lg:text-2xl font-medium text-stone-400'>
                          Indian Economy
                        </h2>
                        <h3 className='text-xl lg:text-4xl font-bold'>
                          GST: Removing Cascading Effects
                        </h3>
                      </div>
                      {data.map((item, idx) => {
                        return (
                          <div
                            key={idx + 1}
                            className={'flex items-center justify-start gap-4'}>
                            <div className={''}>
                              <div className={'size-12 lg:size-24'}>
                                <Image
                                  src={item.image}
                                  alt={''}
                                  width={50}
                                  height={50}
                                  priority={false}
                                  className={'w-full h-full object-contain'}
                                  blurDataURL={item.image}
                                />
                              </div>
                            </div>
                            <div
                              className={
                                'col-span-3 self-center grid gap-y-1 w-full'
                              }>
                              {item.revision && (
                                <span
                                  className={
                                    'px-2 py-1 text-xs text-white justify-self-start bg-red-500 rounded-full'
                                  }>
                                  Revision
                                </span>
                              )}
                              <p
                                className={
                                  'text-base lg:text-lg font-semibold'
                                }>
                                {item.content}
                              </p>
                              <div
                                className={
                                  'lg:border-b lg:border-gray-300 lg:mt-8'
                                }
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </DialogPanel>
              </TransitionChild>
            </div>
          </div>
        </Dialog>
      </Transition>
    </div>
  );
}

function Button({ children, cn }: { children: string; cn: string }) {
  return (
    <button
      className={classNames(
        cn ? cn : 'lg:px-10 lg:py-6 md:px-5 md:py-3',
        'inline-flex justify-center rounded-md bg-black/10 md:text-base text-sm lg:text-lg font-medium text-blue-500 hover:text-white hover:bg-black/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/75 lg:px-10 lg:py-6 md:px-5 md:py-3'
      )}>
      {children}
    </button>
  );
}
