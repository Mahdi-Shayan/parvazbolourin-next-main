'use client'
import React, {useState} from "react";
import {HomeSelectCountrySlider} from "@/app/(home)/components/home-select-country-slider";
import {HomeSelectCountryGallery} from "@/app/(home)/components/home-select-country-gallery";
import {BgDots} from "@/components/ui/icons/bg-dots";

export const HomeSelectCountry = () => {
    const [country, setCountry] = useState<string>('')

    function setCountryAction(selected: string) {
        setCountry(selected);
    }

    return (
        <div className={'flex-center flex-col-reverse lg:flex-row justify-between w-full gap-10  mx-auto relative max-w-1135'}>
            <HomeSelectCountryGallery country={country}/>
            <HomeSelectCountrySlider country={country} setCountryAction={setCountryAction}/>
        </div>
    );
};