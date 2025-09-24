import {ToursSingleDetailsCard} from "@/app/(main)/tours/components/cards/tours-single-details-card";
import {cn} from "@/lib/utils";
import {ToursSinglePeriodsSlider} from "@/app/(main)/tours/components/sliders/tours-single-periods-slider";
import {ToursSingleTourCalendar} from "@/app/(main)/tours/components/single/tours-single-tour-calendar";
import {TourDetailType} from "@/types/tours";

type Props = {
    className?: string
    tourData: TourDetailType
};

export function ToursSingleDetails(props: Props) {
    return (
        <section className={cn('flex-center flex-col gap-5 w-full lg:w-[260px]', props.className)}>
            <ToursSingleDetailsCard />
            <ToursSinglePeriodsSlider className={''}/>
            <ToursSingleTourCalendar/>
        </section>
    );
}