
import React from 'react';

const projects = [
    {
        category: 'Kitchen Remodeling',
        title: 'Modern Farmhouse Kitchen',
        imageUrl: 'https://picsum.photos/800/600?random=11',
        description: 'Complete gut and remodel featuring an open concept, large island, and high-end finishes.'
    },
    {
        category: 'Bathroom Remodeling',
        title: 'Luxury Master Bath',
        imageUrl: 'https://picsum.photos/800/600?random=12',
        description: 'A spa-inspired bathroom with a walk-in shower, freestanding tub, and custom double vanity.'
    },
    {
        category: 'Commercial Construction',
        title: 'Downtown Boise Office Space',
        imageUrl: 'https://picsum.photos/800/600?random=13',
        description: 'A full interior build-out for a growing tech company, including conference rooms and collaborative spaces.'
    },
    {
        category: 'Exterior Work',
        title: 'Custom Cedar Deck',
        imageUrl: 'https://picsum.photos/800/600?random=14',
        description: 'A multi-level cedar deck with built-in seating, perfect for outdoor entertaining.'
    },
    {
        category: 'Painting',
        title: 'Full Home Exterior Repaint',
        imageUrl: 'https://picsum.photos/800/600?random=15',
        description: 'Professional exterior painting that enhanced curb appeal and protects the home from the elements.'
    },
    {
        category: 'Commercial Construction',
        title: 'Retail Storefront Update',
        imageUrl: 'https://picsum.photos/800/600?random=16',
        description: 'Modernized the facade and interior of a retail space to attract more customers.'
    }
];

const Portfolio: React.FC = () => {
    return (
        <div className="bg-white py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl lg:text-center">
                    <h2 className="text-base font-semibold leading-7 text-blue-600">Our Work</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        A Showcase of Quality Craftsmanship
                    </p>
                    <p className="mt-6 text-lg leading-8 text-gray-600">
                        We let our results speak for themselves. Browse through a selection of our completed projects to see the quality and attention to detail we bring to every job.
                    </p>
                </div>
                <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-y-16 gap-x-8 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-2 xl:grid-cols-3">
                    {projects.map((project, index) => (
                        <article key={index} className="flex flex-col items-start justify-between overflow-hidden rounded-2xl bg-gray-50 shadow-lg hover:shadow-xl transition-shadow duration-300">
                           <div className="w-full">
                                <img src={project.imageUrl} alt={project.title} className="w-full h-56 object-cover" />
                           </div>
                           <div className="p-6 w-full">
                                <div className="flex items-center gap-x-4 text-xs">
                                    <span className="relative z-10 rounded-full bg-blue-100 px-3 py-1.5 font-medium text-blue-700">
                                        {project.category}
                                    </span>
                                </div>
                                <div className="group relative">
                                    <h3 className="mt-3 text-lg font-semibold leading-6 text-gray-900 group-hover:text-gray-600">
                                        {project.title}
                                    </h3>
                                    <p className="mt-5 line-clamp-3 text-sm leading-6 text-gray-600">{project.description}</p>
                                </div>
                           </div>
                        </article>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Portfolio;
