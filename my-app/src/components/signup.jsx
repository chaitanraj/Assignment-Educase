import React from 'react'
import { useNavigate } from 'react-router-dom'

const Signup = () => {
  const navigate=useNavigate();
  return (
    <div className=' flex justify-center m-5'>
      <div className='bg-[#F7F8F9] h-[700px] w-[375px] border-2 border-[#E9E9E9]'>
        <p className='font-bold text-2xl mt-[40px] ml-[20px] w-[188px] h-[69px] font-poppins'>Create your PopX account</p>
        <div className="relative mt-[31px]">
          <label className='absolute top-[-10px] bg-[#F7F8F9] left-[32px] px-2 text-sm text-[#6C25FF] z-10'>
            Full Name*
          </label>
          <input className='placeholder:text-black w-[335px] h-[40px] text-[#919191] bg-[#F7F8F9] ml-[20px] border-1 border-gray-300 rounded-lg text-sm pl-4' placeholder='Marry Doe'/>
        </div>

        <div className="relative mt-[23px]">
          <label className='absolute top-[-10px] bg-[#F7F8F9] left-[32px] px-2 text-sm text-[#6C25FF] z-10'>
            Phone Number*
          </label>
          <input className='placeholder:text-black w-[335px] h-[40px] text-[#919191] bg-[#F7F8F9] ml-[20px] border-1 border-gray-300 rounded-lg text-sm pl-4' placeholder='Marry Doe' />
        </div>
        <div className="relative mt-[23px]">
          <label className='absolute top-[-10px] bg-[#F7F8F9] left-[32px] px-2 text-sm text-[#6C25FF] z-10'>
            Email Address*
          </label>
          <input className='placeholder:text-black w-[335px] h-[40px] text-[#919191] bg-[#F7F8F9] ml-[20px] border-1 border-gray-300 rounded-lg text-sm pl-4' placeholder='Marry Doe' />
        </div>
        <div className="relative mt-[23px]">
          <label className='absolute top-[-10px] bg-[#F7F8F9] left-[32px] px-2 text-sm text-[#6C25FF] z-10'>
            Password*
          </label>
          <input className='placeholder:text-black w-[335px] h-[40px] text-[#919191] bg-[#F7F8F9] ml-[20px] border-1 border-gray-300 rounded-lg text-sm pl-4' placeholder='Marry Doe' />
        </div>
        <div className="relative mt-[23px]">
          <label className='absolute top-[-10px] bg-[#F7F8F9] left-[32px] px-2 text-sm text-[#6C25FF] z-10'>
            Company Name
          </label>
          <input className='placeholder:text-black w-[335px] h-[40px] text-[#919191] bg-[#F7F8F9] ml-[20px] border-1 border-gray-300 rounded-lg text-sm pl-4' placeholder='Marry Doe' />
        </div>
        <div className="text-black ml-[20px] mt-[14px] font-semibold text-[15px]">Are you an Agency?*</div>
        <div className="ml-[20px] flex gap-3.5">
          <input type="radio" className='w-5 h=5' />
          <label>Yes</label>
          <input type="radio" className='w-5 h=5' />
          <label>No</label>
        </div>
        <div className="ml-[20px] mt-[140px] rounded-lg h-[46px] w-[335px] text-[#FFFFFF] bg-[#6C25FF] text-[16px] font-semibold flex items-center justify-center cursor-pointer" onClick={()=>navigate("/account")}>Create Account</div>
      </div>
    </div>
  )
}

export default Signup
