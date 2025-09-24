import React from 'react';
import {AspectRatio} from "@/components/ui/aspect-ratio";
import Image from "next/image";
import {AvatarDateLike} from "@/components/ui/avatar-date-like";
import Link from "next/link";
import {textTrim} from "@/helpers/text-trim";
import {WeblogType} from "@/types/weblog";
import {env} from "@/env";

interface Props {
    weblog: WeblogType
}

const WeblogCard = ({weblog}: Props) => {
    let imagePath = env.NEXT_PUBLIC_IMAGE_DIRECTORY + weblog.picturePath;
    if (weblog.picturePath.includes('assets')){
        imagePath = weblog.picturePath
    }
    return (
        <div className={'max-w-[342px] mx-auto'}>
            <Link className={'w-full h-full flex flex-col gap-2'} href={'/weblog/' + weblog.slug}>
                <AspectRatio
                    ratio={490 / 340}
                    className={'lg:max-w-[490px] w-full rounded-15'}>
                    <Image
                        src={imagePath}
                        alt={weblog.title + ' عکس وبلاگ'}
                        fill={true}
                        className={'object-cover'}
                        sizes={'(max-width: 1024px) 100vw, 50vw'}
                    />
                </AspectRatio>

                <AvatarDateLike
                    className={''}
                    src={env.NEXT_PUBLIC_IMAGE_DIRECTORY + weblog.createdByProfilePicture}
                    name={weblog.createdBy}
                    date={weblog.registrationDate}
                    likes={Number(weblog.likes)}
                    isLiked={false}
                />
                <h3 className={'text-16 lg:text-20'}>{weblog.title}</h3>
                <p className={'text-16 lg:text-14 text-darkGray'}>
                    {textTrim(weblog.headerText, 20)}
                </p>
            </Link>
        </div>
    );
};

export default WeblogCard;