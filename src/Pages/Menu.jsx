import ClassicEspresso from '../assets/Classic_Espresso.png'
import Cappuccino from '../assets/Cappuccino.png'
import CaramelLatte from '../assets/Caramel_Latte.jpg'
import IcedAmericano from '../assets/IcedAmericano.jpg'
import ButterCroissant from '../assets/ButterCroissant.png'
import BlueberryMuffin from '../assets/BlueberryMuffin.jpg'
import ChocolateCake from '../assets/ChocolateCake.png'
import AvocadoToast from '../assets/AvocadoToast.jpg'

import MenuGrid from '../components/MenuGrid'

const Menu = () => {
  
    const menuItems = [
        {
            id: 1,
            name: "Classic Espresso",
            description: "Rich and bold single shot espresso made from 100% Arabica beans.",
            price: "$3.50",
            image: ClassicEspresso,
            category: "Coffee"
        },
        {
            id: 2,
            name: "Cappuccino",
            description: "Equal parts espresso, steamed milk, and milk foam with a dusting of cocoa.",
            price: "$4.50",
            image: Cappuccino,
            category: "Coffee"
        },
        {
            id: 3,
            name: "Caramel Latte",
            description: "Smooth espresso with steamed milk and a swirl of sweet caramel syrup.",
            price: "$5.00",
            image: CaramelLatte,
            category: "Coffee"
        },
        {
            id: 4,
            name: "Iced Americano",
            description: "Chilled espresso poured over ice and water for a refreshing kick.",
            price: "$4.00",
            image: IcedAmericano,
            category: "Coffee"
        },
        {
            id: 5,
            name: "Butter Croissant",
            description: "Flaky, buttery, and freshly baked every morning.",
            price: "$3.00",
            image: ButterCroissant,
            category: "Pastry"
        },
        {
            id: 6,
            name: "Blueberry Muffin",
            description: "Soft and moist muffin bursting with fresh blueberries.",
            price: "$3.50",
            image: BlueberryMuffin,
            category: "Pastry"
        },
        {
            id: 7,
            name: "Chocolate Cake",
            description: "Decadent triple layer chocolate cake with ganache frosting.",
            price: "$5.50",
            image: ChocolateCake,
            category: "Pastry"
        },
        {
            id: 8,
            name: "Avocado Toast",
            description: "Sourdough toast topped with smashed avocado, cherry tomatoes and seeds.",
            price: "$7.50",
            image: AvocadoToast,
            category: "Food"
        }
    ];

    return (
        <section id="menu" className="py-20 bg-coffee-50">
            <div className="container px-6 mx-auto">
               
                <div className="mb-10 text-center">
                  
                    <h2 className="mt-2 font-serif text-4xl font-bold text-coffee-800">Discover Our Flavors</h2>
                </div>

              
                <MenuGrid items={menuItems} />
                
            </div>
        </section>
    );
};

export default Menu;