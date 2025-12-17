import React from 'react';
import DineIN from '../assets/dinein.jpg'
import TakeAway from '../assets/takeaway.jpg'
import Event from '../assets/event.jpg'
import Work from '../assets/work.jpg'
import Music from '../assets/live.jpg'
import Wifi from '../assets/free.jpg'

const Services = () => {
    const services = [
        {
            title: 'Dine-In',
            description: 'Enjoy our cozy atmosphere with comfortable seating and ambient lighting.',
            image: DineIN ,
            alt: 'Waiter serving coffee',
        },
        { 
            title: 'Express Takeaway',
            description: 'In a rush? Order ahead via our app or grab a quick cup from our express counter to fuel your day.',
            image: TakeAway,
            alt: 'Takeaway coffee cup',
        },  {
            title: 'Free Wi-Fi',
            description: 'High-speed internet access for all our customers.',
            image: Wifi,
            alt: 'Free Wi-Fi',
        },
       
        {
            title: 'Work & Study',
            description: 'Quiet tables with power outlets, perfect for remote work or studying.',
            image: Work,
            alt: 'work',
        },
        {
            title: 'Live Music',
            description: 'Acoustic sessions every weekend featuring local artists.',
            image: Music,
            alt: 'Live Music',
        },
         {
            title: 'Event Hosting',
            description: 'Host your meetings, book clubs, or small gatherings in our private seating area designed for community.',
            image: Event,
            alt: 'People meeting in coffee shop',
        },
      
    ];

    return (
        <section id="services" className="min-h-screen py-20 bg-coffee-50 ">
            <div className="container px-6 mx-auto">
                
                {/* Header Section */}
                <div className="mb-10 text-center">
                    <h2 className="mt-2 font-serif text-4xl font-bold text-coffee-800">
                        Our Services
                    </h2>
                   
                </div>

                {/* Grid Section */}
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {services.map((service, index) => (
                        <div
                            key={index}
                             className="overflow-hidden transition-shadow duration-300 bg-white shadow-md rounded-xl hover:shadow-xl "
                        >
                            {/* Image Wrapper */}
                            <div className="h-48 overflow-hidden">
                                <img
                                    src={service.image}
                                    alt={service.alt}
                                    className="object-cover w-full h-full transition-transform duration-500 transform hover:scale-110"
                                />
                            </div>

                            {/* Content Wrapper */}
                            <div className="p-6">
                                <h3 className="mb-3 text-xl font-bold text-stone-800">
                                    {service.title}
                                </h3>
                                <p className="leading-relaxed text-stone-600">
                                    {service.description}
                                </p>
                                <button className="mt-4 text-sm font-semibold text-coffee-600 hover:text-coffee-800">
                                    Learn More 
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Services;