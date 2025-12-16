import { ChevronDown } from 'lucide-react';

const Hero = () => {
    return (
        <section id="home" className="relative flex items-center justify-center h-screen">
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-fixed bg-center bg-no-repeat bg-cover"
                style={{
                    backgroundImage: 'url("https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80")',
                }}
            >
                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/50" />
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-4xl px-4 mx-auto text-center">
                <span className="block mb-4 text-xl font-medium tracking-wider text-coffee-300 md:text-2xl">
                    WELCOME TO BEAN & BREW
                </span>

                <h1 className="mb-6 font-serif text-5xl font-bold leading-tight text-white md:text-7xl lg:text-8xl">
                    Brewed Fresh Daily
                </h1>

                <p className="max-w-2xl mx-auto mb-10 text-lg leading-relaxed text-gray-200 md:text-xl">
                    Experience the art of coffee in a cozy atmosphere. From ethically sourced beans to your perfect cup.
                </p>

                <div className="flex flex-col justify-center gap-4 sm:flex-row">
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

          
        </section>
    );
};

export default Hero;