import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"
import React from "react";
import {AspectRatio} from "@/components/ui/aspect-ratio";
import Image from "next/image";
import {cn} from "@/lib/utils";

interface Props {
    className?: string
    data: {
        icon?: string
        title?: string
        content?: string
        images?: string[]
    }[]
}

export function ToursSingleAcc(props: Props) {
    return (
        <Accordion
            type="single"
            collapsible
            className={cn('w-full px-4 lg:px-10', props.className)}
            defaultValue="item-0"
        >
            {props.data.map((item, index) => (
                <AccordionItem key={index} value={`item-${index}`} className={''}>
                    <AccordionTrigger className={' text-start flex-center items-start'}>
                        {item?.icon && (
                            <Image
                                priority={true}
                                src={item.icon}
                                width={20}
                                height={20}
                                className={'object-contain h-5 w-5'}
                                alt={(item?.title ?? 'image') + item.icon}
                                // sizes={'50vw'}
                            />
                        )}
                        <h2 className={'w-full text-start pr-1 !underline-0'}>
                            {item?.title}
                        </h2>
                    </AccordionTrigger>
                    <AccordionContent className={'p-0 w-full'}>
                        <p className={'w-full'}>{item?.content}</p>
                        <div className={'w-full flex-center gap-2 my-2.5 lg:my-4 flex-wrap'}>
                            {item?.images?.map((image, imageIndex) => (
                                <AspectRatio key={imageIndex} className={'max-h-[100px] max-w-[106px] lg:max-w-[150px] lg:max-h-[125px]'} ratio={1}>
                                    <Image
                                        priority={true}
                                        src={image}
                                        fill={true}
                                        className={'w-full h-full object-cover rounded-10'}
                                        alt={(item?.title ?? 'image') + imageIndex}
                                        sizes={'50vw'}
                                    />
                                </AspectRatio>
                            ))}
                        </div>
                    </AccordionContent>
                </AccordionItem>
            ))}
        </Accordion>
    )
}
