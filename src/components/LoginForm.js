import React, { useState, useRef } from 'react'
import Header from './Header'
import { validateFormInputs } from '../utils/validate'
import { auth } from "../utils/firebase"
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from "firebase/auth";
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addUser } from '../utils/slice';


export const LoginForm = () => {
    const [isToggle, setIsToggle] = useState(false)
    const [isErrorMessage, setIsErrorMessage] = useState(null)
    const navigate = useNavigate()
    const dispatch = useDispatch()

    const name = useRef(null);
    const email = useRef(null);
    const password = useRef(null)

    const handleformData = () => {
        const inputName = isToggle ? name.current?.value : null;
        const inputEmail = email.current?.value;
        const inputPass = password.current?.value;

        const message = validateFormInputs(inputName, inputEmail, inputPass, isToggle);
        setIsErrorMessage(message);
        if (message) return;

        if (isToggle === true) {
            //sign up logic
            createUserWithEmailAndPassword(auth, inputEmail, inputPass)
                .then((userCredential) => {
                    // Signed up 
                    const user = userCredential.user;
                    // updating user profile
                    updateProfile(user, {
                        displayName: inputName, photoURL: "https://example.com/jane-q-user/profile.jpg"
                    }).then(() => {
                        const { uid, displayName, email, photoURL } = user;
                        dispatch(addUser({ uid: uid, displayName: displayName, email: email, photoURL: photoURL }))
                        navigate("/browse")
                    }).catch((error) => {
                        navigate("/error")
                    });
                })
                .catch((error) => {
                    const errorMessage = error.message;
                    setIsErrorMessage(errorMessage)
                    navigate("/error")
                });
        }
        else {
            //sign in logic

            signInWithEmailAndPassword(auth, inputEmail, inputPass)
                .then((userCredential) => {
                    // Signed in 
                    const user = userCredential.user;
                    navigate("/browse")

                })
                .catch((error) => {
                    const errorMessage = error.message;
                    setIsErrorMessage(errorMessage)
                    navigate("/error")
                });
        }


    };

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
            <form onSubmit={(e) => e.preventDefault()} className="w-3/12 absolute p-12 bg-black block my-36 mx-auto right-0 left-0 text-white bg-opacity-80 rounded-lg">
                <h1
                    className='font-bold text-2xl py-4'
                >{isToggle ? "Sign Up" : "Sign In"}
                </h1>
                {isToggle &&
                    <input
                        ref={name}
                        type='text'
                        placeholder='Enter Full Name'
                        className='p-2 my-2 w-full bg-gray-800' />
                }
                <input
                    ref={email}
                    type='text'
                    placeholder='Enter Email Address'
                    className='p-2 my-2 w-full bg-gray-800' />

                <input
                    ref={password}
                    type='password'
                    placeholder='Password'
                    className='p-2 my-2 w-full bg-gray-800' />

                {isErrorMessage && <p className='py-4 text-red-700 font-bold text-lg'>{isErrorMessage}</p>}

                <button
                    className='p-2 my-6 bg-red-700 w-full rounded-lg'
                    onClick={handleformData}>{isToggle ? "Sign Up" : "Sign In"}</button>

                <p
                    className='p-2 font-bold cursor-pointer'
                    onClick={handleToggleForm}>New to Netflix? Sign Up</p>
            </form>
        </div>
    )
}
