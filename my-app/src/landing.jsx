import React from 'react'

const Landing = () => {
  return (
    <div className=' flex justify-center m-5'>
    <div className='bg-[#F7F8F9] h-[700px] w-[375px] border-2 border-[#E9E9E9]'>
        <p className='font-bold text-2xl mt-[449px] ml-[20px] font-poppins'>Welcome to PopX</p>
        <p className='ml-[20px] mt-[10px] font-medium text-gray-400 w-[232px] h-[48px]'>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
        <button className='w-[335px] h-[46px] bg-[#6C25FF] mt-[29px] ml-[20px] text-white rounded-lg font-medium'>Create Account</button>
        <button className='w-[335px] h-[46px] bg-[#CEBAFB] mt-[10px] ml-[20px]  rounded-lg font-bold'>Already Registered? Login</button>
    </div>
    </div>
  )
}

export default Landing;
