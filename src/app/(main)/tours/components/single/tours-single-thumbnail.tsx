import React, {Fragment} from "react";
import Image from "next/image";
import {BookmarkButton} from "@/components/ui/bookmark-button";
import {StarsScoresOutline} from "@/components/ui/stars-scores-outline";
import Flag from "react-world-flags";
import {AspectRatio} from "@/components/ui/aspect-ratio";
import {cn} from "@/lib/utils";

type Props = {
    className?: string
    image?: string
    title?: string
    flags?: string[]
    score?: string
    passengers?: string
    content?: string
    alt: string
};

export function ToursSingleThumbnail(props: Props) {
    return (
        <AspectRatio
            className={cn('container-rounded overflow-hidden max-h-[400px] h-full w-full z-0', props.className)}
            ratio={1}>
            <div className={'absolute w-full h-full bg-black/40 z-10'}/>
            {props.image && (
                <Image
                    src={props.image}
                    alt={props.alt}
                    fill={true}
                    priority={true}
                    sizes={'(max-width: 1024px) 100vw, 50vw'}
                    className={'object-cover w-full h-full relative'}
                />
            )}
            <div className={'flex gap-1 absolute top-3 left-0 z-20 w-full justify-between h-[20px] lg:h-[30px] px-1 md:px-5'}>
                <div
                    className={'h-full aspect-square max-w-10 w-5 lg:w-10 rounded-5 p-2 lg:rounded-10 overflow-clip bg-white/80 flex-center '}>
                    <BookmarkButton className={'text-14 lg:text-16 text-primary'}/>
                </div>
                <div
                    className={'flex-center gap-1 h-full w-auto md:w-[247px] lg:w-[300px] bg-white text-nowrap p-2 rounded-5 lg:rounded-10 text-12 lg:text-16 text-lightGray50'}>
                    {props?.score && (
                        <StarsScoresOutline className={'bg-transparent w-full text-lg lg:text-2xl'} number={4}/>
                    )}
                    <span className={'pt-1 lg:pt-auto'}>
                            <span>امتیاز </span>
                            <span>{props?.passengers ?? 0}</span>
                            <span>مسافر</span>
                    </span>
                </div>
                <div
                    className={'flex-center h-full w-[72px] md:w-[114px] lg:w-[156px]'}>
                    {props?.flags && props?.flags.map((flag, index) => (
                        <Fragment key={index}>
                            <Flag code={flag} className={'rounded-5 lg:rounded-10 overflow-clip w-full h-full'}/>
                            {index % 2 === 0 && (<div className={'h-full w-[4px] bg-gray-400'}/>)}
                        </Fragment>
                    ))}
                </div>
            </div>
            <div
                className={'absolute z-20 w-full flex-center flex-col justify-center h-full p-2 md:p-7 text-white pt-10 md:pt-15'}>
                <h1 className={' text-16 lg:text-32 font-semibold text-center'}>{props?.title}</h1>
                <p className={'text-center text-12 md:text-14 lg:text-20 lg:mt-5'}>
                    {props?.content}
                </p>
            </div>
        </AspectRatio>
    );
}