function ProductCard({ image, title, price, oldPrice }) {
  return (
    <div className="border p-6 bg-white hover:shadow-lg transition">
      
      <div className="mb-6">
        <img src={image} alt={title} className="mx-auto h-48 object-contain" />
      </div>

      <h3 className="text-lg font-semibold mb-2">
        {title}
      </h3>

      <div className="mb-2">
        <span className="font-bold">${price}</span>
        <span className="line-through text-gray-400 ml-2">
          ${oldPrice}
        </span>
      </div>

      <div className="text-red-500">
        *****
      </div>

    </div>
  );
}

export default ProductCard;
