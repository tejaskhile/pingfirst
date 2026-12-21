import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import icon from '../icon.svg'

const navbar = () => {
    return (
        <nav className='flex justify-between items-center h-18'>
            <Link href="/" className='flex items-center text-2xl font-bold text-[#D4FF3A]'>
                pingfirst
                <Image alt='icon' src={icon} width={40}></Image>
            </Link>
            <div className='flex gap-10 font-regular text-[18px]'>
                <Link href="/startups">Discover</Link>
                <Link href="#">Outreach</Link>
                <Link href="/pipeline">Pipeline</Link>
                <Link href="#">Pricing</Link>
            </div>
            <div className='flex gap-4 rounded-2xl'>
                <button className='border border-[#44453E] rounded-3xl px-5 py-3 font-semibold'><Link href="/signin">Sign in</Link></button>
                <button className='border bg-[#D4FF3A] text-black rounded-3xl px-5 py-3 font-semibold'><Link href="/signup">Start free</Link></button>
            </div>
        </nav>
    )
}

export default navbar