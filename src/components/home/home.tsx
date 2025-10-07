"use client"

import { useEffect } from "react";
import AboutTeam from "../layout/AboutTeam/aboutTeam";
import HeroSection from "../layout/heroSection/heroSection";
import Navbar from "../ui/navbar";
import Description from "../layout/description/description";
import Slider from "../layout/slider/slider";
import { useCheck } from "../hooks/check/check";
import Join from "../layout/join/join";

export default function HomePage(){
    const data = useCheck()

    return(
        <>
            <Navbar />
            <HeroSection />
            <AboutTeam />
            <Description />
            <Slider />
            <Join />
            <div className="flex flex-wrap w-[100%] mt-40">
                {data?.loading == false && data?.data.map((i: {_id: number, title: string}) => <div className="w-[16rem]" key={i._id}>{i.title}</div>)}
            </div>
            home page
        </>
    )
}