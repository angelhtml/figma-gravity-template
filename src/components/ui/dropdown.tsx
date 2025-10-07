"use client"

import { IoIosArrowDown } from "react-icons/io";
import {AnimatePresence, motion} from "motion/react"
import { useState } from "react";

type DropType = {
    title: string;
    options: string[]
}

export default function DropDown({title, options} : DropType){

    const [open, setOpen] = useState<boolean>(false)

    // animation variant
    const variant = {
        open: {translateY:0,opacity:1},
        closed: {translateY:10,opacity:0}
    }

    return(
        <div>
            <button onClick={()=> setOpen(!open)} className="flex items-center gap-[9px]">
                <p>{title}</p>
                <IoIosArrowDown />
            </button>
            <AnimatePresence>
                {open && <motion.div
                    initial={variant.closed}
                    variants={variant}
                    exit={variant.closed}
                    animate={open ? "open" : "closed"}
                    className="flex flex-col absolute glass_purple mt-2"
                    >
                    {options.map((i: string, index: number) =>
                        <button className="px-8 py-3" key={index}>
                            <p>{i}</p>
                        </button>
                    )}
                </motion.div>}
            </AnimatePresence>
        </div>
    )
}