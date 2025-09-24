import {ImageType} from "@/types/shared";

export interface CheckboxOption<T extends string | number = string> {
    value: T;
    label: string;
    checked: boolean;
}

export interface CheckboxOptionCustom {
    value: string;
    label: string;
    checked: boolean;
    children?: CheckboxOptionCustom[];
}

export interface PriceFilterType {
    min: number;
    max: number;
    step: number;
    selected: [number, number];
}

export interface HotelsFiltersType {
    price: PriceFilterType;
    continents: CheckboxOptionCustom[];
    starRating: CheckboxOption<5 | 4 | 3 | 2 | 1>[];
    hotelRating: CheckboxOption<'luxury' | 'boutique' | 'economy' | 'family' | 'business'>[];
    hotelClasses: CheckboxOption<'spa' | 'gym' | 'pool' | 'pet_friendly' | 'parking' | 'breakfast' | 'wifi'>[];
    locations: CheckboxOption<'city_center' | 'nearby' | 'beach_front' | 'mountain' | 'airport'>[];
}

export interface HotelType {
    id: number;
    name: string;
    name_fa: string | null;
    slug: string;
    description: string | null;
    stars: number;
    rate: number;
    images?: ImageType
    created_at: string;
    updated_at: string;
}

export interface HotelDetailType  {
    id: number;
    name: string;
    name_fa: string | null;
    description: string | null;
    lat: number;
    lon: number;
    location: string;
    location_fa: string | null;
    stars: number;
    rate: number;
    facilities: HotelFacility[];
    images: ImageType[];
    created_at: string;
    updated_at: string;
}

export type HotelFacility = {
    id: number;
    name: string;
    preview: {
        svg: string;
        path: string;
    };
    created_at: string | null;
    updated_at: string | null;
};