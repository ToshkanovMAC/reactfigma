import SectionTitle from "./SectionTitle";
import ProductCard from "./ProductCard";

import mouse from "../assets/mouse.png";
import speaker from "../assets/kalonka.png";
import keyboard from "../assets/keyboard.png";
import macbook from "../assets/macbook.png";
import headphone from "../assets/headphone.png";
import drone from "../assets/drone.png";

function PopularProducts() {

  const products = [
    {
      id: 1,
      image: mouse,
      title: "Magic Mouse",
      price: 249.99,
      oldPrice: 299.99,
    },
    {
      id: 2,
      image: speaker,
      title: "Black iPhone Speaker",
      price: 249.99,
      oldPrice: 299.99,
    },
    {
      id: 3,
      image: keyboard,
      title: "iOS Keyboard",
      price: 249.99,
      oldPrice: 299.99,
    },
    {
      id: 4,
      image: macbook,
      title: "Macbook Pro",
      price: 2049.99,
      oldPrice: 2249.99,
    },
    {
      id: 5,
      image: headphone,
      title: "Black Headphone",
      price: 249.99,
      oldPrice: 299.99,
    },
    {
      id: 6,
      image: drone,
      title: "iPhone Speaker",
      price: 249.99,
      oldPrice: 299.99,
    },
  ];

  return (
    <div className="bg-gray-50 py-20">
      <div className="max-w-[1200px] mx-auto">
        
        <SectionTitle />

        <div className="grid grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              image={product.image}
              title={product.title}
              price={product.price}
              oldPrice={product.oldPrice}
            />
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="font-medium hover:text-blue-600">
            VIEW ALL →
          </button>
        </div>

      </div>
    </div>
  );
}

export default PopularProducts;
