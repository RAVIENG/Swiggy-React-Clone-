import { FaLocationDot } from "react-icons/fa6";
import { IoSearchOutline } from "react-icons/io5";
function Header() {
  return (
    <header className="bg-[#ff5200] font-serif">
      <div className="flex container justify-between mx-auto py-8 px-32">
        <img
          alt="Swiggy Logo"
          className="w-40 h-12"
          src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/static-assets/images/swiggy_logo_white.png"
        />
        <div className="font-serif text-white text-base flex gap-12 items-center">
          <a href=" https://www.swiggy.com/corporate/" target="_blank">
            Swiggy Corporate
          </a>
          <a href="https://partner.swiggy.com/login#/swiggy" target="_blank">
            Partner with us
          </a>
          <a className="border border-white py-3 px-4 rounded-2xl" href="">
            Get the App
          </a>
          <a
            className="border border-black bg-black py-3 px-4 rounded-2xl"
            href=""
          >
            Sign in
          </a>
        </div>
      </div>
      <div className="pt-16 pb-8 relative">
        <img
          className="h-110 w-60 absolute top-0 left-0"
          src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Veggies_new.png"
        />
        <img
          className="h-110 w-60 absolute top-0 right-0"
          src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Sushi_replace.png"
        />
        <div className=" max-w-[60%] text-5xl text-white font-bold container mx-auto text-center">
          Order food & groceries. Discover best restaurants. Swiggy it!
        </div>
        <div></div>
      </div>

      <div className="max-w-[1100px] mx-auto flex flex-col md:flex-row gap-4 mt-8 py-3 px-4">
        {/* Location Input */}
        <div className="flex items-center bg-white w-full md:w-[40%] h-16 px-5 rounded-xl shadow-md border border-gray-200 focus-within:border-orange-500">
          <FaLocationDot className="text-orange-500 text-xl mr-3" />

          <input
            className="w-full outline-none text-base text-gray-700 placeholder:text-gray-400"
            type="text"
            placeholder="Enter your delivery location"
          />
        </div>

        {/* Search Input */}
        <div className="flex items-center bg-white w-full md:w-[60%] h-16 px-5 rounded-xl shadow-md border border-gray-200 focus-within:border-orange-500">
          <input
            className="w-full outline-none text-base text-gray-700 placeholder:text-gray-400"
            type="text"
            placeholder="Search for restaurants, items or more"
          />

          <IoSearchOutline className="text-gray-500 text-2xl ml-3" />
        </div>
      </div>

      <div className="max-w-[80%] container mx-auto flex">
        <a href="https://www.swiggy.com/restaurants">
          <img
            src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/ec86a309-9b06-48e2-9adc-35753f06bc0a_Food3BU.png"
            alt="food image"
          />
        </a>
        <a href="https://www.swiggy.com/instamart?entryId=1234&entryName=mainTileEntry4&v=1">
          <img
            src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/b5c57bbf-df54-4dad-95d1-62e3a7a8424d_IM3BU.png"
            alt="food image"
          />
        </a>
        <a href="https://www.swiggy.com/dineout">
          <img
            src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/b6d9b7ab-91c7-4f72-9bf2-fcd4ceec3537_DO3BU.png"
            alt="food image"
          />
        </a>
      </div>
    </header>
  );
}

export default Header;
