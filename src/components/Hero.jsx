import { ChevronDown } from 'lucide-react';
import BgImage from '../assets/herosection.jpg'


const Hero = () => {
    return (
        <section id="home" className="relative flex items-center h-screen">
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-fixed bg-center bg-no-repeat bg-cover"   >
                 <img src={BgImage} 
                 alt="HeroImage" 
                 className="object-cover w-full h-full" />
               
                <div className="absolute inset-0 bg-black/50" />
            </div>

            {/* Content */}
          <div className="container relative z-10 w-full px-6 mx-auto">
            <div className="max-w-3xl pl-10 mt-20 text-left">
                <span className="block mb-4 text-xl font-medium tracking-wider text-coffee-300 md:text-2xl">
                    WELCOME TO BEAN & BREW
                </span>

                <h1 className="mb-6 font-serif text-5xl font-bold leading-tight text-white md:text-7xl lg:text-8xl">
                    Savor the Perfect Brew!
                </h1>

                <p className="max-w-2xl mb-10 text-lg leading-relaxed text-gray-200 md:text-xl">
                    Experience the art of coffee in a cozy atmosphere. From ethically sourced beans to your perfect cup.
                </p>

                <div className="flex flex-col justify-start gap-4 sm:flex-row">
                    <a
                        href="#menu"
                        className="px-8 py-4 font-semibold text-white transition-all transform rounded-full bg-coffee-600 hover:bg-coffee-700 hover:scale-105"
                    >
                        View Menu
                    </a>
                    <a
                        href="#about"
                        className="px-8 py-4 font-semibold text-white transition-all transform bg-transparent border-2 border-white rounded-full hover:bg-white hover:text-coffee-900 hover:scale-105"
                    >
                        Our Story
                    </a>
                </div>
                </div>
            </div>

          
        </section>
    );
};

export default Hero;