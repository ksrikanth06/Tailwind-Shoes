import NikeLogo from '../assets/nike-logo.svg?react'
import { RxHamburgerMenu } from 'react-icons/rx'
import { TbShoppingBag } from 'react-icons/tb'
import { useState } from 'react';
const Routes = ['Home', 'About', 'Services', 'Pricing', 'Contact'];

const NavBar = () => {
    const [isMobilemenuShown, setIsMobilemenuShown] = useState(false);
    return (
        <nav className="flex flex-wrap justify-between items-center">
            <a href="#">
                <NikeLogo className="w-10 h-10" />
            </a>
            {/* Burger Menu*/}
            <button className="p-2 rounded-md hover:bg-gray-100 focus:ring-2 focus:ring-primary focus:ring-offset-2 lg:hidden" onClick={
                ()=>{
                    setIsMobilemenuShown(!isMobilemenuShown)
                }
            }>
                <RxHamburgerMenu size={24} />
            </button>

            {/* Menu List */}

            <div className={`${! isMobilemenuShown ? "" : "hidden"} w-full lg:w-auto lg:block`}>

                <ul className='flex flex-col lg:flex-row bg-gray-50 text-lg border border-gray-200 lg:border-none rounded-lg p-4 lg:bg-transparent lg:space-x-8'>
                    {Routes.map((route, index) => {
                        return (
                            <li
                                className={`p-2 px-3 rounded cursor-pointer ${index == 0 ? "bg-blue-500 text-white lg:bg-transparent lg:text-blue-500" : "hover:bg-gray-100"
                                    }`}
                                key={route}>
                                {route}
                            </li>
                        );
                    })}
                </ul>
            </div>
            {/* Cart Icon */}

            <div className='fixed left-4 bottom-4 lg:static'>
                <div className="h-12 w-12 rounded-full bg-white flex-center">
                    <TbShoppingBag />

                </div>
            </div>



        </nav>
    );
};

export default NavBar;
