import n1 from '../assets/n1-min.png'
import Select from './Select.tsx'

const ShoeDetails = () => {


    return (
        <div className="flex flex-col space-y-10  lg:flex-row-reverse" >
            {/* Image */}
            <div className="flex-1 lg:-mt-32 lg:ml-28">
                <div className="flex-center  bg-gradient-to-br from-[#F637CF] via-[#E3D876] to-[#4DD4C6] rounded-3xl p-1 h-full w-full">
                    <img src={n1} alt="Nike Air Max 279" />
                </div>

            </div>
            {/* Description */}
            <div className="flex-1 space-y-12">
                <div className="text-5xl font-bold text-black md:text-9xl">
                    <p>Nike Air Max 279 </p>
                </div>
                <div className="font-medium md:text-xl">
                    <p>The Nike Air Max 279 reimagines the iconic Air Max 90 with a modern twist. Featuring a breathable mesh upper, a visible Air Max unit in the heel, and a classic gum rubber outsole, this sneaker is perfect for everyday wear.</p>
                </div>

                <div className='flex space-x-10'>
                    <div className="text-3xl font-extrabold  md:text-6xl">
                        $199.99
                    </div>

                    <Select title="SIZE" options={["7", "8", "9", "10", "11", "12"]} />
                    <Select title="QTY" options={["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"]} />
                </div>



                {/* Add to Cart and View Details */}
                <div className="space-x-10">
                    <button className="h-12 w-44 bg-black text-white hover:bg-gray-800 active:bg-gray-700">
                        Add to Cart
                    </button>
                    <a className="text-lg font-bold underline underline-offset-4">
                        View Details
                    </a>
                </div>
            </div>
        </div>
    )
}

export default ShoeDetails;