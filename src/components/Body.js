import React, { useEffect } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { LoginForm } from './LoginForm'
import { Browse } from './Browse'
import { useDispatch } from 'react-redux'
import { onAuthStateChanged } from 'firebase/auth'
import { addUser, removeUser } from '../utils/slice'
import { auth } from '../utils/firebase'


export const Body = () => {
    const dispatch = useDispatch()
    const route = createBrowserRouter([
        {
            path: "/",
            element: <LoginForm />
        },
        {
            path: "/browse",
            element: <Browse />
        }
    ])
    useEffect(() => {
        onAuthStateChanged(auth, (user) => {
            if (user) {
                const { uid, displayName, email, photoURL } = user;
                dispatch(addUser({ uid: uid, displayName: displayName, email: email, photoURL: photoURL }))
            } else {
                dispatch(removeUser())
            }
        });
    }, [])

    return (
        <>
            {/* <Header /> */}
            <RouterProvider router={route} />
        </>
    )
}
