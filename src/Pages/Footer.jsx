import { Coffee, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="py-12 text-white bg-stone-900">
            <div className="container px-6 mx-auto">
                <div className="flex flex-col items-center justify-between md:flex-row">

                    <div className="mb-6 text-center md:mb-0 md:text-left">
                        <div className="flex items-center justify-center gap-2 mb-2 md:justify-start">
                            <Coffee className="w-6 h-6 text-coffee-500" />
                            <span className="font-serif text-xl font-bold">Bean & Brew</span>
                        </div>
                        <p className="text-sm text-stone-400">Brewed Fresh Daily. Served with Love.</p>
                    </div>

                    <div className="flex mb-6 space-x-6 md:mb-0">
                        <a href="#" className="transition-colors text-stone-400 hover:text-coffee-500">
                            <span className="sr-only">Facebook</span>
                            <Facebook size={24} />
                        </a>
                        <a href="#" className="transition-colors text-stone-400 hover:text-coffee-500">
                            <span className="sr-only">Instagram</span>
                            <Instagram size={24} />
                        </a>
                        <a href="#" className="transition-colors text-stone-400 hover:text-coffee-500">
                            <span className="sr-only">Twitter</span>
                            <Twitter size={24} />
                        </a>
                    </div>

                </div>

                <div className="pt-8 mt-8 text-sm text-center border-t border-stone-800 text-stone-500">
                    <p>&copy; 2025 Bean & Brew Coffee Shop. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
