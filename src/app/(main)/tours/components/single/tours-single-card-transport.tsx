import React from 'react';
import {IconSelect} from "@/components/ui/icon-select";
import {cn} from "@/lib/utils";
import {AspectRatio} from "@/components/ui/aspect-ratio";
import Image from "next/image";

type Props = {
    className?: string
    cardType: 'go' | 'back'
    serialNumber: string
    upTime: string
    downTime: string
    date: string
    transportImage: string
    title: string
};

export function ToursSingleCardTransport(props: Props) {
    const goCard = Boolean(props.cardType === 'go');
    return (
        <div
            className={cn('flex-center flex-col text-black text-16 bg-white p-4 pb-5 container-rounded mt-0 gap-2', props.className)}>
            <div className={'bg-info w-full text-white rounded-10 flex-center gap-1 h-10'}>
                <span>بلیط</span>
                <span>{goCard ? ' رفت ' : ' برگشت '}</span>
                <IconSelect name={'back'} classes={cn('text-20', goCard ? '' : 'rotate-180')}/>
            </div>
            <p className={'text-24 lg:text-32'}>
                {props.title}
            </p>
            <div
                className={'w-full rounded-10 flex-center gap-1 h-10 border-2 border-dashed border-lightGray50 text-lightGray50'}>
                <span>شماره پرواز: </span>
                <span>{props.serialNumber}</span>
            </div>
            <div className={'flex-center gap-3'}>
                <div className={'flex-center flex-col'}>
                    <IconSelect name={'plane-up'} classes={'text-5xl pt-2 ml-2'}/>
                    <span className={'text-16 mt-1'}>{props.upTime}</span>
                </div>
                <div className={'flex-center flex-col'}>
                    <IconSelect name={'plane-down'} classes={'text-5xl ml-2'}/>
                    <span className={'text-16'}>{props.downTime}</span>
                </div>
                <div className={'flex-center flex-col'}>
                    <IconSelect name={'calendar'} classes={'text-[46px] ml-2 pb-2'}/>
                    <span className={'text-16'}>{props.date}</span>
                </div>
            </div>
            <div className={'flex-center w-full'}>
                <AspectRatio className={'w-full h-[40px]'} ratio={1}>
                    <Image
                        src={props.transportImage}
                        alt={'transport image'}
                        fill={true}
                        sizes={'(max-width: 1024px) 100vw, 50vw'}
                        className={'object-contain w-full h-full'}
                    />
                </AspectRatio>
            </div>
        </div>
    );
}