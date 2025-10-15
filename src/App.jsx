import React from "react";
import bgImg from "../Assest/bg.png";
import { ArrowLeft, ArrowRight } from "lucide";
import { ArrowLeftCircle, ArrowRightCircle } from "lucide-react";

const App = () => {
  return (
    <>
      <div
        className="h-[850px] w-[98%] rounded-[30px] m-auto mt-6 bg-[#64644e] bg-cover bg-center  bg-no-repeat bg-fixed"
        style={{
          backgroundImage: `url(${bgImg})`,
          clipPath:
            "polygon(62% 0, 67% 7%, 100% 7%, 100% 80%, 76% 80%, 79% 100%, 41% 100%, 0 100%, 0% 35%, 0 0)",
        }}
      >
        <header className=" curved-nav pb-4">
          <div className=" mx-auto px-4 sm:px-6 lg:px-8 pt-4">
            <nav className="flex justify-around ">
              <div className="flex items-center space-x-2">
                <span className="text-xl font-bold text-text-light dark:text-text-dark">
                  UIXSHUVO
                </span>
              </div>
              <div className="hidden md:flex items-center space-x-8 text-text-light-secondary dark:text-text-dark-secondary">
                <a
                  className="hover:text-primary dark:hover:text-primary"
                  href="#"
                >
                  Buy
                </a>
                <a
                  className="hover:text-primary dark:hover:text-primary"
                  href="#"
                >
                  Rent
                </a>
                <a
                  className="hover:text-primary dark:hover:text-primary"
                  href="#"
                >
                  Sell
                </a>
                <a
                  className="hover:text-primary dark:hover:text-primary"
                  href="#"
                >
                  Find Agent
                </a>
              </div>
              <div className="flex items-center justify-center  w-[500px]  space-x-4">
                <a
                  className="hidden md:block text-text-light dark:text-text-dark hover:text-primary dark:hover:text-primary"
                  href="#"
                >
                  Add Property
                </a>
                <a
                  className="hidden md:block text-text-light dark:text-text-dark hover:text-primary dark:hover:text-primary"
                  href="#"
                >
                  About Us
                </a>
                <button className="bg-white    text-primary  px-6 py-2  font-semibold hover:bg-primary hover:text-white dark:hover:bg-primary dark:hover:text-white transition">
                  Join
                </button>
              </div>
            </nav>
          </div>
        </header>
        <main className="w-[98%] mx-auto px-4 sm:px-6  lg:px-8">
          <div className="relative pt-16">
            <div className=" gap-8 items-center">
              <div className="space-y-6">
                <h1 className="text-[150px]   leading-tight">
                  Connecting you{" "}
                  <span className="text-gray-300 dark:text-gray-600">
                    to the
                  </span>
                  <br />
                  <span className="text-gray-300 dark:text-gray-600">
                    home
                  </span>{" "}
                  you love
                </h1>
                <div className="flex space-x-1">
                  <button className="bg-gray-200    px-6 py-2 rounded-full text-text-light dark:text-text-dark">
                    Buy
                  </button>
                  <button className="bg-gray-100   px-6 py-2 rounded-full text-text-light-secondary dark:text-text-dark-secondary">
                    Rent
                  </button>
                  <button className="bg-gray-100   px-6 py-2 rounded-full text-text-light-secondary dark:text-text-dark-secondary">
                    Sell
                  </button>
                </div>
                <div className="relative">
                  <input
                    className=" pl-4 pr-12 py-4 bg-white w-160    border-none rounded-full  focus:ring-primary"
                    placeholder="Address, School, City or Market"
                    type="text"
                  />
                </div>
                <div className="flex w-70 items-start space-x-4 pt-4">
                  <p className="text-text-light-secondary text-1xl   dark:text-text-dark-secondary italic">
                    “Turning your dreams into reality, one home at a time. Let
                    us guide you to your perfect place.”
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>
        {/* <div className="relative z-50">
          <div
            className="absolute right-3 z-50   -bottom-[70px] bg-pink-900 backdrop-blur-sm p-6  rounded-lg rounded-tr-30  max-w-sm"
            style={{
              // backgroundImage: `url(${bgImg})`,
              transform: "translate(15px, 15px)", // moves slightly out
            }}
          >
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-semibold text-text-light dark:text-text-dark">
                  Bismillah House
                </h3>
                <p className="text-sm text-text-light-secondary dark:text-text-dark-secondary">
                  Contemporary home featuring exceptional interior design
                </p>
                <p className="text-lg font-bold text-text-light dark:text-text-dark mt-2">
                  USD 560,000
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <button className="bg-gray-200    p-2 rounded-full text-text-light-secondary dark:text-text-dark-secondary hover:bg-gray-300 dark:hover:bg-gray-600">
                  <span className="material-icons">arrow_back</span>
                </button>
                <button className="bg-primary text-white p-2 rounded-full hover:bg-amber-500">
                  <span className="material-icons">arrow_forward</span>
                </button>
              </div>
            </div>
          </div>
        </div> */}
      </div>
      {/* move this OUTSIDE the clipped area */}
      <div className="relative z-50">
        <div
          className="absolute right-8.5 z-50 -bottom-[105px] h-44 w-[380px]  backdrop-blur-sm p-6 "
          style={{
            transform: "translate(15px, -100px)",
          }}
        >
          <div className="flex flex-col  w-80">
            <div>
              <h3 className="font-bold">Bismillah House</h3>
              <p className="text-sm ">
                Contemporary home featuring exceptional interior design
              </p>
            </div>
            <div className="flex w-80 space-x-2 mt-2">
              <p className="text-lg font-bold bg-amber-200 p-2 rounded-full">
                USD 560,000
              </p>
              <button className="bg-gray-200 p-2 w-23 rounded-full text-gray-800 hover:bg-gray-300">
                <ArrowLeftCircle />
              </button>
              <button className="bg-amber-500 w-12 items-center text-white p-2 rounded-full hover:bg-amber-600">
                <ArrowRightCircle />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default App;
