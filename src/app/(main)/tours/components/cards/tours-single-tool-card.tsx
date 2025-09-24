import React from 'react';
import Image from "next/image";
import {AspectRatio} from "@/components/ui/aspect-ratio";

type Props = {
    icon: string
    title: string
};

export function ToursSingleToolCard(props: Props) {
    return (
        <div className={'w-[80px] h-[70px] flex-center flex-col bg-white rounded-10'}>
            <AspectRatio className={'w-[40px] h-[30px]'} ratio={1}>
                <Image src={props.icon} width={15} height={10} alt={props.title} className={'w-full h-full object-contain'}/>
            </AspectRatio>
            <p className={'text-14 text-darkGray'}>{props.title}</p>
        </div>
    );
}