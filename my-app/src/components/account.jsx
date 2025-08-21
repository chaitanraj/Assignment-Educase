import React from 'react'

const Account = () => {
  return (
    <div className=' flex justify-center m-5'>
      <div className='bg-[#F7F8F9] h-[700px] w-[375px] border-2 border-[#E9E9E9]'>
        <div className='w-[372px] h-[68px] border border-[#E9E9E9] bg-[#FFFFFF] shadow-[0px_3px_6px_#00000007] text-[18px] text-[#1D2226] flex items-center pl-[15px] font-semibold'>Account settings</div>
        <div className='flex items-center'>
          <img src="/profile.png" className='w-[76px] h-[76px] ml-[20px] mt-[30px]'/>
          <div className="flex flex-col">
            <p className='text-[15px] text-gray-900 font-semibold ml-[20px]'>Mary Doe</p>
            <p className='text-[13px] text-gray-600 font-semibold ml-[20px]'>Mary@Gmail.com</p>
          </div>
        </div>
        <div className="text-black mt-[30px] ml-[20px] text-[14px] w-[337px] h-[63px] font-semibold border-b-black">Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam</div>
        <div className="w-full h-[1px] mt-[20px] border-t-3 border-dotted border-[#CBCBCB]"></div>
        <div className="w-full h-[1px] mt-[370px] border-t-3 border-dotted border-[#CBCBCB]"></div>
      </div>
    </div>
  )
}

export default Account;
