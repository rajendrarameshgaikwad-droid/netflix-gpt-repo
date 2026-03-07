import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { LoginForm } from './LoginForm'
import { Browse } from './Browse'
import Header  from './Header'

export const Body = () => {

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

    return (
        <>
                  {/* <Header /> */}
            <RouterProvider router={route} />
        </>
    )
}
