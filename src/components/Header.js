import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeUser } from '../utils/slice'
import { useNavigate } from 'react-router-dom'

const Header = () => {
    const dispatch = useDispatch()
    const userData = useSelector((store) => store.user)
    const [isOpenProfie, setIsOpenProfile] = useState(false)
    const navigate = useNavigate()
    const handleSignOut = () => {
        dispatch(removeUser())
        navigate("/");
    }
    const firstLetter = userData?.displayName?.charAt(0).toUpperCase() || "?";
    return (
        <div className='absolute px-8 py-2 bg-gradient-to-b from-black z-10 w-screen flex justify-between'>
            <img src='https://help.nflxext.com/helpcenter/OneTrust/oneTrust_production_2026-02-12/consent/87b6a5c0-0104-4e96-a291-092c11350111/019ae4b5-d8fb-7693-90ba-7a61d24a8837/logos/dd6b162f-1a32-456a-9cfe-897231c7763c/4345ea78-053c-46d2-b11e-09adaef973dc/Netflix_Logo_PMS.png'
                className='w-44'
                atl="logo" />

            {userData && <div className='flex my-2'>
                <div onClick={() => setIsOpenProfile(!isOpenProfie)} className="w-10 h-10 rounded-full bg-red-700 text-white flex items-center justify-center font-bold my-3 mx-2">
                    {firstLetter}
                </div>
                {isOpenProfie && <div className="absolute right-7 mt-14 w-40 bg-black shadow-lg rounded-lg border">
                    <ul className="text-sm">
                        <li className="px-4 text-white py-2 hover:bg-gray-100 hover:text-black cursor-pointer ">
                            Profile
                        </li>
                        <li className="px-4 text-white py-2 hover:bg-gray-100 hover:text-black cursor-pointer">
                            Settings
                        </li>
                        <li onClick={handleSignOut} className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-red-500 font-bold">
                            Logout
                        </li>
                    </ul>
                </div>}
            </div>}
        </div>
    )
}

export default Header
