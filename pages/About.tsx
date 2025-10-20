
import React from 'react';
import { BuildingLibraryIcon, UserGroupIcon, RocketLaunchIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';

const values = [
    {
        name: 'Integrity',
        description: 'We build with honesty and transparency, ensuring our clients are informed and confident throughout the entire process.',
        icon: ShieldCheckIcon
    },
    {
        name: 'Quality Craftsmanship',
        description: 'Our commitment to high-quality materials and superior workmanship means we deliver results that are built to last.',
        icon: RocketLaunchIcon
    },
    {
        name: 'Client Partnership',
        description: 'We treat every project as a partnership, listening to your needs and working together to bring your vision to life.',
        icon: UserGroupIcon
    }
]

const team = [
    {
        name: 'Davin Go-Link',
        role: 'Co-Founder & Lead Contractor',
        imageUrl: 'https://picsum.photos/500/500?random=4',
        bio: 'With years of hands-on experience in the construction industry, Davin oversees every project to ensure it meets our rigorous standards for quality and excellence.'
    },
    {
        name: 'Dawson McMahan',
        role: 'Co-Founder & Project Manager',
        imageUrl: 'https://picsum.photos/500/500?random=5',
        bio: 'Dawson excels at managing project timelines, budgets, and client communications, ensuring a smooth and efficient process from start to finish.'
    }
]

const About: React.FC = () => {
    return (
        <div className="bg-white">
            <main className="isolate">
                {/* Hero section */}
                <div className="relative isolate -z-10">
                    <div className="overflow-hidden">
                        <div className="mx-auto max-w-7xl px-6 pb-32 pt-36 sm:pt-60 lg:px-8 lg:pt-32">
                            <div className="mx-auto max-w-2xl gap-x-14 lg:mx-0 lg:flex lg:max-w-none lg:items-center">
                                <div className="w-full max-w-xl lg:shrink-0 xl:max-w-2xl">
                                    <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
                                        Building the Future of the Treasure Valley
                                    </h1>
                                    <p className="relative mt-6 text-lg leading-8 text-gray-600 sm:max-w-md lg:max-w-none">
                                        Signature Solutions LLC was founded in 2023 with a simple mission: to provide Boise and the surrounding communities with a general contractor they can trust. We combine modern techniques with timeless values to deliver exceptional residential and commercial construction services.
                                    </p>
                                </div>
                                <div className="mt-14 flex justify-end gap-8 sm:-mt-44 sm:justify-start sm:pl-20 lg:mt-0 lg:pl-0">
                                    <div className="ml-auto w-44 flex-none space-y-8 pt-32 sm:ml-0 sm:pt-80 lg:order-last lg:pt-36 xl:order-none xl:pt-80">
                                        <div className="relative">
                                            <img src="https://picsum.photos/400/600?random=6" alt="" className="aspect-[2/3] w-full rounded-xl bg-gray-900/5 object-cover shadow-lg" />
                                            <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-gray-900/10" />
                                        </div>
                                    </div>
                                    <div className="mr-auto w-44 flex-none space-y-8 sm:mr-0 sm:pt-52 lg:pt-36">
                                        <div className="relative">
                                            <img src="https://picsum.photos/400/600?random=7" alt="" className="aspect-[2/3] w-full rounded-xl bg-gray-900/5 object-cover shadow-lg" />
                                            <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-gray-900/10" />
                                        </div>
                                        <div className="relative">
                                            <img src="https://picsum.photos/400/600?random=8" alt="" className="aspect-[2/3] w-full rounded-xl bg-gray-900/5 object-cover shadow-lg" />
                                            <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-gray-900/10" />
                                        </div>
                                    </div>
                                    <div className="w-44 flex-none space-y-8 pt-32 sm:pt-0">
                                        <div className="relative">
                                            <img src="https://picsum.photos/400/600?random=9" alt="" className="aspect-[2/3] w-full rounded-xl bg-gray-900/5 object-cover shadow-lg" />
                                            <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-gray-900/10" />
                                        </div>
                                        <div className="relative">
                                            <img src="https://picsum.photos/400/600?random=10" alt="" className="aspect-[2/3] w-full rounded-xl bg-gray-900/5 object-cover shadow-lg" />
                                            <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-gray-900/10" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Our Values */}
                <div className="mx-auto mt-12 max-w-7xl px-6 sm:mt-20 lg:px-8">
                    <div className="mx-auto max-w-2xl lg:mx-0">
                        <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Our Values</h2>
                        <p className="mt-6 text-lg leading-8 text-gray-600">
                           The principles that guide every nail we hammer and every client we serve.
                        </p>
                    </div>
                    <dl className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 text-base leading-7 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-3">
                        {values.map((value) => (
                            <div key={value.name}>
                                <dt className="font-semibold text-gray-900 flex items-center gap-x-3">
                                    <value.icon className="h-7 w-7 flex-none text-blue-600" aria-hidden="true" />
                                    {value.name}
                                </dt>
                                <dd className="mt-1 text-gray-600">{value.description}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
                
                 {/* Team section */}
                <div className="mx-auto mt-32 max-w-7xl px-6 sm:mt-48 lg:px-8">
                    <div className="mx-auto max-w-2xl lg:mx-0">
                        <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Meet Our Leadership</h2>
                        <p className="mt-6 text-lg leading-8 text-gray-600">
                           The driving force behind our commitment to excellence.
                        </p>
                    </div>
                    <ul role="list" className="mx-auto mt-20 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:mx-0 lg:max-w-none">
                        {team.map((person) => (
                            <li key={person.name}>
                                <img className="aspect-[3/2] w-full rounded-2xl object-cover" src={person.imageUrl} alt="" />
                                <h3 className="mt-6 text-lg font-semibold leading-8 tracking-tight text-gray-900">{person.name}</h3>
                                <p className="text-base leading-7 text-gray-600">{person.role}</p>
                                <p className="mt-4 text-base leading-7 text-gray-600">{person.bio}</p>
                            </li>
                        ))}
                    </ul>
                </div>

            </main>
        </div>
    );
};

export default About;
