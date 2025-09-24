import Image from "next/image";
import React from "react";
import {AspectRatio} from "@/components/ui/aspect-ratio";
import {StarsScores} from "@/components/ui/stars-scores";
import {Buttons} from "@/components/ui/buttons";

type Props = {
    className?: string
    hotelImage: string
    title: string
    passengers: string
    score: string
    city: string
    cooperation: string
    items: {
        title: string
        price: string
    }[]
};

export function ToursSingleHotelCard(props: Props) {
    return (
        <div dir={'rtl'} className={'bg-white container-rounded p-4 w-full grid grid-cols-1 lg:grid-cols-2 gap-2'}>
            <div className={'flex gap-2'}>
                <AspectRatio className={'w-[80px] h-[80px] lg:w-[100px] rounded-10'} ratio={1}>
                    <Image
                        src={props.hotelImage}
                        alt={'transport image'}
                        fill={true}
                        sizes={'(max-width: 1024px) 100vw, 50vw'}
                        className={'object-cover'}
                    />
                </AspectRatio>
                <div className={'flex-center flex-col items-start gap-[3px]'}>
                    <h3 className={'text-darkGray text-16'}>
                        {props.title}
                    </h3>
                    <div className={'flex-center items-start'}>
                        <StarsScores outline={true} className={'bg-transparent'} number={Number(props.score)}/>
                        <p className={'text-lightGray50 text-12 lg:text-14'}>
                            <span>امتیاز</span>
                            <span> {props.passengers} </span>
                            <span>مسافر</span>
                        </p>
                    </div>
                    <p className={'text-lightGray50 text-12 lg:text-14'}>
                        <span>شهر:</span>
                        <span> {props.city}</span>
                    </p>
                </div>
            </div>
            <div className={'hidden lg:flex justify-end items-center gap-4'}>
                <Buttons className={'w-[150px] h-[40px] text-nowrap'} variant={'gray'}>
                    مشاهده همه هتل ها
                </Buttons>
                <Buttons className={'w-[100px] h-[40px]'} variant={'primary'}>
                    رزرو
                </Buttons>
            </div>
            <div className={'col-span-full w-full flex flex-wrap gap-y-4'}>
                {
                    props.items.map((item, index) => (
                        <div key={index}
                             className={'flex-center flex-col items-start gap-[3px] text-16 border-r border-lightGray px-2 ml-3'}>
                            <h3 className={'text-darkGray'}>
                                {item.title}
                            </h3>
                            <p className={'text-green-600'}>
                                <span> {String(item.price).replace(/\B(?=(\d{3})+(?!\d))/g, ',')} </span>
                                <span>تومان</span>
                            </p>
                        </div>
                    ))
                }
                <div
                    className={'flex-center flex-col items-start gap-[3px] text-16 border-r border-lightGray px-2'}>
                    <h3 className={'text-darkGray text-nowrap'}>
                        کمیسیون همکاری
                    </h3>
                    <p className={'text-green-600'}>
                        <span> {props.cooperation} </span>
                        <span>درصد</span>
                    </p>
                </div>
            </div>
            <div className={'flex col-span-full w-full lg:hidden justify-center items-center gap-4'}>
                <Buttons className={'w-[150px] h-[40px] text-nowrap px-4'} variant={'gray'}>
                    مشاهده همه هتل ها
                </Buttons>
                <Buttons className={'w-[80px] sm:w-[100px] h-[40px]'} variant={'primary'}>
                    رزرو
                </Buttons>
            </div>
        </div>
    );
}