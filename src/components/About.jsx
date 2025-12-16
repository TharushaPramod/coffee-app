import BgImage from '../assets/hero_coffee.png'

const About = () => {
    return (
        <section id="about" className='flex items-center min-h-screen py-20 bg-coffee-50' >
            <div className="container px-6 mx-auto">
                <div className="flex flex-col items-center gap-12 md:flex-row">

                   
                    <div className="md:w-1/2">
                        <div className="relative overflow-hidden rounded-lg shadow-xl">
                            <img
                                src={BgImage} 
                                alt="Coffee shop interior"
                                className="w-full h-[500px] object-cover"
                            />
                        </div>
                    </div>

                  
                    <div className="space-y-6 md:w-1/2">
                        <span className="text-sm font-semibold tracking-wider uppercase text-coffee-600">
                            About Us
                        </span>
                        <h2 className="font-serif text-4xl font-bold text-stone-800">
                            More Than Just a Coffee Shop
                        </h2>
                        <p className="leading-relaxed text-stone-600">
                            Established in 2020, Bean & Brew started with a simple mission: to serve the perfect cup of coffee in a space that feels like home.
                            What began as a small corner shop has grown into a beloved community hub where friends meet, ideas are born, and memories are made.
                        </p>
                        <p className="leading-relaxed text-stone-600">
                            We take pride in sourcing our beans from sustainable farms across the globe, roasting them in small batches to preserve their unique flavor profiles.
                            Our baristas are passionate artisans dedicated to crafting every beverage with precision and care.
                        </p>

                     
                        <div className="pt-6">
                            <div className="flex gap-8 ">
                                <div>
                                    <h3 className="text-3xl font-bold text-coffee-600">5+</h3>
                                    <p className="text-sm text-stone-500">Years Experience</p>
                                </div>
                                <div>
                                    <h3 className="text-3xl font-bold text-coffee-600">50+</h3>
                                    <p className="text-sm text-stone-500">Coffee Varieties</p>
                                </div>
                                <div>
                                    <h3 className="text-3xl font-bold text-coffee-600">10k+</h3>
                                    <p className="text-sm text-stone-500">Happy Customers</p>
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