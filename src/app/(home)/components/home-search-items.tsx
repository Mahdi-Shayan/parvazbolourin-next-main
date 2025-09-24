'use client';
import {useState} from "react";
import {IconSelect} from "@/components/ui/icon-select";
import {cn} from "@/lib/utils";
import {HomeSearchDropdown} from "@/app/(home)/components/home-search-dropdown";
import {TravelServiceCategory} from "@/types/index.js.js";
import {Buttons} from "@/components/ui/buttons";

const data: TravelServiceCategory[] = [
    {
        id: 1,
        title: 'رزرو بلیط پرواز',
        icon: 'plane',
        fields: [
            {
                id: 1,
                value: 'selectPath',
                label: 'انتخاب مسیر',
                options: [
                    {value: 'oneway', label: 'یک‌طرفه'},
                    {value: 'roundtrip', label: 'رفت و برگشت'}
                ]
            },
            {
                id: 2,
                value: 'origin',
                label: 'انتخاب مبدا',
                options: [
                    {value: 'tehran', label: 'تهران'},
                    {value: 'mashhad', label: 'مشهد'},
                    {value: 'tabriz', label: 'تبریز'},
                    {value: 'shiraz', label: 'شیراز'}
                ]
            },
            {
                id: 3,
                value: 'destination',
                label: 'انتخاب مقصد',
                options: [
                    {value: 'istanbul', label: 'استانبول'},
                    {value: 'dubai', label: 'دبی'},
                    {value: 'kuala', label: 'کوالالامپور'},
                    {value: 'baku', label: 'باکو'}
                ]
            },
            {
                id: 4,
                value: 'departureDate',
                label: 'تاریخ رفت',
                options: []
            },
            {
                id: 5,
                value: 'returnDate',
                label: 'تاریخ برگشت',
                options: []
            },
            {
                id: 6,
                value: 'passengerCountByAge',
                label: 'تعداد مسافرین براساس سن',
                options: [
                    {value: 'adult', label: 'بزرگسال (۱۲+)'},
                    {value: 'child', label: 'کودک (۲-۱۲)'},
                    {value: 'infant', label: 'نوزاد (زیر ۲ سال)'}
                ]
            }
        ]
    },
    {
        id: 2,
        title: 'رزرو هتل',
        icon: 'hotel',
        fields: [
            {
                id: 1,
                value: 'hotelCity',
                label: 'شهر هتل',
                options: [
                    {value: 'mashhad', label: 'مشهد'},
                    {value: 'shiraz', label: 'شیراز'},
                    {value: 'istanbul', label: 'استانبول'},
                    {value: 'dubai', label: 'دبی'}
                ]
            },
            {
                id: 2,
                value: 'checkInDate',
                label: 'تاریخ ورود',
                options: []
            },
            {
                id: 3,
                value: 'nightsCount',
                label: 'تعداد شب',
                options: [
                    {value: '1', label: '۱ شب'},
                    {value: '2', label: '۲ شب'},
                    {value: '3', label: '۳ شب'},
                    {value: '4', label: '۴ شب'},
                    {value: '5', label: '۵ شب یا بیشتر'}
                ]
            },
            {
                id: 4,
                value: 'guestCount',
                label: 'تعداد مهمان',
                options: [
                    {value: '1', label: '۱ نفر'},
                    {value: '2', label: '۲ نفر'},
                    {value: '3', label: '۳ نفر'},
                    {value: '4', label: '۴ نفر'},
                    {value: '5', label: '۵ نفر یا بیشتر'}
                ]
            }
        ]
    },
    {
        id: 3,
        title: 'رزرو تور مسافرتی',
        icon: 'tour',
        fields: [
            {
                id: 1,
                value: 'tourType',
                label: 'نوع تور',
                options: [
                    {value: 'internal', label: 'داخلی'},
                    {value: 'international', label: 'خارجی'}
                ]
            },
            {
                id: 2,
                value: 'destination',
                label: 'مقصد تور',
                options: [
                    {value: 'kish', label: 'کیش'},
                    {value: 'qeshm', label: 'قشم'},
                    {value: 'istanbul', label: 'استانبول'},
                    {value: 'armenia', label: 'ارمنستان'}
                ]
            },
            {
                id: 3,
                value: 'duration',
                label: 'مدت زمان',
                options: [
                    {value: '3', label: '۳ روزه'},
                    {value: '5', label: '۵ روزه'},
                    {value: '7', label: '۷ روزه'}
                ]
            },
            {
                id: 4,
                value: 'startDate',
                label: 'تاریخ شروع',
                options: []
            }
        ]
    },
    {
        id: 4,
        title: 'وقت سفارت',
        icon: 'flag',
        fields: [
            {
                id: 1,
                value: 'country',
                label: 'کشور مقصد',
                options: [
                    {value: 'germany', label: 'آلمان'},
                    {value: 'canada', label: 'کانادا'},
                    {value: 'turkey', label: 'ترکیه'},
                    {value: 'france', label: 'فرانسه'}
                ]
            },
            {
                id: 2,
                value: 'city',
                label: 'شهر سفارت',
                options: [
                    {value: 'tehran', label: 'تهران'},
                    {value: 'istanbul', label: 'استانبول'},
                    {value: 'ankara', label: 'آنکارا'},
                    {value: 'dubai', label: 'دبی'}
                ]
            },
            {
                id: 3,
                value: 'appointmentType',
                label: 'نوع وقت',
                options: [
                    {value: 'tourist', label: 'توریستی'},
                    {value: 'student', label: 'تحصیلی'},
                    {value: 'work', label: 'کاری'}
                ]
            }
        ]
    },
    {
        id: 6,
        title: 'بیمه',
        icon: 'security',
        fields: [
            {
                id: 1,
                value: 'insuranceType',
                label: 'نوع بیمه',
                options: [
                    {value: 'travel', label: 'مسافرتی'},
                    {value: 'health', label: 'درمانی'},
                    {value: 'car', label: 'شخص ثالث'}
                ]
            },
            {
                id: 2,
                value: 'duration',
                label: 'مدت زمان بیمه',
                options: [
                    {value: '1m', label: '۱ ماهه'},
                    {value: '3m', label: '۳ ماهه'},
                    {value: '6m', label: '۶ ماهه'},
                    {value: '1y', label: '۱ ساله'}
                ]
            },
            {
                id: 3,
                value: 'destination',
                label: 'محدوده پوشش',
                options: [
                    {value: 'europe', label: 'اروپا'},
                    {value: 'asia', label: 'آسیا'},
                    {value: 'global', label: 'کل دنیا'}
                ]
            }
        ]
    }
];


export const HomeSearchItems = () => {
    const [selectedItem, setSelectedItem] = useState(data[0]?.id ?? 0)
    return (
        <section className={'px-5 flex-center flex-col items-center justify-center w-full'}>
            <div className={'flex-center w-full'}>
                <div
                    className={'bg-white/50 backdrop-blur-[2px] px-5 py-8 text-darkGray rounded-t-15 grid grid-cols-3 place-content-center items-center gap-x-3 gap-y-5 lg:gap-2 lg:flex w-full justify-between border-b max-w-[650px]'}>
                    {data.map((item, index) => {
                        return (
                            <button
                                className={cn(['cursor-pointer text-16 flex items-center gap-2'], (selectedItem === item.id ? 'text-primary' : ''))}
                                onClick={() => setSelectedItem(item.id)} key={index}>
                                <IconSelect classes={'text-2xl'} name={item.icon}/>
                                {item.title}
                            </button>
                        )
                    })}
                    <div className={'bg-lightGray w-[90%] h-[0.25px] absolute bottom-0 left-1/2 -translate-x-1/2'}/>
                </div>
            </div>

            <div
                className={'bg-white/50 backdrop-blur-[2px] text-darkGray rounded-[15px] overflow-clip w-full max-w-1135 flex flex-col lg:flex-row justify-between'}>
                <div className={'grid lg:flex grid-cols-2 lg:justify-between w-full gap-5 p-5'}>
                    {data?.find(item => item.id === selectedItem)?.fields?.map((field, index) => {
                        return (
                            <HomeSearchDropdown key={index} title={field.label} items={field.options}/>
                        )
                    })}
                </div>
                <Buttons className={'hidden lg:flex rounded-none'} variant={'secondary'}>
                    <IconSelect classes={'text-2xl ml-2'} name={'search'}/>
                    جستجو
                </Buttons>
                <div className={'flex-center'}>
                    <Buttons className={'flex lg:hidden px-4 py-2'} variant={'secondary'}>
                        <IconSelect classes={'text-2xl ml-2'} name={'search'}/>
                        جستجو
                    </Buttons>
                </div>
            </div>
        </section>
    )
};