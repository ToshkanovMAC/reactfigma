import sunshine from "../assets/sunshine.svg";
import pure from "../assets/pure.svg";
import automotive from "../assets/automotive.svg";
import handcrafted from "../assets/handcrafted.svg";

function ProductList() {

  const brands = [
    { id: 1, logo: sunshine },
    { id: 2, logo: pure },
    { id: 3, logo: automotive },
    { id: 4, logo: handcrafted },
  ];

  return (
    <div className="bg-gray-100 py-12">
      <div className="max-w-[1200px] mx-auto">
        
        <div className="flex justify-between items-center">
          {brands.map((brand) => (
            <div key={brand.id}>
              <img
                src={brand.logo}
                alt="brand"
                className="h-10 opacity-70 hover:opacity-100 transition"
              />
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default ProductList;
