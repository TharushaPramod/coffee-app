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
        <nav className="fixed z-50 w-full py-4 bg-white shadow-md ">
            <div className="container flex items-center justify-between px-6 mx-auto">
                <a href="#" className="flex items-center gap-2 font-serif text-2xl font-bold text-coffee-800">
                    <Coffee className="w-8 h-8 text-coffee-600" />
                    <span>Bean & Brew</span>
                </a>

                {/* Desktop Menu */}
                <div className="items-center hidden space-x-8 md:flex">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="font-medium transition-colors text-stone-700 hover:text-brown-700"
                        >
                            {link.name}
                        </a>
                    ))}
                    <a
                        href="#contact"
                        className="px-6 py-2 text-white transition-colors rounded-full bg-coffee-600 hover:bg-coffee-700"
                    >
                        Order Now
                    </a>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-stone-700 hover:text-coffee-600"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu Overlay  */}
            {isOpen && (
                <div className="bg-white border-t md:hidden border-stone-100">
                    <div className="container flex flex-col px-6 py-4 mx-auto space-y-4">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="block font-medium text-stone-700 hover:text-coffee-600"
                                onClick={() => setIsOpen(false)}
                            >
                                {link.name}
                            </a>
                        ))}
                        <a
                            href="#contact"
                            className="inline-block px-6 py-2 text-center text-white transition-colors rounded-full bg-coffee-600 hover:bg-coffee-700"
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