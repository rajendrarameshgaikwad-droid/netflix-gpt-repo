
import React, { useState } from 'react'
import Header from './Header'
export const LoginForm = () => {

    const [isToggle, setIsToggle] = useState(false)
    const handleToggleForm = () => {
        setIsToggle(!isToggle)
    }
    return (
        <div>
            <Header />
            <div className='absolute'>
                <img src='https://assets.nflxext.com/ffe/siteui/vlv3/b9448d14-5983-4ffc-a4d6-e22223108466/web/IN-en-20260302-TRIFECTA-perspective_1ef91182-c674-4632-9bec-d185993ab154_small.jpg'
                    alt='body_img'
                />
            </div>
            <from className="w-3/12 absolute p-12 bg-black block my-36 mx-auto right-0 left-0 text-white bg-opacity-80 rounded-lg">
                <h1 className='font-bold text-2xl py-4'>{isToggle ? "Sign Up" : "Sign In"}</h1>
                {isToggle && <input type='text' placeholder='Enter Full Name' className='p-2 my-2 w-full bg-gray-800' />}
                <input type='text' placeholder='Enter Email Address' className='p-2 my-2 w-full bg-gray-800' />
                <input type='password' placeholder='Password' className='p-2 my-2 w-full bg-gray-800' />
                <button className='p-2 my-6 bg-red-700 w-full rounded-lg'>{isToggle ? "Sign Up" : "Sign In"}</button>
                <p className='p-2 font-bold cursor-pointer' onClick={handleToggleForm}>New to Netflix? Sign Up</p>
            </from>
        </div>
    )
}
