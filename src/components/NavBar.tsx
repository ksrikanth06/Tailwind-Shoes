import NikeLogo from '../assets/nike-logo.svg?react'

import { RxHamburgerMenu } from 'react-icons/rx'
import { TbShoppingBag } from 'react-icons/tb'
import { useState } from 'react'

const ROUTES = [
    {
        name: 'Home',
        href: '/'
    },
    {
        name: 'About',
        href: '/about'
    },
    {
        name: 'Services',
        href: '/login'
    },
    {
        name: 'Pricing',
        href: '/register'
    },
    {
        name: 'Contact',
        href: '/contact'
    },
]

export const NavBar = () => {

    const [isMenuShown, setIsMenuShown] = useState(false);
    return (
        <nav className='flex flex-wrap justify-between items-center z-10 relative'>
            <a href="">
                <NikeLogo className='w-10 h-10' />
            </a>

            {/* Burger Button */}
            <button className='focus:ring-2 focus:ring-gray-300 rounded-full hover:bg-amber-300 lg:hidden'
                onClick={() => setIsMenuShown(!isMenuShown)}>
                <RxHamburgerMenu className='w-6 h-6' />
            </button>
            <div className={` ${isMenuShown ? "" : "hidden"}  w-full lg:w-auto lg:block`}>
                <ul className='flex flex-col lg:flex-row bg-green-400 rounded-2xl p-4 lg:bg-transparent lg: space-x-8'>
                    {ROUTES.map((route, index) => (
                        <li key={route.name} className={`px-3 py-2 cursor-pointer rounded ${index === 0 ? 'bg-blue-500 text-white lg:bg-transparent lg:text-blue-500' : 'hover:bg-amber-200 hover:text-amber-50 text-black lg:hover:bg-transparent lg:hover:text-blue-500'}
                        ${(index === 3 || index === 4) && 'lg:text-white'}`}>
                            {route.name}
                        </li>
                    ))}
                </ul>

            </div>

            <div className='flex-center w-12 h-12 rounded-full bg-amber-600 shadow-amber-50 m-4 fixed right-5 bottom-5 lg:static cursor-pointer'>
                <TbShoppingBag className='w-6 h-6 text-white' />
            </div>
        </nav>
    )
}

export default NavBar;