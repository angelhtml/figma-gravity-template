import Image from "next/image";
import Link from "next/link";

export default function Join(){
    return(
        <section className="mt-[301px]">

            <div className="absolute w-[100%]">
                <div className="flex justify-center items-center image_container w-[100%] md:w-[567px] h-[405px] md:relative md:bottom-32"></div>
            </div>
            
            <div className="flex flex-col md:flex-row md:w-[80%] mx-auto">

                <div className="flex-1 z-10">
                    <h1 className="font-medium text-2xl md:text-[53px] w-[100%] md:max-w-[349px] text-center md:text-right">به گرویتی تیم بپیوندید</h1>
                </div>

                <div dir="rtl" className="flex-1 w-[80%] mx-auto z-10">
                    <p className="text-smoke-white text-[19px]">به جامعه نوآوران، حل‌کنندگان مشکلات و مالکان ما بپیوندید که از تکنیک‌های اکتشاف علمی برای تبدیل بازارهای کریپتو به مکانی بهتر برای همه استفاده می‌کنند.</p>
                    <p className="text-smoke-white text-[19px] pt-6">همانطور که در ناممان - تیم گراویتی - تأکید می‌کنیم، ما یک تیم هستیم. تیمی از افراد باهوش و با استعداد، که هر کدام در تخصص خود استاد هستند، در مورد جهان کنجکاوند و مشتاقند تا مشکلات جدید و هیجان‌انگیز بازار ارزهای دیجیتال را حل کنند، چیزهای جالب بسازند و در حین انجام این کار از آن لذت ببرند!</p>
                    <Link href={"#"} className="flex pt-6 cursor-pointer gap-2 items-center">
                        <Image width={20} height={20} src="/a_after.png" alt="after"/>
                        <p className="text-[18px]">درباره همکاری با ما بیشتر بدانید</p>
                    </Link>
                </div>

            </div>
        </section>
    )
}