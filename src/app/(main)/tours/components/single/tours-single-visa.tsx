import React from 'react';
import {IconSelect} from "@/components/ui/icon-select";
import {Buttons} from "@/components/ui/buttons";

type Props = {
    visaType:string
    date:string
    officer:string,
    items: string[]
};

export function ToursSingleVisa(props: Props) {
    return (
        <div className={'flex-center flex-col gap-3 w-full mt-2.5 lg:mt-5 px-2.5 lg:px-5 pb-5'}>
            <div className={'flex-center gap-3 lg:gap-8 flex-col lg:flex-row flex-warp w-full'}>
                <div className={'flex-center text-16 gap-1 text-darkGray'}>
                    <IconSelect name={'visa'} classes={''}/>
                    <p className={'text-16'}>نوع ویزا:</p>
                    <p className={'text-16'}>{props.visaType}</p>
                </div>
                <div className={'flex-center text-16 gap-1 text-darkGray'}>
                    <IconSelect name={'clock'} classes={''}/>
                    <p className={'text-16'}>زمان صدور ویزا:</p>
                    <p className={'text-16'}>{props.date}</p>
                </div>
                <div className={'flex-center text-16 gap-1 text-darkGray'}>
                    <IconSelect name={'officer'} classes={''}/>
                    <p className={'text-16'}>نوع ویزا:</p>
                    <p className={'text-16'}>{props.officer}</p>
                </div>
            </div>
            <h2 className={'text-primary text-16 lg:text-20 font-semibold text-center col-span-full'}>
                مدارک مورد نیاز ویزا:
            </h2>
            <div className={'flex-center gap-y-2 gap-x-5 lg:gap-x-7 lg:gap-y-4 flex-wrap'}>
                {props.items.map((item, index) => (
                    <div key={index} className={'flex-center text-16 gap-1 text-darkGray text-nowrap'}>
                        <span className={'p-1 rounded-full bg-primary'}/>
                        <p className={'text-14 lg:text-16'}>{item}</p>
                    </div>
                ))}
            </div>
            <div>
                <Buttons className={'px-4 py-2'} variant={'primary'} >
                    صفحه ویزا
                </Buttons>
            </div>
        </div>
    );
}