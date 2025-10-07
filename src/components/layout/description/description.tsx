import Image from "next/image";
import Link from "next/link";
import { MdChevronRight } from "react-icons/md";

export default function Description(){
    return(
        <section>
            <div className="flex flex-col items-center mt-[128px]">
                <h1 className="font-medium text-[56px]">بازاریابی رمزارز</h1>
                <p style={{direction:"rtl"}} className="w-[80%] md:w-[43%] text-[20px] text-smoke-white pt-[24px]">ما یک ارائه دهنده نقدینگی جهانی ارزهای دیجیتال و بازارساز الگوریتمی هستیم. ما دارایی‌های دیجیتال فهرست شده در صرافی‌های متمرکز در بیش از 15 کشور در سراسر جهان را معامله می‌کنیم.</p>

                {/* section 1 */}
                <div className="mt-[122px] flex flex-col-reverse items-center w-[80%] md:flex-row">
                   <div dir="rtl" className="flex flex-col md:flex-1">
                        {/* blub */}
                        <div className="relative top-[-10rem] left-[-10rem] md:scale-260">
                            <img className="rotate-[-60deg] absolute left-0" src="/background-blob-service-1.png" alt="blob"/>
                        </div>

                        <h2 className="text-[36px]">بازارسازی برای پروژه‌های کریپتو</h2>
                        <b className="font-bold text-[20px] pt-[27px]">با افزایش نقدینگی، روند توکن خود را تسریع کنید</b>
                        <p className="pt-[20px] text-smoke-white">ما در ایجاد روابط بلندمدت و پایدار سرمایه‌گذاری می‌کنیم و با خدمات، تخصص صنعتی و شبکه خود، از پروژه‌هایمان در مسیر رشدشان حمایت می‌کنیم.</p>
                        <Link className="flex z-10 mt-[32px] underline" href={"#"}><MdChevronRight className="text-2xl"/> بیشتر ببینید</Link>
                    </div>
                    <div className="flex md:flex-1">
                        <Image width={422} height={366} src="/crypto.png" alt="crypto"/>
                    </div>
                </div>

                {/* section 2 */}
                <div className="mt-[160px] flex flex-col w-[80%] items-center md:flex-row">
                    <div className="flex md:flex-1">
                        <Image className="z-10" width={432} height={387} src="/div1.png" alt="crypto"/>
                        {/* blub */}
                        <div className="">
                            <img className="absolute left-0" src="/purple_circle.png" alt="blob"/>
                        </div>
                    </div>
                    <div dir="rtl" className="flex flex-col md:flex-1">
                        <h2 className="text-[36px]">بازارسازی برای صرافی‌های کریپتو</h2>
                        <b className="font-bold text-[20px] pt-[27px]">با ثبت سفارشات و نقدینگی بالا، معامله‌گران و پروژه‌های بیشتری را جذب کنید</b>
                        <p className="pt-[20px] text-smoke-white">خدمات بازارسازی ما در سطح جهانی ثابت کرده است که به صرافی‌های محلی و نوظهور کمک می‌کند تا معامله‌گران را جذب کنند و به موقعیت‌های پیشرو در بازار با تسلط تا 90٪ بر بازار دست یابند.</p>
                        <Link className="flex z-10 mt-[32px] underline" href={"#"}><MdChevronRight className="text-2xl"/> بیشتر ببینید</Link>
                    </div>
                    
                </div>

                {/* section 3 */}
                <div className="mt-[126px] flex flex-col w-[80%] items-center md:flex-row">
                    <div className="flex md:flex-1">
                        {/* blub */}
                        <div className="absolute">
                            <img className="relative bottom-[25rem] left-[-28rem]" src="/purple_circle.png" alt="blob"/>
                        </div>

                        <div className="md:relative md:top-[-10rem]">
                            <Image width={73} height={83} src="/near.png" alt="crypto"/>
                            <Image className="relative left-22" width={72} height={82} src="/mena.png" alt="crypto"/>
                            <Image className="relative top-[-2rem] left-[-2rem]" width={72} height={82} src="/solana.png" alt="crypto"/>
                        </div>
                        <h1 className="font-medium text-2xl text-center md:text-[60px] mt-[330px]">شرکا و دوستان ما</h1>
                    </div>
                    <div className="flex md:flex-1">
                        <Image width={408} height={696} src="/exchanges.png" alt="crypto"/>
                    </div>
                </div>
            </div>
        </section>
    )
}