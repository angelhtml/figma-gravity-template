"use client"

import Image from "next/image";
import DropDown from "./dropdown";
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";
import { useState } from "react";
import {animate, AnimatePresence, motion} from "motion/react";

export default function Navbar(){

    const [open, setOpen] = useState<boolean>(false)

    const variant = {
        open:{translateY:85},
        closed:{translateY: -400}
    }

    return(
        <nav className="fixed w-[100%] z-40">
            <div className="w-[100%] bg-prime fixed flex justify-between z-40">
                <div className="flex md:flex-1 w-[100%]">
                    <Image priority={true} className="mx-auto md:mx-[64px] my-[23px]" width={180} height={42} src="/logo-light.png" alt="logo"/>
                </div>
                
                <div className="hidden md:flex md:flex-1 md:justify-center gap-[24px]">
                    <button>درباره ی ما</button>
                    <div className="mt-[32px]">
                        <DropDown title="خدمات ما" options={["خدمات1", "خدمات 2"]}/>
                    </div>
                    <button>همکاری با ما</button>
                    <button>بلاگ</button>
                </div>
                <div className="hidden md:flex md:flex-1 flex-row-reverse mr-[71px] my-[32px] items-center gap-[11px]">
                    <div className="w-[16px] h-[16px] mb-[4px] bg-gradient-to-b from-n-purple to-n-yellow rounded-4xl animate-zoom-out animate-iteration-count-infinite"></div>
                    <p>تماس بگیرید</p>
                </div>

                {/* mobile navbar button */}
                <button onClick={(): void => setOpen(!open)} className="md:hidden p-6 absolute right-0">
                    {open ? <AiOutlineClose className="text-4xl"/> : <AiOutlineMenu className="text-4xl"/>}
                </button>
            </div>

            {/* navbar drop menu */}
            <AnimatePresence>
                {open && <motion.div
                    className="flex flex-col gap-2 absolute w-[100%] bg-prime"
                    variants={variant}
                    initial={variant.closed}
                    animate={open ? "open" : "closed"}
                    transition={{type:"tween"}}
                    exit={variant.closed}
                    >
                    <button className="py-3">درباره ی ما</button>
                    <button className="py-3">خدمات 1</button>
                    <button className="py-3">خدمات 2</button>
                    <button className="py-3">همکاری با ما</button>
                    <button className="py-3">بلاگ</button>
                    <button className="py-3">تماس بگیرید</button>
                </motion.div>}
            </AnimatePresence>
        </nav>
    )
}