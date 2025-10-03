'use Client';

import Link from 'next/link';
import {
  UserGroupIcon,
  HomeIcon,
  DocumentDuplicateIcon,
} from '@heroicons/react/24/outline';
import { usePathname } from 'next/navigation'
import clsx from 'clsx'

interface Link {
  name: string;
  href: string;
  icon: React.ElementType;
}

export default function NavLinks({links}: {links: Link[]}) {
    const pathName = usePathname();
    return (
        <>
       {links.map((link:any)=>{
            const LinkIcon = link.icon
            return (
                <Link 
                key={link.name}
                href={link.href}
                className={
        clsx("flex h-[48px] grow items-center justify-center gap-2 rounded-md bg-gray-50 p-3",
                {
                'bg-sky-100 text-blue-600':pathName === link.href,
                },)}
                >
                 <LinkIcon className="w-6"></LinkIcon>
                 <p className="hidden md:block"></p>
                
                </Link>
            )
        })}
        </>
    )
}