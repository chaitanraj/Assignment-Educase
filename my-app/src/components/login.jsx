import React from 'react'
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const navigate=useNavigate();
    return (
        <div className=' flex justify-center m-5'>
            <div className='bg-[#F7F8F9] h-[700px] w-[375px] border-2 border-[#E9E9E9]'>
                <p className='font-bold text-2xl mt-[40px] ml-[20px] w-[188px] h-[39px] font-poppins'>Signin to your PopX account</p>
                <p className='ml-[20px] mt-[30px] font-medium text-gray-400 w-[232px] h-[48px]'>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                <div className="relative mt-[33px]">
                <label className='absolute top-[-10px] bg-[#F7F8F9] left-[32px] px-2 text-sm text-[#6C25FF] z-10'>
                    Email Address
                </label>
                <input className='w-[335px] h-[40px] text-[#919191] bg-[#F7F8F9] ml-[20px] border-1 border-gray-300 rounded-lg text-sm pl-4' placeholder='Enter email address' />
                </div>
                <div className="relative mt-[23px]">
                <label className='absolute top-[-10px] bg-[#F7F8F9] left-[32px] px-2 text-sm text-[#6C25FF] z-10'>
                    Password
                </label>
                <input className='w-[335px] h-[40px] text-[#919191] bg-[#F7F8F9] ml-[20px] border-1 border-gray-300 rounded-lg text-sm pl-4' placeholder='Enter Password' />
                <div className="ml-[20px] mt-[14px] rounded-lg h-[46px] w-[335px] text-[#FFFFFF] bg-[#CBCBCB] text-[16px] font-semibold flex items-center justify-center cursor-pointer" onClick={()=>navigate("/account")}>Login</div>
                </div>
            </div>
        </div>
    )
}

export default Login;
