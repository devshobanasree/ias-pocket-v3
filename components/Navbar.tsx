import Image from 'next/image';
import Link from 'next/link';

import NavLogo from '@/public/assets/logo.svg';
import { RxHamburgerMenu } from 'react-icons/rx';

export default function Navbar() {
  return (
    <>
      <header className={'shadow-md bg-white 2xl:hidden block'}>
        <nav
          className={
            'flex px-4 py-6 items-center justify-between border-b border-stone-300'
          }>
          <Link href={'/'} className={'flex items-center gap-x-2'}>
            <Image
              src={NavLogo}
              alt={'nav-logo'}
              width={NavLogo.width}
              height={NavLogo.height}
              priority={true}
              className={'rounded-full object-cover'}
            />
            <span className={'text-lg font-medium'}>Pocket IAS</span>
          </Link>

          <ul className={'block lg:hidden'}>
            <li>
              <button>
                <span className={'sr-only'}>hamburger menu</span>
                <span>
                  <RxHamburgerMenu className={'size-6'} />
                </span>
              </button>
            </li>
          </ul>

          <ul className={'hidden lg:flex items-center gap-x-8'}>
            <li>
              <Link href={'/'} className={'hover:text-pink-600'}>
                Today
              </Link>
            </li>
            <li>
              <Link href={'/'} className={'hover:text-pink-600'}>
                Mains
              </Link>
            </li>
            <li>
              <Link href={'/'} className={'hover:text-pink-600'}>
                Prelims
              </Link>
            </li>
            <li>
              <Link href={'/'} className={'hover:text-pink-600'}>
                Subjects
              </Link>
            </li>
            <li>
              <Link href={'/'} className={'hover:text-pink-600'}>
                CSAT
              </Link>
            </li>
            <li>
              <Link href={'/'} className={'hover:text-pink-600'}>
                Search
              </Link>
            </li>
            <li>
              <Link href={'/'} className={'hover:text-pink-600'}>
                Dashboard
              </Link>
            </li>
          </ul>

          <div className={'hidden lg:flex items-center gap-x-2'}>
            <button
              className={
                'px-4 py-2 bg-stone-800 text-white ring-1 ring-stone-800 text-sm rounded-md'
              }>
              Login
            </button>
            <button
              className={
                'px-4 py-2 bg-white text-stone-800 ring-1 ring-stone-800 text-sm rounded-md'
              }>
              Sign out
            </button>
          </div>
        </nav>
      </header>
      <div
        className={
          'py-2 sticky top-0 z-10 w-full flex justify-end bg-white/30 backdrop-blur-md 2xl:hidden'
        }>
        <Link href={'/'} className={'px-2 py-2 rounded-md hover:text-pink-600'}>
          GS1
        </Link>
        <Link href={'/'} className={'px-2 py-2 rounded-md hover:text-pink-600'}>
          GS2
        </Link>
        <Link href={'/'} className={'px-2 py-2 rounded-md hover:text-pink-600'}>
          GS3
        </Link>
        <Link href={'/'} className={'px-2 py-2 rounded-md hover:text-pink-600'}>
          GS4
        </Link>
      </div>
    </>
  );
}
