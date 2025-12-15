import { ChevronDown } from 'lucide-react';

const Hero = () => {
    return (
        <section id="home" className="relative h-screen flex items-center justify-center">
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-fixed"
                style={{
                    backgroundImage: 'url("https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80")',
                }}
            >
                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/50" />
            </div>

            {/* Content */}
            <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                <span className="block text-coffee-300 text-xl md:text-2xl font-medium tracking-wider mb-4">
                    WELCOME TO BEAN & BREW
                </span>

                <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-6 leading-tight">
                    Brewed Fresh Daily
                </h1>

                <p className="text-gray-200 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
                    Experience the art of coffee in a cozy atmosphere. From ethically sourced beans to your perfect cup.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a
                        href="#menu"
                        className="px-8 py-4 bg-coffee-600 text-white rounded-full font-semibold hover:bg-coffee-700 transition-all transform hover:scale-105"
                    >
                        View Menu
                    </a>
                    <a
                        href="#about"
                        className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-full font-semibold hover:bg-white hover:text-coffee-900 transition-all transform hover:scale-105"
                    >
                        Our Story
                    </a>
                </div>
            </div>

          
        </section>
    );
};

export default Hero;