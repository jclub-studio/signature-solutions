
import React from 'react';
import { HomeIcon, BuildingOfficeIcon, PaintBrushIcon, WrenchIcon, SunIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';

const servicesList = [
    {
        name: 'Kitchen Remodeling',
        description: 'From custom cabinets to modern appliances, we create beautiful and functional kitchens that become the heart of your home.',
        icon: HomeIcon,
    },
    {
        name: 'Bathroom Remodeling',
        description: 'Transform your bathroom into a spa-like retreat with our expert tile work, fixture installation, and custom vanity solutions.',
        icon: WrenchIcon,
    },
    {
        name: 'Commercial Build-Outs',
        description: 'We specialize in tailoring commercial spaces to meet your business needs, including offices, retail stores, and restaurants.',
        icon: BuildingOfficeIcon,
    },
    {
        name: 'Interior & Exterior Painting',
        description: 'A fresh coat of paint can revitalize any space. Our professional painters deliver flawless finishes for homes and businesses.',
        icon: PaintBrushIcon,
    },
    {
        name: 'Decks & Patios',
        description: 'Expand your living space outdoors with a custom-built deck or patio, perfect for enjoying the Idaho scenery.',
        icon: SunIcon,
    },
    {
        name: 'General Contracting & Handyman Services',
        description: 'As a "jack of all trades," we manage all aspects of your project and can handle a wide range of repairs and installations.',
        icon: ShieldCheckIcon,
    },
];

const Services: React.FC = () => {
    return (
        <div className="bg-gray-50 py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl lg:text-center">
                    <h2 className="text-base font-semibold leading-7 text-blue-600">Our Services</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        Comprehensive Solutions for Every Project
                    </p>
                    <p className="mt-6 text-lg leading-8 text-gray-600">
                        Whether it's a small home repair or a large commercial build, Signature Solutions LLC has the expertise and dedication to get the job done right. We serve both residential and commercial clients across the Treasure Valley.
                    </p>
                </div>
                <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
                    <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
                        {servicesList.map((service) => (
                            <div key={service.name} className="flex flex-col p-8 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
                                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                                    <service.icon className="h-8 w-8 flex-none text-blue-600" aria-hidden="true" />
                                    {service.name}
                                </dt>
                                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                                    <p className="flex-auto">{service.description}</p>
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </div>
    );
};

export default Services;
