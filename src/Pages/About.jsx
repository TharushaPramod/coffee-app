import BgImage from '../assets/about.jpg'

const About = () => {
    return (
        <section id="about" className='flex items-center min-h-screen py-20 bg-coffee-50 '>
            <div className="container px-4 mx-auto md:px-6">
                <div className="flex flex-col items-center gap-10 md:gap-12 md:flex-row">

                    {/* Image Section */}
                    <div className="w-full md:w-1/2">
                        <div className="relative overflow-hidden rounded-lg shadow-xl">
                            <img
                                src={BgImage}
                                alt="Coffee shop interior"
                                // Changed: h-64 for mobile, h-[500px] for desktop
                                className="w-full h-64 sm:h-80 md:h-[500px] object-cover hover:scale-105 transition-transform duration-500"
                            />
                        </div>
                    </div>

                    {/* Content Section */}
                    <div className="w-full space-y-6 md:w-1/2">
                        
                        <h2 className="font-serif text-3xl font-bold text-stone-800 md:text-4xl">
                            More Than Just a Coffee Shop
                        </h2>
                        
                        <div className="space-y-4 text-base leading-relaxed text-stone-600 md:text-lg">
                            <p>
                                Established in 2020, Bean & Brew started with a simple mission: to serve the perfect cup of coffee in a space that feels like home.
                                What began as a small corner shop has grown into a beloved community hub where friends meet, ideas are born, and memories are made.
                            </p>
                            <p>
                                We take pride in sourcing our beans from sustainable farms across the globe, roasting them in small batches to preserve their unique flavor profiles.
                                Our baristas are passionate artisans dedicated to crafting every beverage with precision and care.
                            </p>
                        </div>

                        {/* Stats Section - Responsive Grid */}
                        <div className="pt-6">
                            {/* Changed: Grid layout for better responsiveness */}
                            <div className="grid grid-cols-3 gap-4 md:gap-6">
                                
                                <div className='p-6 text-center rounded-lg shadow-sm bg-coffee-100 md:p-8'>
                                    <h3 className="text-2xl font-bold md:text-3xl text-coffee-600">5+</h3>
                                    <p className="text-sm font-medium text-stone-600">Years Experience</p>
                                </div>

                                <div className='p-6 text-center rounded-lg shadow-sm bg-coffee-100 md:p-8'>
                                    <h3 className="text-2xl font-bold md:text-3xl text-coffee-600">50+</h3>
                                    <p className="text-sm font-medium text-stone-600">Coffee Varieties</p>
                                </div>

                                <div className='p-6 text-center rounded-lg shadow-sm bg-coffee-100 md:p-8'>
                                    <h3 className="text-2xl font-bold md:text-3xl text-coffee-600">10k+</h3>
                                    <p className="text-sm font-medium text-stone-600">Happy Customers</p>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;