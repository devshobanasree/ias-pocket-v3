import Image from 'next/image';
import Link from 'next/link';
import { BsThreeDots } from 'react-icons/bs';

import Icon from '@/public/assets/accuracy 1.svg';
import NavLogo from '@/public/assets/logo.svg';
import UserImage from '@/public/assets/user.svg';

export default function Sidebar() {
  return (
    <header
      className={
        'bg-stone-200 2xl:block hidden  sticky left-0 top-0 h-screen col-span-1 w-full p-2'
      }>
      <nav className={'grid gap-y-2 space-y-4 h-full my-4'}>
        <div className={'grid content-start gap-y-2'}>
          <Link href={'/'} className={'flex items-center gap-x-2'}>
            <Image
              src={NavLogo}
              alt={'nav-logo'}
              blurDataURL={NavLogo.blurDataURL}
            />
            <span className={'text-base font-medium'}>Pocket IAS</span>
          </Link>
          <ul className={'grid gap-y-2'}>
            <li className={'py-2 hover:bg-stone-300 px-2 rounded-lg'}>
              <Link href={'/'} className={'flex items-center gap-x-2'}>
                <Image
                  src={Icon}
                  alt={'logo-1'}
                  width={Icon.width}
                  height={Icon.height}
                  // blurDataURL={'/assets/accuracy 1.svg'}
                />
                <span className={'text-base font-semibold'}>Mains CA</span>
              </Link>
            </li>
            <li
              className={
                'flex items-center gap-x-2 py-2 hover:bg-stone-300 px-2 rounded-lg'
              }>
              <Link href={'/'} className={'flex items-center gap-x-2'}>
                <Image
                  src={Icon}
                  alt={'logo-1'}
                  width={Icon.width}
                  height={Icon.height}
                  // blurDataURL={'/assets/accuracy 1.svg'}
                />
                <span className={'text-base font-semibold'}>Prelims CA</span>
              </Link>
            </li>
            <li
              className={
                'flex items-center gap-x-2 py-2 hover:bg-stone-300 px-2 rounded-lg'
              }>
              <Link href={'/'} className={'flex items-center gap-x-2'}>
                <Image
                  src={Icon}
                  alt={'logo-1'}
                  width={Icon.width}
                  height={Icon.height}
                  // blurDataURL={'/assets/accuracy 1.svg'}
                />
                <span className={'text-base font-semibold'}>Daily Test</span>
              </Link>
            </li>
          </ul>
        </div>
        <div
          className={'grid grid-cols-4 gap-x-1 items-center content-end pb-6'}>
          <div className={'col-span-1 '}>
            <Image
              src={UserImage}
              alt={''}
              width={UserImage.width}
              height={UserImage.height}
              blurDataURL={UserImage.blurDataURL}
            />
          </div>
          <div className={'col-span-2'}>
            <h5 className={'text-sm font-semibold'}>Surya</h5>
            <h6 className={'text-xs'}>@Surya_Velu</h6>
          </div>
          <button className={'col-span-1 self-center justify-self-center'}>
            <BsThreeDots />
          </button>
        </div>
      </nav>
    </header>
  );
}
