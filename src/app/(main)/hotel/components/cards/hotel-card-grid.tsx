// @flow
import * as React from 'react';
import {AspectRatio} from "@/components/ui/aspect-ratio";
import Image from "next/image";
import {StarsScores} from "@/components/ui/stars-scores";
import {Buttons} from "@/components/ui/buttons";
import {BookmarkButton} from "@/components/ui/bookmark-button";
import Flag from "react-world-flags";
import {textTrim} from "@/helpers/text-trim";
import Link from "next/link";
import {cn} from "@/lib/utils";
import {env} from "@/env";
import {HotelType} from "@/types/hotel";

type Props = {
    className?: string
    hotel: HotelType
};

export function HotelCardGrid(props: Props) {
    return (
        <article
            className={cn('card-grid group text-white w-[246px] h-[240px] z-0 bg-[#F5F5F5] rounded-15 overflow-clip flex items-center justify-between gap-5 relative', props.className)}>
            <AspectRatio
                className="aspect-square w-full h-full z-0 after:absolute after:w-full after:h-full after:bg-black/50"
                ratio={1}>
                {props.hotel.images && (
                    <Image
                        fill={true}
                        src={`${env.NEXT_PUBLIC_IMAGE_DIRECTORY + props.hotel.images?.path}`}
                        alt={`${props.hotel.images.path || props.hotel.name}`}
                        className="w-full object-cover"
                        sizes="50vw"
                        priority
                    />
                )}
            </AspectRatio>
            <div className={'absolute top-1.5 left-0 flex-center w-full justify-between p-2.5 z-20'}>
                <div className={'bg-white/80 rounded-5'}>
                    <BookmarkButton className={''}/>
                </div>
                {/*<div*/}
                {/*    className={'z-10 bg-[#F5F5F5] w-[150px] h-[26px] flex flex-row-reverse items-center gap-1 rounded-5'}>*/}
                {/*    <Flag code={data.country} className="w-[40px] h-full object-cover rounded-5"/>*/}
                {/*    <span className={'text-16 font-normal text-darkGray'}>{data.city}</span>*/}
                {/*</div>*/}
            </div>
            <section className={'absolute w-full h-full flex items-center '}>
                {/*not hover items start*/}
                <div
                    className={'opacity-100 group-hover:opacity-0 transition-all absolute inset-0 w-full h-full flex-center flex-col gap-1.5 justify-end pb-5 pt-5'}>
                    <StarsScores number={props.hotel.stars}
                                 className={'justify-start items-start bg-transparent text-lg'}/>
                    <h3 className={'text-16 font-semibold text-center'}>{props.hotel.name_fa || props.hotel.name || 'نام ثبت نشده است'}</h3>
                    <p className={'text-16 text-center'}>{props.hotel.description ? textTrim(props.hotel.description, 20) : 'وارد نشده'}</p>
                </div>
                {/*not hover items end*/}
                {/*hover items start*/}
                <div
                    className={'opacity-0 group-hover:opacity-100 backdrop-blur-sm transition-all absolute inset-0 w-full h-full flex-center flex-col gap-1.5 justify-between pt-12 pb-4'}>
                    <div className={'flex-center flex-col gap-1'}>
                        <StarsScores number={3} className={'justify-start items-start bg-transparent text-lg'}/>
                        <div className="">
                            <span>
                            امتیاز
                            </span>
                            <span>
                            {10}
                            </span>
                            <span>
                            مسافر
                            </span>
                        </div>
                    </div>
                    <div className={'flex-center justify-between '}>
                        <span className={'block text-16'}>
                              امتیاز در Booking.com
                        </span>
                        <span className={'bg-primary py-0.5 px-1 mr-2 text-whiteSmoke rounded-[8px]'}>
                            {9.5}
                        </span>
                    </div>
                    <div>
                        <p className={'text-16'}>
                            <span>پذیرایی هتل:</span>
                            {/*{data.hotelService.map((item, index) => (*/}
                            {/*    <span key={index}>*/}
                            {/*        {item}*/}
                            {/*        {index !== data.hotelService.length - 1 && ', '}*/}
                            {/*    </span>*/}
                            {/*))}*/}
                        </p>
                    </div>
                    <Link href={`/hotel/${props.hotel.slug}`}>
                        <Buttons className={'px-3 py-2 w-[216px]'} variant={'white'}>
                            جزئیات و رزرو
                        </Buttons>
                    </Link>
                </div>
                {/*hover items end*/}
            </section>
        </article>
    );
}