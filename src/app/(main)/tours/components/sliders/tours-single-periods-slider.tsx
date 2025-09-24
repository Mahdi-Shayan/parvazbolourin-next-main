'use client'
import React, {useRef, useState} from 'react';
import {Swiper, SwiperSlide} from 'swiper/react';

import 'swiper/css';
import {cn} from "@/lib/utils";
import type {Swiper as SwiperClass} from "swiper";
import {IconSelect} from "@/components/ui/icon-select";
import {Buttons} from "@/components/ui/buttons";

interface Props {
    className?: string
    sliderClassName?: string
}

export const ToursSinglePeriodsSlider: React.FC<Props> = (props) => {
    const swiperRef = useRef<SwiperClass | null>(null);
    return (
        <div
            className={cn('tours-single-periods-slider h-[435px] w-full bg-[#F5F5F5] rounded-10 lg:rounded-15 p-5 flex-center flex-col relative z-0', props.className)}>
            <h2 className={'text-dark text-16 font-normal text-center col-span-full'}>
                دوره‌های تور
            </h2>
            <Buttons
                variant={'icon-only'}
                className={'absolute top-14 text-2xl p-2 z-10 bg-white'}
                onClick={() => swiperRef.current?.slidePrev()}
            >
                <IconSelect classes="-rotate-90" name="slider-right"/>
            </Buttons>
            <Buttons
                variant={'icon-only'}
                className={'absolute bottom-5 text-2xl p-2 z-10 bg-white'}
                onClick={() => swiperRef.current?.slideNext()}
            >
                <IconSelect classes="rotate-90" name="slider-right"/>
            </Buttons>

            <Swiper
                direction={'vertical'}
                slidesPerView={5}
                centeredSlides={true}
                rewind={true}
                spaceBetween={10}
                initialSlide={2}
                className={cn([props.sliderClassName, 'w-full h-full gradient-box'])}
                onSwiper={(swiper) => {
                    swiperRef.current = swiper;
                }}
            >
                {Array.from({length: 10}).map((_, index) => (
                    <SwiperSlide className={'bg-white rounded-10 lg:rounded-15 text-16'}>
                        <div className={'w-full h-full flex-center flex-col items-start p-4  gap-3'}>
                            <div className={'w-full flex-center justify-between pt-4'}>
                                <p>دوره فعلی</p>
                                <p>فعال</p>
                            </div>
                            <span className={'text-14 text-lightGray50 pb-4'}>از 10 خرداد تا 17 خرداد</span>
                        </div>
                    </SwiperSlide>
                ))}


            </Swiper>
        </div>
    );
};