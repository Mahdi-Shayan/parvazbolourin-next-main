import './tours-single.css';
import {Buttons} from "@/components/ui/buttons";
import {StarsScoresOutline} from "@/components/ui/stars-scores-outline";
import {Divider} from "@/components/ui/divider";
import {HotelSingleComment} from "@/app/(main)/hotel/components/single/hotel-single-comment";
import {BgDots} from "@/components/ui/icons/bg-dots";
import {ToursSameTourSlider} from "@/app/(main)/tours/components/sliders/tours-same-tour-slider";
import {ToursSingleDetails} from "@/app/(main)/tours/components/single/tours-single-details";
import {redirect} from "next/navigation";
import {ToursSingleCardTransport} from "@/app/(main)/tours/components/single/tours-single-card-transport";
import {ToursSingleCardAnotherTransport} from "@/app/(main)/tours/components/single/tours-single-card-another-transport";
import {ToursSingleHotelContainer} from "@/app/(main)/tours/components/single/tours-single-hotel-container";
import {ToursSingleThumbnail} from "@/app/(main)/tours/components/single/tours-single-thumbnail";
import {ToursSingleAcc} from "@/app/(main)/tours/components/single/tours-single-acc";
import {ToursSingleVisa} from "@/app/(main)/tours/components/single/tours-single-visa";
import {ToursSingleToolCard} from "@/app/(main)/tours/components/cards/tours-single-tool-card";
import WeblogCard from "@/app/(main)/weblog/components/weblog-card";
import React from "react";
import {TourService} from "@/services/tour-services";
import {log} from "@/lib/logger";
import {env} from "@/env";

interface Props {
    params: Promise<{ slug: string }>
}

// export async function generateMetadata({params}: Props) {
//     const slug = decodeURIComponent((await params).slug)
//     const tourData = await TourService.getSingle({slug})
//     if (!tourData) {
//         return {
//             title: 'تور یافت نشد | پرواز بلورین شیردال',
//             description: 'تور مورد نظر یافت نشد. لطفاً از لیست تورهای موجود انتخاب کنید.',
//         }
//     }
//     const tour = tourData.item
//     return {
//         title: tour.metaTitle || tour.name || 'تور گردشگری | پرواز بلورین شیردال',
//         description: tour.metaDescription || `تور ${tour.name} - ${tour.description || 'تور گردشگری با پرواز بلورین شیردال'}`,
//         keywords: tour.metaKeywords || [
//             'تور گردشگری',
//             tour.name,
//             'پرواز بلورین شیردال',
//             'سفر خارجی',
//             'تور خارجی'
//         ],
//         openGraph: {
//             title: tour.metaTitle || tour.name || 'تور گردشگری | پرواز بلورین شیردال',
//             description: tour.metaDescription || `تور ${tour.name} - ${tour.description || 'تور گردشگری با پرواز بلورین شیردال'}`,
//             type: 'website',
//             url: `https://parvaz-shirdal.com/tours/${slug}`,
//             images: [
//                 {
//                     url: tour.picturePath || '/og-tour-default.jpg',
//                     width: 1200,
//                     height: 630,
//                     alt: tour.name || 'تور گردشگری'
//                 },
//             ],
//             locale: 'fa_IR'
//         },
//         twitter: {
//             card: 'summary_large_image',
//             title: tour.metaTitle || tour.name || 'تور گردشگری | پرواز بلورین شیردال',
//             description: tour.metaDescription || `تور ${tour.name} - ${tour.description || 'تور گردشگری با پرواز بلورین شیردال'}`,
//             images: [tour.picturePath || '/twitter-tour-default.jpg'],
//         },
//         alternates: {
//             canonical: `https://parvaz-shirdal.com/tours/${slug}`
//         },
//         robots: {
//             index: true,
//             follow: true,
//             googleBot: {
//                 index: true,
//                 follow: true,
//                 "max-video-preview": -1,
//                 "max-image-preview": "large",
//                 "max-snippet": -1
//             }
//         }
//     }
// }

export default async function ToursSinglePage({params}: Props) {
    const slug = decodeURIComponent((await params).slug)
    const tourData = await TourService.getSingle({slug})
    if (!tourData) {
        log.error('Tour data not found',{
            data: tourData,
        })
        return redirect('/')
    }
    console.log(tourData)
    return (
        <main className={'container-main flex justify-center flex-col mt-5 items-center'}>
            <section className={'flex justify-center gap-3 mt-5 items-start w-full'}>
                <div className={'h-full w-full max-w-[780px]'}>
                    {/*main banner start*/}
                    <ToursSingleThumbnail
                        image={`${env.NEXT_PUBLIC_IMAGE_DIRECTORY}${tourData?.data?.image && tourData?.data?.image?.path}`}
                        alt={`${tourData.data.image.alt}`}
                        score={'4'}
                        title={tourData.data.name || '-----'}
                        passengers={String(tourData?.data?.courses[0]?.capacity) || '0'}
                        flags={tourData?.data?.countries?.map(country => country.code) || 'IR'}
                        content={tourData?.data?.description ?? '--------'}
                    />
                    {/*main banner end*/}
                    {/*services start*/}
                    {/*<div*/}
                    {/*    className={'grid grid-cols-2 md:grid-cols-3 w-full p-5 gap-3 bg-bgLightGray container-rounded'}>*/}
                    {/*    <h2 className={'text-primary text-16 lg:text-20 font-semibold text-center col-span-full'}>*/}
                    {/*        خدمات تور*/}
                    {/*    </h2>*/}
                    {/*    {tourData?.data?.services?.map((service, index) => (*/}
                    {/*        <div key={index} className={'text-dark flex-center gap-1 items-start '}>*/}
                    {/*            <Image width={20} height={20} className={'object-cover '} src={`${env.NEXT_PUBLIC_IMAGE_DIRECTORY}/storage${service.svg_icon_path}`} alt={service?.name || '-'}/>*/}
                    {/*            <OverflowTooltip maxWidth={'150px'} text={service.name_fa || service.name|| '-'}/>*/}
                    {/*        </div>*/}
                    {/*    ))}*/}
                    {/*</div>*/}
                    {/*services end*/}
                    {/*details start*/}
                    <ToursSingleDetails tourData={tourData.data} className={'w-full flex lg:hidden mt-5'}/>
                    {/*details end*/}
                    {/*transport start*/}
                    <div className={'w-full h-full container-rounded bg-bgLightGray pb-5'}>
                        <div className={'w-full grid grid-cols-1 lg:grid-cols-2 px-5 lg:px-7 gap-5'}>
                            <ToursSingleCardTransport
                                className={''}
                                cardType={'go'}
                                serialNumber={'Ek2491 - Ek73'}
                                upTime={'13:30'}
                                downTime={'15:30'}
                                date={'26 اردیبهشت'}
                                title={'تهران به روم'}
                                transportImage={'/assets/images/dynamic/transport.svg'}
                            />
                            <ToursSingleCardTransport
                                className={''}
                                cardType={'back'}
                                serialNumber={'Ek2491 - Ek73'}
                                upTime={'18:00'}
                                downTime={'07:00'}
                                date={'2631 اردیبهشت'}
                                title={'پاریس به تهران'}
                                transportImage={'/assets/images/dynamic/transport.svg'}
                            />
                        </div>
                        <h2 className={'text-primary text-16 lg:text-20 font-semibold text-center col-span-full mt-6 lg:mt-8'}>
                            حمل و نقل‌های دیگر
                        </h2>
                        <div className={'col-span-full px-5 lg:px-7 flex flex-col gap-2 mt-2'}>
                            <ToursSingleCardAnotherTransport
                                className={''}
                                cardType={'bus'}
                                time={'حدود 14:30 تا 16:30'}
                                location={'از روم به میلان'}
                                date={'26 اردیبهشت'}
                            />
                            <ToursSingleCardAnotherTransport
                                className={''}
                                cardType={'car'}
                                time={'حدود 14:30 تا 16:30'}
                                location={'از روم به میلان'}
                                date={'26 اردیبهشت'}
                            />
                            <ToursSingleCardAnotherTransport
                                className={''}
                                cardType={'boat'}
                                time={'حدود 14:30 تا 16:30'}
                                location={'از روم به میلان'}
                                date={'26 اردیبهشت'}
                            />
                            <ToursSingleCardAnotherTransport
                                className={''}
                                cardType={'plane'}
                                time={'حدود 14:30 تا 16:30'}
                                location={'از روم به میلان'}
                                date={'26 اردیبهشت'}
                            />
                        </div>
                        <h2 className={'text-primary text-16 lg:text-20 font-semibold text-center col-span-full mt-6 lg:mt-8'}>
                            حمل و نقل‌های دیگر
                        </h2>
                        <div className={'col-span-full px-5 lg:px-7 flex  gap-2 my-3'}>
                            <span className={'h-3 w-3 p-1.5 bg-primary rounded-full mt-1'}/>
                            <p className={'text-darkGray text-14 lg:text-16'}>
                                لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک
                                است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است.
                            </p>
                        </div>
                        <div className={'col-span-full px-5 lg:px-7 flex  gap-2 my-3'}>
                            <span className={'h-3 w-3 p-1.5 bg-primary rounded-full mt-1'}/>
                            <p className={'text-darkGray text-14 lg:text-16'}>
                                لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک
                                است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است.
                            </p>
                        </div>
                        <div className={'col-span-full px-5 lg:px-7 flex  gap-2 my-3'}>
                            <span className={'h-3 w-3 p-1.5 bg-primary rounded-full mt-1'}/>
                            <p className={'text-darkGray text-14 lg:text-16'}>
                                لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک
                                است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است.
                            </p>
                        </div>

                    </div>
                    {/*transport end*/}
                    {/*tour hotels start*/}
                    <div className={'bg-bgLightGray flex-center flex-col container-rounded py-4'}>
                        <h2 className={'text-primary text-16 lg:text-20 font-semibold text-center col-span-full'}>
                            هتل‌ها و جدول قیمتی
                        </h2>
                        <h2 className={'text-darkGray text-14 lg:text-16 font-normal text-center col-span-full mb-5'}>
                            قیمت‌ها برای هر نفر میباشد
                        </h2>
                        <ToursSingleHotelContainer/>
                    </div>
                    {/*tour hotels end*/}
                    {/*single tour program start*/}
                    <div className={'bg-bgLightGray flex-center flex-col container-rounded py-4'}>
                        <h2 className={'text-primary text-16 lg:text-20 font-semibold text-center col-span-full '}>
                            برنامه سفر
                        </h2>
                        <h3 className={'text-darkGray text-14 lg:text-16 font-normal text-center col-span-full px-5 lg:px-10 mb-5'}>
                            چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی.
                        </h3>
                        <ToursSingleAcc
                            className={''}
                            data={[
                                {
                                    icon: '/assets/images/dynamic/car.svg',
                                    title: 'روز اول: پرواز به ایتالیا',
                                    content: 'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربر',
                                    images: ['/assets/images/dynamic/china.png', '/assets/images/dynamic/china.png', '/assets/images/dynamic/china.png', '/assets/images/dynamic/china.png', '/assets/images/dynamic/china.png', '/assets/images/dynamic/china.png']
                                },
                                {
                                    icon: '/assets/images/dynamic/car.svg',
                                    title: 'روز اول: پرواز به ایتالیا',
                                    content: 'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربر',
                                    images: ['/assets/images/dynamic/china.png', '/assets/images/dynamic/china.png']
                                },
                                {
                                    icon: '/assets/images/dynamic/car.svg',
                                    title: 'روز اول: پرواز به ایتالیا',
                                    content: 'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربر',
                                    images: ['/assets/images/dynamic/china.png', '/assets/images/dynamic/china.png']
                                },
                                {
                                    icon: '/assets/images/dynamic/car.svg',
                                    title: 'روز اول: پرواز به ایتالیا',
                                    content: 'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربر',
                                    images: ['/assets/images/dynamic/china.png', '/assets/images/dynamic/china.png']
                                },
                            ]}
                        />
                    </div>
                    {/*single tour program end*/}
                    {/*visa start*/}
                    <div className={'w-full p-3 lg:p-8 bg-bgLightGray mt-5 rounded-10 lg:rounded-15'}>
                        <h2 className={'text-primary text-16 lg:text-20 font-semibold text-center col-span-full'}>
                            شرایط اخذ ویزا ایتالیا و فرانسه
                        </h2>
                        <ToursSingleVisa
                            visaType={'تگ/برچسب'}
                            date={'12 روز کاری'}
                            officer={'سفارت/کنسول‌گری'}
                            items={['ترجمه کارت‌ملی و شناسنامه', 'گذرنامه با حداقل 7 ماه اعتبار', 'دو قطعه عکس 4*3 و دو قطعه 4*6', 'فرم اطلاعات شخصی', 'ترجمه گواهی شغلی/تحصیلی', 'پرینت بانکی 3 ماهه (لاتین)', 'تمکن بانکی (لاتین)', 'تست پی سی آر منفی', 'ضمانت بانکی برگشت', 'سوابق ویزایی']}
                        />

                    </div>
                    {/*visa end*/}
                    {/*tours tools start*/}
                    <div className={'w-full p-3 lg:p-8 bg-bgLightGray mt-5 rounded-10 lg:rounded-15'}>
                        <h2 className={'text-primary text-16 lg:text-20 font-semibold text-center col-span-full'}>
                            تجهیزات و وسایل مورد نیاز سفر
                        </h2>
                        <div
                            className={'flex mt-2.5 lg:mt-5 flex-col lg:flex-row items-center justify-center lg:justify-start lg:items-start '}>
                            <h2 className={'text-primary text-16 w-24 text-center lg:text-start my-5'}>ضروری:</h2>
                            <div className={'flex-center items-start w-full gap-2.5 flex-wrap lg:justify-start'}>
                                {Array.from({length: 7}).map((_, index) => (
                                    <ToursSingleToolCard key={index} icon={'/assets/images/dynamic/suitcase.svg'}
                                                         title={'چمدان'}/>))}
                            </div>
                        </div>
                        <div
                            className={'flex mt-2.5 lg:mt-5 flex-col lg:flex-row items-center justify-center lg:justify-start lg:items-start '}>
                            <h2 className={'text-primary text-16 w-24 text-center lg:text-start my-5'}>غیر ضروری:</h2>
                            <div className={'flex-center items-start w-full gap-2.5 flex-wrap lg:justify-start'}>
                                {Array.from({length: 5}).map((_, index) => (
                                    <ToursSingleToolCard key={index} icon={'/assets/images/dynamic/suitcase.svg'}
                                                         title={'چمدان'}/>))}
                            </div>
                        </div>
                    </div>
                    {/*tours tools end*/}
                    {/*comments start*/}
                    <div className={'w-full p-3 lg:p-8 bg-bgLightGray mt-5 rounded-10 lg:rounded-15'}>
                        <h2 className={'text-primary text-16 lg:text-20 font-semibold text-center col-span-full'}>
                            دیدگاه مسافرین
                        </h2>
                        <h3 className={'text-dark text-14 font-semibold text-center col-span-full'}>
                            ({44} دیدگاه ثبت شده)
                        </h3>
                        <div className={'flex-center flex-col lg:flex-row w-full mt-3'}>
                            {/*comment banner*/}
                            <div className={'w-full flex-center flex-col gap-3'}>
                                <img src={'/assets/images/static/hotels-single-comment.svg'}
                                     alt={"comment banner's image"}/>
                                <h4 className={'text-center text-lightGray50'}>اگر مسافر این هتل بودید نظر خود را
                                    بنویسید</h4>
                                <Buttons className={'px-3.5 py-1.5'} variant={'primary'}>نوشتن دیدگاه</Buttons>
                            </div>
                            {/*stars scores*/}
                            <div className={'w-full mt-5 lg:mt-0'}>
                                <div className={'flex-center'}>
                                    <p className={'text-nowrap'}>152 مسافر</p>
                                    <Divider/>
                                    <StarsScoresOutline number={6}/>
                                </div>
                                <div className={'flex-center'}>
                                    <p className={'text-nowrap'}>15 مسافر</p>
                                    <Divider/>
                                    <StarsScoresOutline number={4}/>
                                </div>
                                <div className={'flex-center'}>
                                    <p className={'text-nowrap'}>0 مسافر</p>
                                    <Divider/>
                                    <StarsScoresOutline number={3}/>
                                </div>
                                <div className={'flex-center'}>
                                    <p className={'text-nowrap'}>0 مسافر</p>
                                    <Divider/>
                                    <StarsScoresOutline number={2}/>
                                </div>
                                <div className={'flex-center'}>
                                    <p className={'text-nowrap'}>0 مسافر</p>
                                    <Divider/>
                                    <StarsScoresOutline number={1}/>
                                </div>
                            </div>
                        </div>
                        <HotelSingleComment className={'w-full mt-5'}/>
                        <HotelSingleComment className={'w-full mt-5'} reply={true}/>
                    </div>
                    {/*comments enc*/}
                </div>
                <ToursSingleDetails tourData={tourData.data} className={'hidden lg:flex'}/>
            </section>
            <section className={'w-full h-full flex-center flex-col mt-5 relative'}>
                {/*gallery start*/}
                {/*<div className={'w-full flex-center flex-col gap-5 relative'}>*/}
                {/*    <div>*/}
                {/*        <h1 className={'text-primary text-16 lg:text-20 font-semibold text-center '}>آتلیه شیردال</h1>*/}
                {/*        <p className={'max-w-[600px] text-center text-darkGray font-light'}>*/}
                {/*            عکس‌ها و فیلم‌های مرتبط با تور*/}
                {/*        </p>*/}
                {/*    </div>*/}
                {/*    <ToursGallerySlider/>*/}
                {/*</div>*/}
                {/*gallery end*/}
                {/*same tours start*/}
                <div className={'w-full flex-center flex-col gap-5 relative'}>
                    <div>
                        <h1 className={'text-primary text-16 lg:text-20 font-semibold text-center '}>تورهای مشابه</h1>
                        <p className={'max-w-[600px] text-center text-darkGray font-light'}>
                            چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی
                            تکنولوژی
                            مورد
                            نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد.
                        </p>
                    </div>
                    <BgDots columns={6} rows={8} className={'top-0'}/>
                    <ToursSameTourSlider/>
                </div>
                {/*same tours end*/}
                {/*tours blog start*/}
                <div className={'w-full gap-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-center container-main-small my-5 lg:mb-7 px-5'}>
                    <div className={'col-span-full text-center flex-center flex-col gap-5'}>
                        <h1 className={'text-primary text-16 lg:text-20 font-semibold text-center '}>اخبار مرتبط</h1>
                        <p className={'max-w-[600px] text-center text-darkGray font-light'}>
                            چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی
                            تکنولوژی مورد نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد.
                        </p>
                    </div>
                    {Array.from({length: 3}).map((_, index) => (
                        <WeblogCard key={index} weblog={{
                            id: index + 1,
                            title: 'هتل‌های خوب را بهتر بشناسید',
                            headerText: 'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون...',
                            picturePath: '/assets/images/dynamic/china.png',
                            likes: 10 + index,
                            registrationDate: '2023-01-01',
                            createdBy: 'میثم پیغامی',
                            createdByProfilePicture: '/assets/images/dynamic/china.png',
                            slug: 'متا-تایتل-وبلاگ',
                        }}/>
                    ))}
                </div>
                {/*tours blog end*/}
            </section>
        </main>
    );
}
