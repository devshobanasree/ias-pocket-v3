'use client';

import {
  Button,
  Dialog,
  DialogPanel,
  DialogTitle,
  Transition,
  TransitionChild,
} from '@headlessui/react';
import 'animate.css';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

type ArticleType = {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  link: string;
};

export default function MyModal({ article }: { article: ArticleType }) {
  const [isOpen, setIsOpen] = useState(() => {
    return article ? true : false;
  });

  console.log(article ? true : false);

  console.log(isOpen);

  function onToogleModal() {
    setIsOpen((prev) => !prev);
  }

  return (
    <section className={''}>
      {/* <Button
        onClick={onToogleModal}
        className='rounded-md bg-black/20 py-2 px-4 text-sm font-medium text-white focus:outline-none data-[hover]:bg-black/30 data-[focus]:outline-1 data-[focus]:outline-white'>
        Open dialog
      </Button> */}

      <Transition appear show={isOpen}>
        <Dialog
          as='div'
          className='relative z-10 focus:outline-none'
          onClose={close}>
          <div className='fixed inset-0 z-10 w-screen overflow-y-auto'>
            <div className='flex min-h-full items-center justify-center p-4'>
              <TransitionChild
                as={'div'}
                className={'animate__animated animate__backInDown'}
                enter='transition-all ease-out duration-200'
                enterFrom='opacity-0 translate-y-4'
                enterTo='opacity-100 translate-y-0'
                leave='transition-all ease-in duration-150'
                leaveFrom='opacity-100 translate-y-0'
                leaveTo='opacity-0 translate-y-4'>
                <DialogPanel className='w-full max-w-xl rounded-xl bg-gradient1 p-6'>
                  <DialogTitle
                    as='span'
                    className='text-base/7 font-medium text-white'>
                    {/* {article?.id} */} Article
                  </DialogTitle>

                  <h2 className={'text-2xl font-bold'}>{article?.title}</h2>
                  <p className={'font-semibold mt-2 text-sm/6 text-white/50'}>
                    {article?.subtitle}
                  </p>
                  <div className={'relative size-20'}>
                    <Image src={article?.image} alt={article.title} fill />
                  </div>
                  <div className='mt-4'>
                    <Button
                      className='inline-flex items-center gap-2 rounded-md bg-gray-700 py-1.5 px-3 text-sm/6 font-semibold text-white shadow-inner shadow-white/10 focus:outline-none data-[hover]:bg-gray-600 data-[open]:bg-gray-700 data-[focus]:outline-1 data-[focus]:outline-white'
                      onClick={onToogleModal}>
                      Got it, thanks!
                    </Button>
                    <Link
                      href={'/'}
                      className='inline-flex items-center gap-2 rounded-md bg-gray-700 py-1.5 px-3 text-sm/6 font-semibold text-white shadow-inner shadow-white/10 focus:outline-none data-[hover]:bg-gray-600 data-[open]:bg-gray-700 data-[focus]:outline-1 data-[focus]:outline-white'
                      onClick={onToogleModal}>
                      Go Back
                    </Link>
                  </div>
                </DialogPanel>
              </TransitionChild>
            </div>
          </div>
        </Dialog>
      </Transition>
    </section>
  );
}
