
const MenuGrid = ({ items }) => {
    return (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {items.map((item) => (
                <div
                    key={item.id}
                    className="overflow-hidden transition-shadow duration-300 bg-white shadow-md rounded-xl hover:shadow-xl "
                >
                    {/* Image Section */}
                    <div className="h-48 overflow-hidden">
                        <img
                            src={item.image}
                            alt={item.name}
                            className="object-cover w-full h-full transition-transform duration-500 transform hover:scale-110"
                        />
                    </div>

                    {/* Content Section */}
                    <div className="p-6">
                        <div className="flex items-start justify-between mb-2">
                            <h3 className="text-xl font-bold text-coffee-800">{item.name}</h3>
                            <span className="font-bold text-coffee-600">{item.price}</span>
                        </div>
                        <p className="mb-4 text-sm text-stone-600">{item.description}</p>
                        
                        {/* Category & Button */}
                        <div className="flex items-center justify-between mt-auto">
                            <span className="px-2 py-1 text-xs font-semibold rounded-md bg-coffee-50 text-coffee-700">
                                {item.category}
                            </span>
                            <button className="text-sm font-medium transition-colors text-coffee-600 hover:text-coffee-800">
                                Add to Order
                            </button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default MenuGrid;