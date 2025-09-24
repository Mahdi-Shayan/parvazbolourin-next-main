'use client'
import React from "react";
import {ToursSingleHotelCard} from "@/app/(main)/tours/components/cards/tours-single-hotel-card";
import ScrollContainer from "react-indiana-drag-scroll";

type Props = {

};

export function ToursSingleHotelContainer(props: Props) {
    return (
        <ScrollContainer
            className="relative max-h-[550px] overflow-y-auto scrollbar-thin scrollbar-thumb-primary scrollbar-track-[#E0E0E0] px-2"
            style={{direction: 'ltr'}}
            hideScrollbars={false}
        >
            {Array.from({length:10}).map((_, index) => (
                <ToursSingleHotelCard
                    key={index}
                    className={''}
                    hotelImage={'/assets/images/dynamic/china.png'}
                    title={'هتل چهار ستاره Hotel del Mar'}
                    passengers={'43'}
                    score={'4'}
                    city={'بارسلون'}
                    cooperation={'25'}
                    items={[
                        {
                            title: 'اتاق 2 تخته',
                            price: '35000000'
                        },
                        {
                            title: 'اتاق 2 تخته',
                            price: '35000000'
                        },
                        {
                            title: 'کودک بدون تخت',
                            price: '35000000'
                        },
                        {
                            title: 'کودک با تخت',
                            price: '35000000'
                        }
                    ]}
                />
            ))}
        </ScrollContainer>
    );
}