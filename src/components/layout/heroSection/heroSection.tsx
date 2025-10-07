"use client"

import GuideButton from "../../ui/button/guideButton";

export default function HeroSection(){
    return(
        <section className="pt-22">
            <div className="flex flex-col items-center">
                <h1 className="font-medium text-4xl md:text-[76px] text-center pt-[28px]">متعادل کردن</h1>
                <h2 className="font-medium text-4xl md:text-[74px] pt-6">بازار رمز ارز</h2>
                <p style={{direction:"rtl"}} className="pt-[31px] text-[18px] text-smoke-white w-[80%] md:w-[36.59%]">نرم‌افزار معاملات کمی اختصاصی و کاملاً خودکار ما، نقدینگی ۲۴ ساعته را برای بیش از ۱۷۰ دارایی رمزنگاری‌شده در بیش از ۲۵ صرافی متمرکز و مشتقه رمزنگاری‌شده فراهم می‌کند.</p>
                <div className="mt-[41px] mb-[259px]">
                    <GuideButton title={"شروع کنید"} callback={()=> console.log("شروع کنید")}/>
                </div>
            </div>
        </section>
    )
}