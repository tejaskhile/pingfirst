import React from 'react'

const Login = () => {
    return (
        <div className='flex justify-center items-center h-full px-10'>
            <h1 className='text-7xl font-bold'>Meet the <span className='text-[#D4FF3A]'>next</span> founder.</h1>
            <div className="w-200 mt-15 flex flex-col justify-center gap-3 rounded-xl border border-[#2A2B26] bg-[#151613] border-line bg-surface p-6 ">
                <h1 className='font-bold text-3xl'>Create your account</h1>
                <p className='uppercase font-mono text-sm text-[#9fa09d]'>Email</p>
                <input className='p-2 px-3 border bg-[#0E0F0C] rounded-xl border-[#2A2B26]' type="text" />

                <p className='uppercase font-mono text-sm text-[#9fa09d]'>Password</p>
                <input className='p-2 px-3 border bg-[#0E0F0C] rounded-xl border-[#2A2B26]' type="password" />
                <button className='mt-2 w-full border rounded-4xl py-3 bg-[#D4FF3A] text-black font-semibold'>Create account</button>
                <button className='w-full border border-[#2F3029] rounded-4xl py-3 font-semibold'>Continue with Google</button>
            </div>
        </div>
    )
}

export default Login