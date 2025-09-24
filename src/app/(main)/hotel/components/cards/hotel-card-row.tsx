// @flow
import * as React from 'react';
import {AspectRatio} from "@/components/ui/aspect-ratio";
import Image from "next/image";
import {StarsScores} from "@/components/ui/stars-scores";
import {Buttons} from "@/components/ui/buttons";
import {BookmarkButton} from "@/components/ui/bookmark-button";
import Flag from "react-world-flags";
import Link from "next/link";
import {cn} from "@/lib/utils";
import {env} from "@/env";
import {textTrim} from "@/helpers/text-trim";
import {HotelType} from "@/types/hotel";

type Props = {
    className?: string
    hotel: HotelType
};

export function HotelCardRow(props: Props) {
    return (
        <article
            className={cn('card-row w-full lg:w-[780px] max-w-[780px] bg-[#F5F5F5] rounded-15 flex items-center justify-between gap-5 p-5', props.className)}>
            <AspectRatio className="max-w-[170px] rounded-15" ratio={1}>
                <div className={'absolute z-10 top-3 right-3 bg-white/80 rounded-5 p-0.5'}>
                    <BookmarkButton className={''}/>
                </div>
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
                <div
                    className={'absolute z-10 bg-[#F5F5F5] w-[90%] mx-auto flex flex-row-reverse items-center gap-1 bottom-2 left-2 rounded-5'}>
                    <Flag code="ES" className="w-[40px] h-[26px] object-cover rounded-5"/>
                    <span className={'text-14 text-dark'}>Madrid</span>
                </div>
            </AspectRatio>
            <div className={'max-w-[301px] flex-center flex-col items-start gap-2 h-full justify-start'}>
                <StarsScores number={props?.hotel?.stars || 0} className={'justify-start items-start '}/>
                <h3 className={'text-20 font-semibold text-dark'}>{props.hotel.name_fa || props.hotel.name || 'نام ثبت نشده است'}</h3>
                <p className={'text-16 text-darkGray'}>{props.hotel.description ? textTrim(props.hotel.description, 20) : 'وارد نشده'}</p>
            </div>
            <div className={'max-w-[301px] flex-center flex-col items-end gap-4 h-full justify-start'}>
                <div className={'flex-center gap-1'}>
                    <StarsScores number={props.hotel.stars ?? 0} className={'justify-start items-end text-14'}/>
                    <span>
                        امتیاز
                    </span>
                    <span>
                        {5}
                    </span>
                    <span>
                        مسافر
                    </span>
                </div>
                <div className={'flex-center justify-between text-lightGray50'}>
                    <span className={'block text-16'}>
                          امتیاز در Booking.com
                    </span>
                    <span className={'bg-primary py-0.5 px-1 mr-2 text-whiteSmoke rounded-[8px]'}>
                        {10}
                    </span>
                </div>
                <div>
                    <p className={'text-darkGray text-16'}>
                        <span>پذیرایی هتل:</span>
                        وارد نشده
                        {/*{props.hotel.hotelService.map((item, index) => (*/}
                        {/*    <span key={index}>*/}
                        {/*        , {item}*/}
                        {/*    </span>*/}
                        {/*))}*/}
                    </p>
                </div>
                <Link href={`/hotel/${props.hotel.slug}`}>
                    <Buttons className={'px-3 py-2'} variant={'primary'}>
                        جزئیات و رزرو
                    </Buttons>
                </Link>
            </div>
        </article>
    );
};