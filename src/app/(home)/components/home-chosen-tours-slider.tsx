"use client";

import React, {useState, useRef, useEffect} from "react";
import {Swiper, SwiperSlide} from "swiper/react";
import {Pagination} from "swiper/modules";
import type {Swiper as SwiperClass} from "swiper";
import "swiper/css";
import "swiper/css/pagination";

import {IconSelect} from "@/components/ui/icon-select";
import {Buttons} from "@/components/ui/buttons";
import {AspectRatio} from "@/components/ui/aspect-ratio";
import Image from "next/image";
import {BgDots} from "@/components/ui/icons/bg-dots";

export const HomeChosenToursSlider: React.FC = () => {
    const [activeIndex, setActiveIndex] = useState<number>(0);

    // Reference to the Swiper instance for programmatic control
    const swiperRef = useRef<SwiperClass | null>(null);


    return (
        <div className="home-chosen-tours h-full flex-center relative">
            <Buttons
                variant={'icon-only'}
                className={'absolute text-2xl md:text-3xl z-30 right-0 xl:-right-20 p-1 lg:p-3 bottom-[45%]'}
                onClick={() => swiperRef.current?.slidePrev()}
            >
                <IconSelect classes="" name="slider-right"/>
            </Buttons>
            <div className="relative w-full flex-center flex-col ">
                {/* Swiper slider for continent maps */}
                <Swiper
                    onSwiper={(swiper) => {
                        swiperRef.current = swiper;
                    }}
                    modules={[Pagination]}
                    breakpoints={{
                        320: {slidesPerView: 3, spaceBetween: 5},
                        1024: {slidesPerView: 3, spaceBetween: 18},
                    }}
                    rewind={true}
                    className="aspect-[1080/300] w-full"
                    pagination={{
                        el: '.swiper-pagination-chosen-tours',
                        clickable: true,
                        renderBullet: (index: number, className: string) => {
                            return `<span class="${className}"></span>`;
                        },
                    }}
                    onSlideChange={(swiper) => {
                        const idx = swiper.activeIndex;
                        setActiveIndex(idx);
                    }}
                >

                    {Array.from({length: 20}).map((_, index) => (
                        <SwiperSlide key={index} className="rounded-15 overflow-clip group">
                            <AspectRatio className={'rounded-15 overflow-clip bg-gray-100 h-full w-full'} ratio={1}>
                                <div
                                    className={'absolute top-0 left-0 w-full h-full bg-black/40 z-10 opacity-0 group-hover:opacity-100 flex transition-all justify-between flex-col text-white p-2'}>
                                    <h4 className={'text-16 lg:text-20 font-medium'}>
                                        هتل‌های سوئد
                                    </h4>
                                    <p className="text-14 lg:text-16">
                                        سوئد سرزمین گوزن های شمالی و دهکده های خوش منظره...
                                    </p>
                                </div>
                                <Image priority src={'/assets/images/dynamic/china.png'} alt={'home slider image'} fill={true}
                                       className={'object-cover'}/>
                            </AspectRatio>
                        </SwiperSlide>
                    ))}

                </Swiper>
                <div
                    className="!w-full swiper-pagination-chosen-tours flex items-center justify-center gap-2 transition-all"/>
            </div>

            <Buttons
                variant={'icon-only'}
                className={'absolute text-2xl md:text-3xl z-30 left-0 xl:-left-20 p-1 lg:p-3 bottom-[45%]'}
                onClick={() => swiperRef.current?.slideNext()}
            >
                <IconSelect classes="" name="slider-left"/>
            </Buttons>
            <BgDots columns={6} rows={6} className={'right-1/3 translate-x-1/2 -top-[10%]'}/>
            <BgDots columns={12} rows={5} className={'-left-10 -bottom-[5%]'}/>
        </div>
    );
};