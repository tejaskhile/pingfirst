import Link from 'next/link'
import React from 'react'


const Header = () => {
    return (
        <>
            <div className='bg-[#D4FF3A] h-8 text-black flex justify-center items-center w-full font-semibold'>
                The next great founder is one message away.<Link href="/signup" className='underline'> Start free→</Link>
            </div>
        </>
    )
}

export default Header