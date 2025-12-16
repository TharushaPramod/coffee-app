import React from 'react';

import Img1 from '../assets/gal1.jpg'
import Img2 from '../assets/gal2.jpg'
import Img3 from '../assets/gal3.jpg'
import Img4 from '../assets/gal4.jpg'
import Img5 from '../assets/gal5.jpg'
import Img6 from '../assets/gal6.jpg'



const Gallery = () => {
    // Placeholder images from Unsplash related to coffee shops
    const galleryItems = [
        {
            id: 1,
            image: Img1,
            alt: 'Cozy coffee shop interior with warm lighting',
        },
        {
            id: 2,
             image: Img2,
            alt: 'Barista pouring latte art',
        },
        {
            id: 3,
            image: Img3,
            alt: 'Close up of coffee beans',
        },
        {
            id: 4,
            image: Img4,
            alt: 'Freshly baked pastries in a display case',
        },
        {
            id: 5,
            image: Img5,
            alt: 'Friends laughing and drinking coffee',
        },
        {
            id: 6,
            image: Img6,
            alt: 'A perfect cup of cappuccino on a wooden table',
        },
      
    ];

    return (
        <section id="gallery" className="min-h-screen py-20 bg-coffee-50">
            <div className="container px-6 mx-auto">
                
             
                <div className="mb-10 text-center">
                      <h2 className="mt-2 font-serif text-4xl font-bold text-coffee-800">
                        Our Gallery  </h2>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {galleryItems.map((item) => (
                        
                        <div
                            key={item.id}
                            className="overflow-hidden transition-all duration-300 bg-white shadow-md rounded-xl hover:shadow-xl "
                        >
                            
                            <div className="overflow-hidden h-72 ">
                                <img
                                    src={item.image}
                                    alt={item.alt}
                                    className="object-cover w-full h-full transition-transform duration-700 transform hover:scale-110"
                                />
 
                              
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Gallery;