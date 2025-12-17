import { useState } from 'react';
import { MapPin, Phone, Mail, Send } from 'lucide-react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        item: '',
        quantity: '1',
        notes: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const phoneNumber = "94703238582"; 
        const message = `Hi, I'm ${formData.name}. I'd like to order ${formData.quantity} x ${formData.item}. ${formData.notes ? `Notes: ${formData.notes}` : ''}`;
        const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank');
    };

    return (
        <section id="contact" className="py-36 bg-coffee-50">
            <div className="container px-6 mx-auto">
                <div className="flex flex-col gap-12 lg:flex-row">

                    {/* Contact Info & Map */}
                    <div className="pt-10 space-y-8 shadow-xl md:w-1/2 bg-coffee-100 rounded-2xl ">
                        <div className='px-10'>
                            <span className="text-sm font-semibold tracking-wider uppercase text-coffee-600">Get in Touch</span>
                            <h2 className="mt-2 font-serif text-4xl font-bold text-stone-800">Visit Us</h2>
                            <p className="mt-4 text-stone-600">
                                We'd love to see you! Drop by for a cup of coffee or place an order via WhatsApp.
                            </p>
                        </div>

                        <div className="px-10 space-y-4">
                            <div className="flex items-start gap-4">
                                <MapPin className="text-coffee-600 " />
                                <div>
                                    <h4 className="font-bold text-stone-800">Address</h4>
                                    <p className="text-stone-600">123 Coffee Lane, Panadura , Sri Lanka</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <Phone className="text-coffee-600 shrink-0" />
                                <div>
                                    <h4 className="font-bold text-stone-800">Phone</h4>
                                    <p className="text-stone-600">+94 77 123 4567</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <Mail className="text-coffee-600 shrink-0" />
                                <div>
                                    <h4 className="font-bold text-stone-800">Email</h4>
                                    <p className="text-stone-600">hello@beanandbrew.com</p>
                                </div>
                            </div>
                        </div>

                        {/* Embedded Map */}
                        <div className="h-64 overflow-hidden shadow-md rounded-xl md:h-80">
                            <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126799.48589861373!2d79.81115285781844!3d6.710640768983571!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae24616c169e7c3%3A0xd21e80c970651d56!2sPanadura!5e0!3m2!1sen!2slk!4v1765900583640!5m2!1sen!2slk" 
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            ></iframe>
                        </div>
                    </div>

                    {/* WhatsApp Order Form */}
                    <div className="p-8 bg-white border shadow-xl md:w-1/2 rounded-2xl border-stone-100">
                        <h3 className="flex items-center gap-2 pt-10 mb-6 font-serif text-3xl font-bold text-stone-800">
                          
                            WhatsApp Order
                        </h3>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block mb-1 text-sm font-medium text-stone-700">Your Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    className="w-full px-4 py-3 transition-all border rounded-lg border-stone-200 focus:outline-none focus:ring-2 focus:ring-coffee-500"
                                    placeholder="John Doe"
                                    value={formData.name}
                                    onChange={handleChange}
                                />
                            </div>

                            <div>
                                <label className="block mb-1 text-sm font-medium text-stone-700">Order Item</label>
                                <input
                                    type="text"
                                    name="item"
                                    required
                                    className="w-full px-4 py-3 transition-all border rounded-lg border-stone-200 focus:outline-none focus:ring-2 focus:ring-coffee-500"
                                    placeholder="e.g. Cappuccinos"
                                    value={formData.item}
                                    onChange={handleChange}
                                />
                            </div>

                            <div>
                                <label className="block mb-1 text-sm font-medium text-stone-700">Quantity</label>
                                <input
                                    type="number"
                                    name="quantity"
                                    min="1"
                                    className="w-full px-4 py-3 transition-all border rounded-lg border-stone-200 focus:outline-none focus:ring-2 focus:ring-coffee-500"
                                    value={formData.quantity}
                                    onChange={handleChange}
                                />
                            </div>

                            <div>
                                <label className="block mb-1 text-sm font-medium text-stone-700">Additional Notes</label>
                                <textarea
                                    name="notes"
                                    className="w-full h-24 px-4 py-3 transition-all border rounded-lg resize-none border-stone-200 focus:outline-none focus:ring-2 focus:ring-coffee-500"
                                    placeholder="e.g. Less sugar, Oat milk..."
                                    value={formData.notes}
                                    onChange={handleChange}
                                />
                            </div>

                            <button
                                type="submit"
                                className="flex items-center justify-center w-full gap-2 py-4 font-bold text-white transition-colors bg-green-500 rounded-lg hover:bg-green-600"
                            >
                                Send Order via WhatsApp
                                <Send size={18} />
                            </button>
                        </form>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Contact;
