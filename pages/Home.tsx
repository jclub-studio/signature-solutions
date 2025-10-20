
import React from 'react';
import { NavLink } from 'react-router-dom';
import { CheckBadgeIcon, WrenchScrewdriverIcon, HomeModernIcon, PaintBrushIcon, ChatBubbleBottomCenterTextIcon } from '@heroicons/react/24/solid';

const services = [
    {
        name: 'Residential Remodeling',
        description: 'Transform your home with our expert kitchen, bath, and whole-house remodeling services.',
        icon: HomeModernIcon,
    },
    {
        name: 'Commercial Construction',
        description: 'From office build-outs to retail spaces, we deliver commercial projects on time and on budget.',
        icon: WrenchScrewdriverIcon,
    },
    {
        name: 'Painting & Finishing',
        description: 'Professional interior and exterior painting services that bring a fresh look to any property.',
        icon: PaintBrushIcon,
    }
];

const Home: React.FC = () => {
    return (
        <div className="bg-white">
            {/* Hero Section */}
            <div className="relative isolate overflow-hidden pt-14">
                <img
                    src="https://picsum.photos/1920/1080?random=1"
                    alt="A beautifully remodeled modern kitchen"
                    className="absolute inset-0 -z-10 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gray-900/60"></div>
                <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56 relative">
                    <div className="text-center">
                        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
                            Quality Craftsmanship in Boise
                        </h1>
                        <p className="mt-6 text-lg leading-8 text-gray-300">
                           Signature Solutions LLC is your trusted partner for general contracting in the Treasure Valley. From home remodeling to commercial construction, we build with integrity.
                        </p>
                        <div className="mt-10 flex items-center justify-center gap-x-6">
                            <NavLink
                                to="/contact"
                                className="rounded-md bg-blue-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                            >
                                Get a Free Quote
                            </NavLink>
                            <NavLink to="/services" className="text-sm font-semibold leading-6 text-white">
                                Our Services <span aria-hidden="true">→</span>
                            </NavLink>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Services Overview */}
            <div className="bg-gray-50 py-24 sm:py-32">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                    <div className="text-center">
                        <h2 className="text-base font-semibold leading-7 text-blue-600">Our Expertise</h2>
                        <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                           A Full-Service General Contractor
                        </p>
                        <p className="mt-6 text-lg leading-8 text-gray-600">
                           We are a "jack of all trades," capable of handling a wide range of residential and commercial projects with precision and care.
                        </p>
                    </div>
                    <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service) => (
                            <div key={service.name} className="flex flex-col items-center text-center p-8 bg-white rounded-lg shadow-lg">
                                <service.icon className="h-12 w-12 text-blue-600 mb-4" />
                                <h3 className="text-xl font-semibold text-gray-900">{service.name}</h3>
                                <p className="mt-2 text-gray-600">{service.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            
             {/* About Us Snippet */}
            <div className="py-24 sm:py-32">
                 <div className="mx-auto max-w-7xl px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-base font-semibold leading-7 text-blue-600">Who We Are</h2>
                        <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Your Local Boise Construction Experts</p>
                        <p className="mt-6 text-lg leading-8 text-gray-600">
                        Founded in 2023 by Davin Go-Link and Dawson McMahan, Signature Solutions LLC was built on a foundation of trust, reliability, and an unwavering commitment to quality. We are proud to serve Boise and the surrounding Treasure Valley communities.
                        </p>
                        <dl className="mt-8 grid grid-cols-1 gap-x-6 gap-y-4 text-base leading-7 text-gray-600 sm:grid-cols-2">
                             <div className="flex gap-x-3">
                                <CheckBadgeIcon className="h-7 w-7 flex-none text-blue-600" aria-hidden="true" />
                                <span>BBB A-Rated Business</span>
                            </div>
                            <div className="flex gap-x-3">
                                <CheckBadgeIcon className="h-7 w-7 flex-none text-blue-600" aria-hidden="true" />
                                <span>Licensed & Insured</span>
                            </div>
                             <div className="flex gap-x-3">
                                <CheckBadgeIcon className="h-7 w-7 flex-none text-blue-600" aria-hidden="true" />
                                <span>Residential & Commercial</span>
                            </div>
                             <div className="flex gap-x-3">
                                <CheckBadgeIcon className="h-7 w-7 flex-none text-blue-600" aria-hidden="true" />
                                <span>Free, No-Obligation Quotes</span>
                            </div>
                        </dl>
                        <div className="mt-10">
                            <NavLink to="/about" className="rounded-md bg-blue-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500">
                                Learn more about us
                            </NavLink>
                        </div>
                    </div>
                    <img src="https://picsum.photos/600/400?random=2" alt="Construction team working on a project" className="rounded-xl shadow-xl w-full" />
                </div>
            </div>


            {/* Testimonial Section */}
            <section className="bg-gray-50 py-24 sm:py-32">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl text-center">
                        <ChatBubbleBottomCenterTextIcon className="h-12 w-12 mx-auto text-blue-600" />
                        <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mt-4">What Our Clients Say</h2>
                        <p className="mt-6 text-lg leading-8 text-gray-600">
                            We pride ourselves on delivering exceptional results and building lasting relationships.
                        </p>
                    </div>
                    <div className="mx-auto mt-16 flow-root sm:mt-20">
                        <div className="isolate -mt-8 sm:-mx-8 sm:mt-0 sm:pl-8">
                            <figure className="bg-white p-8 rounded-2xl shadow-xl ring-1 ring-gray-900/5 sm:p-10">
                                <blockquote className="text-xl leading-8 tracking-tight text-gray-900">
                                    <p>“Signature Solutions transformed our outdated kitchen into a modern masterpiece. Their attention to detail and professionalism were second to none. We couldn't be happier with the result!”</p>
                                </blockquote>
                                <figcaption className="mt-8 flex items-center gap-x-4">
                                    <img className="h-12 w-12 rounded-full bg-gray-50" src="https://picsum.photos/100/100?random=3" alt="Client photo" />
                                    <div>
                                        <div className="font-semibold text-gray-900">Sarah & Tom L.</div>
                                        <div className="text-gray-600">Boise, ID</div>
                                    </div>
                                </figcaption>
                            </figure>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
