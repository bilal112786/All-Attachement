import StudentPhotoSlider from '@/Components/Ati/StudentPhotoSlider';
import WhyChooseUs from '@/Components/Ati/WhyChooseUs';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function Home({ homePage, sliderUsers }) {
    return (
        <AuthenticatedLayout>
            <Head title="ATI Home" />

            <div className="w-full overflow-x-hidden py-12">
                <div className="w-full space-y-8">
                    <div className="bg-white shadow-sm">
                        <div className="px-4 py-6 text-gray-900 sm:px-6 lg:px-8">
                            <p className="mb-4 text-center text-sm font-medium text-gray-600">{homePage.chairmanTitle}</p>
                            {homePage.chairmanBody && (
                                <p className="mx-auto mb-6 max-w-2xl whitespace-pre-wrap text-center text-sm leading-relaxed text-gray-600">
                                    {homePage.chairmanBody}
                                </p>
                            )}
                        </div>
                        {/* Break out to full browser width; object-cover fills so no side gutters */}
                        <div className="relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 overflow-hidden bg-gray-200">
                            {/* Tall banner: min-height ensures visible growth even when vh feels small */}
                            <div className="h-[68vh] min-h-[428px] w-full sm:h-[78vh] sm:min-h-[500px] lg:h-[78vh] lg:min-h-[580px]">
                                <img
                                    src={homePage.chairmanImageUrl}
                                    alt=""
                                    className="h-full w-full object-cover object-center"
                                />
                            </div>
                        </div>
                    </div>

                    <WhyChooseUs
                        imageUrl={homePage.whyChooseImageUrl}
                        badge={homePage.whyChooseBadge}
                        badgeNumber={homePage.whyChooseBadgeNumber}
                        kicker={homePage.whyChooseKicker}
                        heading={homePage.whyChooseHeading}
                        paragraph={homePage.whyChooseParagraph}
                        features={homePage.whyChooseFeatures}
                    />

                    <StudentPhotoSlider users={sliderUsers ?? []} />
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
