'use client';

import Image from 'next/image';
import { useState } from 'react';

import ContentCover2 from '@/public/assets/image2.png';
import ListImage1 from '@/public/assets/Rectangle1.svg';
import ListImage2 from '@/public/assets/Rectangle2.svg';
import ListImage3 from '@/public/assets/Rectangle3.svg';
import ListImage4 from '@/public/assets/Rectangle4.svg';
import {
  Dialog,
  DialogPanel,
  DialogTitle,
  Transition,
  TransitionChild,
} from '@headlessui/react';
import { HiBars3, HiXMark } from 'react-icons/hi2';

const data = [
  {
    id: '7c45d7c5-14aa-4dd7-9f8e-7b6202c913d0',
    content: 'The Central Goods and Services Tax (Second Amendment) Bill, 2023',
    image: ListImage1,
    revision: false,
  },
  {
    id: '0b3e60cf-7417-4e06-9bbb-a2ccc6fc6079',
    content: 'The Motor Vehicles (Amendment) Act, 2019',
    image: ListImage2,
    revision: false,
  },
  {
    id: '739d617d-ec6a-4a26-8988-903ada230d2f',
    content: 'New Economic Policy (NEP) in 1991',
    image: ListImage3,
    revision: false,
  },
  {
    id: '8a77babd-1490-4b42-b8e5-9a86309aaf50',
    content: 'The Central Goods and Services Tax (Second Amendment) Bill, 2023',
    image: ListImage4,
    revision: true,
  },
];

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(' ');
}

export default function Container2() {
  return (
    <div
      className={
        'w-full h-full p-2 grid grid-cols-1 lg:grid-cols-3 lg:gap-x-10 gap-y-8'
      }>
      <ImageModal />
      <ListItems />
    </div>
  );
}

function ImageModal() {
  const [isImageOpen2, setIsImageOpen2] = useState(false);

  function toggleImageModal2() {
    setIsImageOpen2((prev) => !prev);
  }

  return (
    <div className={'lg:col-span-2 col-span-1 relative'}>
      <div className={'aspect-video md:h-full w-full h-96'}>
        <Image
          src={
            'https://s3-alpha-sig.figma.com/img/150b/2db1/f88ca4797228156b4a7c1f6d2c7b7902?Expires=1716163200&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=QxrMXLI3q6b~9UZLMXSVA7886bBd60XuOnXoGlacGK-N9aqwvlQXu~icVSvqHQhcLgsJQ8UwdDhiMqJKNpNcsLZKFJCDBCvKSIlqZIjAGeuyb6qENqc2l8CWd4yIM0hCNLxe64qyUDKa~1zcokfBUJolD2WzSG4cmLA9~IOGNY1lvsm99TdjS3Aiu1-kETZ3IHz-4Mixy0-wor6A1J0-XVShaVJwz9Urj86tfjffj5Df~i~K0YGhujAqOE51xzvyAwoJGHgnZvsdDS6ioTAgvnFzzNvocq6BMboj0rcZTvHiv3WpBCurl8p4YFBS~OCqyclniu5nALm4AfZrbIoaww__'
          }
          alt={'category-image-2'}
          height={2304}
          width={4096}
          priority={true}
          placeholder={'blur'}
          blurDataURL={ContentCover2.blurDataURL}
          className={'object-cover w-full h-full cursor-pointer rounded-2xl'}
          onClick={toggleImageModal2}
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
            'py-4 px-4 w-full bg-white/30 grid grid-cols-12 items-center backdrop-blur-3xl'
          }>
          <div className={'col-span-1 justify-self-center ml-6 md:ml-0'}>
            <div className={'size-14 md:size-16'}>
              <Image
                src={
                  'https://s3-alpha-sig.figma.com/img/150b/2db1/f88ca4797228156b4a7c1f6d2c7b7902?Expires=1716163200&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=QxrMXLI3q6b~9UZLMXSVA7886bBd60XuOnXoGlacGK-N9aqwvlQXu~icVSvqHQhcLgsJQ8UwdDhiMqJKNpNcsLZKFJCDBCvKSIlqZIjAGeuyb6qENqc2l8CWd4yIM0hCNLxe64qyUDKa~1zcokfBUJolD2WzSG4cmLA9~IOGNY1lvsm99TdjS3Aiu1-kETZ3IHz-4Mixy0-wor6A1J0-XVShaVJwz9Urj86tfjffj5Df~i~K0YGhujAqOE51xzvyAwoJGHgnZvsdDS6ioTAgvnFzzNvocq6BMboj0rcZTvHiv3WpBCurl8p4YFBS~OCqyclniu5nALm4AfZrbIoaww__'
                }
                alt={'category-image-2'}
                height={1920}
                width={1080}
                priority={true}
                placeholder={'blur'}
                blurDataURL={ContentCover2.blurDataURL}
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

      <Transition appear show={isImageOpen2}>
        <Dialog
          as='div'
          className='relative z-10 focus:outline-none'
          onClose={toggleImageModal2}>
          <div className='fixed inset-0 z-10 w-screen overflow-y-clip bg-black/10 backdrop-blur-sm'>
            <div className='flex min-h-full items-center justify-center p-4'>
              <TransitionChild
                as={'div'}
                className={'animate__animated animate__fadeInUpBig'}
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
                        'flex items-center gap-x-2 py-4 absolute z-50 right-4 top-4'
                      }>
                      <button>
                        <span className={'sr-only'}>Menu</span>
                        <HiBars3 className={'size-6 cursor-pointer'} />
                      </button>
                      <button
                        type={'button'}
                        onClick={toggleImageModal2}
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
                    <div className={'aspect-video md:h-full w-full h-96'}>
                      <Image
                        src={
                          'https://s3-alpha-sig.figma.com/img/150b/2db1/f88ca4797228156b4a7c1f6d2c7b7902?Expires=1716163200&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=QxrMXLI3q6b~9UZLMXSVA7886bBd60XuOnXoGlacGK-N9aqwvlQXu~icVSvqHQhcLgsJQ8UwdDhiMqJKNpNcsLZKFJCDBCvKSIlqZIjAGeuyb6qENqc2l8CWd4yIM0hCNLxe64qyUDKa~1zcokfBUJolD2WzSG4cmLA9~IOGNY1lvsm99TdjS3Aiu1-kETZ3IHz-4Mixy0-wor6A1J0-XVShaVJwz9Urj86tfjffj5Df~i~K0YGhujAqOE51xzvyAwoJGHgnZvsdDS6ioTAgvnFzzNvocq6BMboj0rcZTvHiv3WpBCurl8p4YFBS~OCqyclniu5nALm4AfZrbIoaww__'
                        }
                        alt={'category-image-2'}
                        height={2304}
                        width={4096}
                        priority={false}
                        placeholder={'blur'}
                        blurDataURL={ContentCover2.blurDataURL}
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

                    <div
                      className={
                        'absolute left-0 bottom-0 w-full overflow-y-hidden'
                      }>
                      <div
                        className={
                          'py-4 px-4 w-full bg-white/30 grid grid-cols-12 items-center backdrop-blur-3xl'
                        }>
                        <div
                          className={
                            'col-span-1 justify-self-center ml-6 md:ml-0'
                          }>
                          <div className={'size-14 md:size-16'}>
                            <Image
                              src={
                                'https://s3-alpha-sig.figma.com/img/150b/2db1/f88ca4797228156b4a7c1f6d2c7b7902?Expires=1716163200&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=QxrMXLI3q6b~9UZLMXSVA7886bBd60XuOnXoGlacGK-N9aqwvlQXu~icVSvqHQhcLgsJQ8UwdDhiMqJKNpNcsLZKFJCDBCvKSIlqZIjAGeuyb6qENqc2l8CWd4yIM0hCNLxe64qyUDKa~1zcokfBUJolD2WzSG4cmLA9~IOGNY1lvsm99TdjS3Aiu1-kETZ3IHz-4Mixy0-wor6A1J0-XVShaVJwz9Urj86tfjffj5Df~i~K0YGhujAqOE51xzvyAwoJGHgnZvsdDS6ioTAgvnFzzNvocq6BMboj0rcZTvHiv3WpBCurl8p4YFBS~OCqyclniu5nALm4AfZrbIoaww__'
                              }
                              alt={'category-image-1'}
                              height={1920}
                              width={1080}
                              priority={false}
                              placeholder={'blur'}
                              blurDataURL={ContentCover2.blurDataURL}
                              className={
                                'object-cover w-full h-full cursor-pointer rounded-lg'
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
                                  blurDataURL={item.image.blurDataURL}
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

function ListItems() {
  const [isListOpen2, setIsListOpen2] = useState(false);
  function toggleListModal2() {
    setIsListOpen2((prev) => !prev);
  }

  return (
    <div className={'h-full w-full col-span-1'}>
      <div
        className={
          'h-full w-full bg-white cursor-pointer shadow-2xl rounded-xl col-span-1 p-6 space-y-6'
        }
        onClick={toggleListModal2}>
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
                    priority={false}
                    className={'w-full h-full object-contain'}
                    blurDataURL={item.image.blurDataURL}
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

        <Transition appear show={isListOpen2}>
          <Dialog
            as='div'
            className='relative z-10 focus:outline-none'
            onClose={toggleListModal2}>
            <div
              className='fixed inset-0 z-10 w-screen overflow-y-clip bg-black/10 backdrop-blur-sm'
              onClick={toggleListModal2}>
              <div className='flex min-h-full items-center justify-center p-4'>
                <TransitionChild
                  as={'div'}
                  className={'animate__animated animate__fadeInUpBig'}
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
                          onClick={toggleListModal2}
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
                              className={
                                'flex items-center justify-start gap-4'
                              }>
                              <div className={''}>
                                <div className={'size-12 lg:size-24'}>
                                  <Image
                                    src={item.image}
                                    alt={''}
                                    width={50}
                                    height={50}
                                    priority={false}
                                    className={'w-full h-full object-contain'}
                                    blurDataURL={item.image.blurDataURL}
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
