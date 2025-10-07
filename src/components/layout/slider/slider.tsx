"use client"

import React, {useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide, useSwiper } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';


// import required modules
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import Image from 'next/image';

export default function Slider() {

  const swiperRef = useRef<any>(null);

  const pagination = {
    clickable: true,
    renderBullet: function (index: any, className: any) {
      return '<span class="' + className + '"></span>';
    },
  };

  return (
    <section>
      <div  className="flex flex-col items-center mt-[127px]">
        <h1 className="font-medium text-2xl md:text-[56px]">ما در جمع خوبی هستیم</h1>
        <p style={{direction:"rtl"}} className="w-[80%] md:w-[41.87%] text-[20px] text-smoke-white pt-[24px]">مشارکت‌های ما ارزش زیادی برای پروژه‌های ما به ارمغان آورده است و ما خوشحالیم که برخی از بازخوردهای آنها را در زیر به اشتراک بگذاریم.</p>
      </div>

      {/* buttons */}
      <div className='flex mt-[27px] justify-center gap-[2rem]'>
        <button onClick={() => swiperRef.current.slideNext()}>
          <Image width={58} height={58} src="/pagination-left.png" alt="left"/>
        </button>
        <button onClick={() => swiperRef.current.slidePrev()}>
          <Image width={58} height={58} src="/pagination-right.png" alt="left"/>
        </button>
      </div>
      
      <Swiper 
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        pagination={pagination}

        navigation={false} 
        modules={[Navigation,Pagination,Autoplay]} 
        autoplay={{delay: 5000}} 
        loop={true} 
        className="min-h-[35rem]">

        <SwiperSlide>
          <div className='w-[80%] md:w-[47%] mx-auto mt-[36px]'>
            <p dir='rtl' className='text-xl md:text-[26px]'>از سال ۲۰۱۹، تیم گرویتی یک بازارساز شگفت‌انگیز برای بیت کاب بوده است. آنها ثابت کرده‌اند که یکی از ثابت قدم‌ترین، متعهدترین و باانگیزه‌ترین بازارسازان در صرافی ما هستند. تیم گرویتی حجم معاملات با کیفیتی را ارائه داده و ثابت کرده است که شریکی بسیار قابل اعتماد و امین است. ما قویاً از تیم گرویتی حمایت می‌کنیم زیرا آنها بخش جدایی‌ناپذیری از تیم بازارساز ما بوده‌اند.</p>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className='w-[80%] md:w-[47%] mx-auto mt-[36px]'>
            <p dir='rtl' className='text-xl md:text-[26px]'>از سال ۲۰۱۹، تیم گرویتی یک بازارساز شگفت‌انگیز برای بیت کاب بوده است. آنها ثابت کرده‌اند که یکی از ثابت قدم‌ترین، متعهدترین و باانگیزه‌ترین بازارسازان در صرافی ما هستند. تیم گرویتی حجم معاملات با کیفیتی را ارائه داده و ثابت کرده است که شریکی بسیار قابل اعتماد و امین است. ما قویاً از تیم گرویتی حمایت می‌کنیم زیرا آنها بخش جدایی‌ناپذیری از تیم بازارساز ما بوده‌اند.</p>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className='w-[80%] md:w-[47%] mx-auto mt-[36px]'>
            <p dir='rtl' className='text-xl md:text-[26px]'>از سال ۲۰۱۹، تیم گرویتی یک بازارساز شگفت‌انگیز برای بیت کاب بوده است. آنها ثابت کرده‌اند که یکی از ثابت قدم‌ترین، متعهدترین و باانگیزه‌ترین بازارسازان در صرافی ما هستند. تیم گرویتی حجم معاملات با کیفیتی را ارائه داده و ثابت کرده است که شریکی بسیار قابل اعتماد و امین است. ما قویاً از تیم گرویتی حمایت می‌کنیم زیرا آنها بخش جدایی‌ناپذیری از تیم بازارساز ما بوده‌اند.</p>
          </div>
        </SwiperSlide>

        <h1 className='text-center font-bold text-[18px] mt-[38px]'>گرویتی</h1>
        <div className='flex items-center justify-center gap-[22px]'>
          <p>هم‌بنیانگذار و مدیرعامل بیت کاب</p>
          <Image width={140} height={26} src="/bitkub.png" alt="bitkub"/>
        </div>

      </Swiper>

       
    </section>
  );
}
