import { useState } from 'react';
import { Menu, X, Coffee } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Menu', href: '#menu' },
        { name: 'Services', href: '#services' },
        { name: 'Gallery', href: '#gallery' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        
        <nav className="fixed z-50 w-full py-4 transition-all duration-300 border-b shadow-lg bg-stone-900/95 backdrop-blur-sm border-stone-800">
            <div className="container flex items-center justify-between px-6 mx-auto">
                
               
                <a href="#" className="flex items-center flex-none gap-2 font-serif text-2xl font-bold text-white transition-transform hover:scale-105">
                
                    <Coffee className="w-8 h-8 text-coffee-500" />
                    <span>Bean & Brew</span>
                </a>

                {/* Desktop Menu Links */}
                <div className="items-center justify-center flex-1 hidden space-x-10 md:flex">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            // Text color: Soft Gray -> Turns White on Hover
                            className="text-sm font-medium tracking-wide transition-colors text-stone-300 hover:text-white hover:scale-110 decoration-coffee-500 decoration-2 underline-offset-4"
                        >
                            {link.name}
                        </a>
                    ))}
                </div>

                {/* Right Side Actions */}
                <div className="flex items-center flex-none gap-4">
                    {/* Desktop Order Button */}
                    <a
                        href="#contact"
                        // Button: Coffee Color background
                        className="hidden px-6 py-2.5 text-sm font-semibold text-white transition-all transform rounded-full bg-coffee-600 hover:bg-coffee-700 hover:shadow-coffee-900/50 hover:shadow-lg md:block"
                    >
                        Order Now
                    </a>

                    {/* Mobile Menu Button (Hamburger) */}
                    <button
                        className="text-stone-300 hover:text-white md:hidden"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {isOpen && (
                <div className="absolute left-0 w-full border-t bg-stone-900 border-stone-800 md:hidden">
                    <div className="container flex flex-col px-6 py-6 mx-auto space-y-4 shadow-2xl">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="block text-lg font-medium text-stone-300 hover:text-coffee-400"
                                onClick={() => setIsOpen(false)}
                            >
                                {link.name}
                            </a>
                        ))}
                        <a
                            href="#contact"
                            className="inline-block w-full px-6 py-3 text-center text-white transition-colors rounded-lg bg-coffee-600 hover:bg-coffee-700"
                            onClick={() => setIsOpen(false)}
                        >
                            Order Now
                        </a>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;