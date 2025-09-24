import React, {Fragment, useEffect, useState} from "react";
import Flag from "react-world-flags";
import countries from "i18n-iso-countries";
import enLocale from "i18n-iso-countries/langs/en.json";
import faLocale from "i18n-iso-countries/langs/fa.json";
import {getLocationOnMap} from "@/api/get-location-on-map";
import {Skeleton} from "@/components/ui/skeleton";
import Image from "next/image";
import {cn} from "@/lib/utils";
import {Buttons} from "@/components/ui/buttons";
import {BgDots} from "@/components/ui/icons/bg-dots";

export const HomeSelectCountryGallery: React.FC<{ country: string }> = ({country}) => {
    const id = country ? country.split('_')[2] : '';
    const [countryName, setCountryName] = useState('');
    const [images, setImages] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);

    async function getImages() {
        const enName = countries.getName(id, 'en');
        if (!enName) return;
        setLoading(true);
        setImages([]);
        const data = await getLocationOnMap(enName);
        setImages(data);
        setLoading(false);
    }

    useEffect(() => {
        if (!country) return;
        countries.registerLocale(enLocale);
        countries.registerLocale(faLocale);
        const enName = countries.getName(id, 'en') || '';
        const faName = countries.getName(id, 'fa') || '';
        setCountryName(`${faName} — ${enName}`);
        getImages();
    }, [country]);

    return (
        <div className=" w-full lg:w-1/2 aspect-square lg:mt-5">
            <h2 className="flex items-center gap-2">
                <Flag code={id} className="w-[40px] h-[26px] object-cover rounded-md"/>
                <span className="text-primary font-bold">{countryName}</span>
                <span className="text-darkGray">(تورها، هتل‌ها، جاذبه‌ها)</span>
            </h2>
            <div className="grid grid-cols-6 grid-rows-3 gap-3 mt-5 relative max-w-[500px]">
                <BgDots className={'-right-14 -top-10'} columns={8} rows={10}/>
                <BgDots className={'-left-[10%] -bottom-[10%]'} columns={11} rows={6}/>
                {loading ? (
                    <Fragment>
                        <Skeleton className={'col-span-2 h-[160px] rounded-md'}/>
                        <Skeleton className={'col-span-2 h-[160px] rounded-md'}/>
                        <Skeleton className={'col-span-2 h-[160px] rounded-md'}/>
                        <Skeleton className={'col-span-full h-[160px] rounded-md'}/>
                        <Skeleton className={'col-span-3 h-[160px] rounded-md'}/>
                        <Skeleton className={'col-span-3 h-[160px] rounded-md'}/>
                    </Fragment>
                ) : (
                    images.map((image, idx) => {
                        if (idx <= 5) {
                            return (
                                <div key={idx}
                                     className={cn([
                                         idx <= 2 && 'col-span-2',
                                         idx === 3 && 'col-span-full',
                                         idx >= 4 && 'col-span-3',
                                         'relative w-full  bg-gray-100 h-[160px] rounded-md overflow-hidden group'])}>
                                    <div
                                        className={'absolute top-0 left-0 w-full h-full bg-black/40 z-10 opacity-0 group-hover:opacity-100 flex transition-all justify-between flex-col text-white p-2'}>
                                        <h4 className={'text-16 lg:text-20 font-medium'}>
                                            هتل‌های سوئد
                                        </h4>
                                        <p className="text-14 lg:text-16">
                                            سوئد سرزمین گوزن های شمالی و دهکده های خوش منظره...
                                        </p>
                                    </div>
                                    <Image
                                        src={image.urls.regular}
                                        alt={image.alt_description || 'tourist attraction'}
                                        fill
                                        priority
                                        sizes={'50vw'}
                                        style={{objectFit: 'cover'}}
                                    />
                                </div>
                            )
                        }
                    })
                )}
            </div>
            <div className="w-full flex-center mt-10">
                <Buttons variant={'secondary'}>
                    بیشتر ببینید
                </Buttons>
            </div>
        </div>
    );
};
