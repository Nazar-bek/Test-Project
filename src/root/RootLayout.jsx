import { AccordionHeader } from "@radix-ui/react-accordion";
import React from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import img from "../assets/dashboard__logo.png";
import {
  Building2,
  Contact,
  Gem,
  Heart,
  LayoutDashboard,
  ShoppingBasket,
  ShoppingCart,
} from "lucide-react";
const RootLayout = () => {
  return (
    <div className="flex">
      <aside className="w-[15%] border-r-[#ccc] border-r-1  shadow-md bg-white fixed h-screen">
        <div className="logo text-2xl m-3 flex items-center gap-6 mt-[30px]">
          <img src={img} width={"50px"} alt="Logo" />
          <p className="text-lg font-[500]">SalesBoard</p>
        </div>
        <div className="flex flex-col ml-3 font-medium  mt-[30px] text-[15px] leading-[100%] gap-2 ">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "flex gap-3 items-center w-[90%] rounded-xl text-white bg-[#4880FF] py-4 px-3"
                : "flex gap-3 items-center w-[90%] rounded-xl py-4 px-3"
            }
          >
            <span>
              <LayoutDashboard size={"20px"} />
            </span>
            <p className="text-[14px]">Dashboard</p>
          </NavLink>
          <NavLink
            to="/cards"
            className={({ isActive }) =>
              isActive
                ? "flex gap-3 items-center w-[90%] rounded-xl text-white bg-[#4880FF] py-4 px-3"
                : "flex gap-3 items-center w-[90%] rounded-xl py-4 px-3"
            }
          >
            <span>
              <ShoppingCart size={"20px"} />
            </span>
            <p className="text-[14px]">Products </p>
          </NavLink>
          <NavLink
            to="/favorites"
            className={({ isActive }) =>
              isActive
                ? "flex gap-3 items-center w-[90%] rounded-xl text-white bg-[#4880FF] py-4 px-3"
                : "flex gap-3 items-center w-[90%] rounded-xl py-4 px-3"
            }
          >
            <span>
              <Heart size={"20px"} />
            </span>
            <p className="text-[14px]">Favorites</p>
          </NavLink>
          <NavLink
            to="/basket"
            className={({ isActive }) =>
              isActive
                ? "flex gap-3 items-center w-[90%] rounded-xl text-white bg-[#4880FF] py-4 px-3"
                : "flex gap-3 items-center w-[90%] rounded-xl py-4 px-3"
            }
          >
            <span>
              <ShoppingBasket size={"20px"} />
            </span>
            <p className="text-[14px]">Basket</p>
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive
                ? "flex gap-3 items-center w-[90%] rounded-xl text-white bg-[#4880FF] py-4 px-3"
                : "flex gap-3 items-center w-[90%] rounded-xl py-4 px-3"
            }
          >
            <span>
              <Building2 size={"20px"} />
            </span>
            <p className="text-[14px]">About Company</p>
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              isActive
                ? "flex gap-3 items-center w-[90%] rounded-xl text-white bg-[#4880FF] py-4 px-3"
                : "flex gap-3 items-center w-[90%] rounded-xl py-4 px-3"
            }
          >
            <span>
              <Contact size={"20px"} />
            </span>
            <p className="text-[14px]">Contact</p>
          </NavLink>
          <hr />
          <p className="ml-4 font-extralight">Pages</p>
          <NavLink
            to="/pricing"
            className={({ isActive }) =>
              isActive
                ? "flex gap-3 items-center w-[90%] rounded-xl text-white bg-[#4880FF] py-4 px-3"
                : "flex gap-3 items-center w-[90%] rounded-xl py-4 px-3"
            }
          >
            <span>
              <Gem size={"20px"} />
            </span>
            <p className="text-[14px]">Pricing</p>
          </NavLink>
        </div>
      </aside>
      <div className="w-[85%] mx-auto  h-fl  rounded-lg  absolute right-0">
        <div className=" flex border justify-between py-2 px-4 top-0 w-[100%]">
          <div>
            <h1 className="text-2xl font-poppins font-bold">Dashboard</h1>
            <p className="text-extralight text-[#7f7f7f]">Manage your e-commerce business</p>
          </div>
          <div className="flex items-center gap-6 px-2 border rounded-xl w-[350px]">
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M17 17L13.2223 13.2156M15.3158 8.15789C15.3158 10.0563 14.5617 11.8769 13.2193 13.2193C11.8769 14.5617 10.0563 15.3158 8.15789 15.3158C6.2595 15.3158 4.43886 14.5617 3.0965 13.2193C1.75413 11.8769 1 10.0563 1 8.15789C1 6.2595 1.75413 4.43886 3.0965 3.0965C4.43886 1.75413 6.2595 1 8.15789 1C10.0563 1 11.8769 1.75413 13.2193 3.0965C14.5617 4.43886 15.3158 6.2595 15.3158 8.15789V8.15789Z"
                stroke="black"
                stroke-width="1.5"
                stroke-linecap="round"
              />
            </svg>
            <input className="w-full outline-none border-none" type="text" placeholder="Search products,and other satff" />
          </div>
          <div>
            <p className="text-lg font-bold font-poppins">12.4k$</p>
            <p className="font-inter text-[#7f7f7f]">Today</p>
          </div>
          <div className="flex flex-col items-center">
            <p className="text-lg font-bold font-poppins">89</p>
            <p className="font-inter text-[#7f7f7f]">Orders</p>
          </div>
        </div>
        <div className="container mx-auto px-10 py-2">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default RootLayout;
