// @flow
import * as React from 'react';
import {AspectRatio} from "@/components/ui/aspect-ratio";
import Image from "next/image";
import {BookmarkButton} from "@/components/ui/bookmark-button";
import Flag from "react-world-flags";
import {StarsScores} from "@/components/ui/stars-scores";
import {textTrim} from "@/helpers/text-trim";
import {Buttons} from "@/components/ui/buttons";
import Link from "next/link";
import {env} from "@/env";
import {HotelType} from "@/types/hotel";
const data = {
    src: "/assets/images/dynamic/china.png",
    title: "The Social Hub Barcelona",
    description: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه.",
    bookingScore: 8.8,
    hotelService: ['BB', 'RO', 'All', 'UAll'],
    stars: 4,
    clientsStars: 3,
    clientsNum: 43
}
type Props = {
    className?: string
    hotel: HotelType
};
export function HotelCardsSm(props: Props) {
    return (
        <article
            className={'flex flex-col relative h-[435px] bg-[#F5F5F5] p-5 rounded-15 w-[368px] gap-4 justify-between'}>
            <AspectRatio className="rounded-15 relative h-[200px]">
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
                <div className="absolute w-full h-full flex flex-col justify-between items-center p-4">
                    <div className={'w-full flex-center justify-between'}>
                        <div className={'bg-white/80 rounded-5 p-0.5'}>
                            <BookmarkButton className={''}/>
                        </div>
                        <div
                            className={'z-10 bg-[#F5F5F5] w-[150px] h-[26px] flex flex-row-reverse items-center gap-1 rounded-5'}>
                            <Flag code="ES" className="w-[40px] h-full object-cover rounded-5"/>
                            <span className={'text-16 text-dark'}>Madrid</span>
                        </div>
                    </div>

                    <div className={'flex-center  gap-2.5 text-[#888888] bg-white py-0.5 px-1 rounded-5 '}>
                        <StarsScores number={props?.hotel?.stars || 0} className={'justify-start items-start bg-transparent text-lg'}/>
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
                </div>
            </AspectRatio>

            <div className={''}>
                <div
                    className={''}>
                    <h3 className={'text-16 font-semibold'}>{props.hotel.name_fa || props.hotel.name || 'نام ثبت نشده است'}</h3>
                    <p className={'text-16'}>{props.hotel.description ? textTrim(props.hotel.description, 20) : 'وارد نشده'}</p>
                </div>

                <div className={'flex-center w-full justify-between'}>

                    <div className={'text-14 flex flex-col'}>
                        <span>پذیرایی هتل:</span>
                        <div>
                            {/*{data.hotelService.map((item, index) => (*/}
                            {/*    <span key={index}>*/}
                            {/*        , {item}*/}
                            {/*</span>*/}
                            {/*))}*/}

                        </div>
                    </div>

                    <div className={'flex-center justify-between '}>
                        <span className={'block text-16 text-[#888888]'}>
                              امتیاز در Booking.com
                        </span>
                        <span className={'bg-primary py-0.5 px-1 mr-2 text-whiteSmoke rounded-[8px]'}>
                            {4.1}
                        </span>
                    </div>

                </div>
            </div>
            <Link href={'/src/app/(main)/hotels/components/single'}>
                <Buttons className={'px-3 py-2 w-full'} variant={'primary'}>
                    جزئیات و رزرو
                </Buttons>
            </Link>
        </article>
    );
};