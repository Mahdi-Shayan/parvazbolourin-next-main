import * as React from 'react';
import {Buttons} from "@/components/ui/buttons";
import Link from "next/link";
import {cn} from "@/lib/utils";
import {IconSelect} from "@/components/ui/icon-select";
import {highlightNumberInText} from "@/helpers/highlight-number-In-Text";
import {Divider} from "@/components/ui/divider";
import {ShareLinkProducts} from "@/components/shared/share-link-products";

type Props = {
    className?: string
};
const data = {
    country: "FR",
    status: "active",
    remainingDays: "16 روز تا پایان ثبت‌نام",
    rating: 3,
    code: ' K891345pd',
    client_rating: 167,
    title: "تور 6 روزه فرانسه",
    startDate: "1399/01/01",
    capacity: {
        total: 24,
        filled: 15,
        remaining: 9
    },
    price: {
        toman: 36800000,
        dollar: 1350
    },
    description:
        "چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی هدف تکنولوژی مورد نیاز"
};

export function ToursSingleDetailsCard(props: Props) {
    const title = highlightNumberInText(data.title, {className: 'text-info'});
    const remainingDays = highlightNumberInText(data.remainingDays, {className: 'text-info'});
    return (
        // top card tours
        <article
            className={cn('w-full overflow-clip relative text-dark bg-[#F5F5F5] rounded-10 lg:rounded-15 flex-center flex-col px-4 py-8 lg:py-6 text-16 gap-3', props.className)}>
            <h2 className={'text-16 font-semibold'} dangerouslySetInnerHTML={{__html: title}}/>
            <Divider className={'px-5'}/>
            <p className={'text-16 font-normal'}>
                <span>وضعیت: </span>
                <span className={'text-info'}>{data.status === 'active' ? 'فعال' : 'غیر فعال'}</span>
            </p>
            <p className={'flex-center justify-start mt-2'}>
                        <span className={'text-xl'}>
                            <IconSelect name={'clock'}/>
                        </span>
                <span className={'pr-0.5'} dangerouslySetInnerHTML={{__html: remainingDays}}/>
            </p>
            <p className={'flex-center justify-start gap-0.5 mt-1'}>
                        <span className={'text-xl'}>
                            <IconSelect name={'users'}/>
                        </span>
                        <span>
                            {data.capacity.filled} / {data.capacity.total}
                        </span>
                         <span>
                            ظرفیت مانده
                        </span>
                <span className={'text-info'}>
                            {data.capacity.remaining}
                        </span>
                <span>نفر</span>
            </p>
            <p className={'flex-center justify-start gap-0.5 mt-1'}>
                         <span className={'text-xl'}>
                            <IconSelect name={'calendar'}/>
                        </span>
                <span>شروع تور</span>
                <span>3 فروردین 1402</span>
            </p>
            <Divider className={'px-5'}/>
            <ShareLinkProducts variant={'تورها'}/>

            <div className={'w-full flex-center gap-4 mt-2'}>
                <Link className={'w-full lg:w-auto'} href={'/src/app/(main)/tours/components/single'}>
                    <Buttons className={'w-full text-white lg:w-[105px] py-2 px-1'} variant={'info'}>
                        مقایسه تورها
                    </Buttons>
                </Link>
                <a className={'w-full lg:w-auto'} href="#">
                    <Buttons className={'text-white w-full lg:w-[105px] py-2 px-0 text-nowrap gap-1'}
                             variant={'danger'}>
                        <IconSelect classes={'text-14'} name={'download'}/>
                        <span>دانلود پکیج</span>
                    </Buttons>
                </a>
            </div>

            <Link className={'w-full'} href={'/src/app/(main)/tours/components/single'}>
                <Buttons className={'w-full text-white  py-2'} variant={'primary'}>
                    جزئیات و رزرو
                </Buttons>
            </Link>
        </article>
    );
};