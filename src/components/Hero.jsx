import Button from "./Button";
import speaker from "../assets/speaker.png";

function Hero() {
  return (
    <div className="bg-gray-50">
      <div className="max-w-[1200px] mx-auto flex items-center justify-between py-16">
        
        <div className="w-1/2">
          <p className="text-red-400 tracking-widest text-sm mb-4">
            FAVORITE BRANDS
          </p>

          <h1 className="text-5xl font-bold leading-tight mb-6">
            <span className="text-blue-600">
              An exciting place
            </span>
            <br />
            for the whole family to shop.
          </h1>

          <p className="text-gray-500 mb-6">
            The standard chunk of Lorem Ipsum used since the 1500s
            is reproduced below for those interested.
          </p>

          <div className="flex items-center gap-6">
            <Button text="SHOP NOW" />

            <div>
              <span className="font-bold">$249.99</span>
              <span className="line-through text-gray-400 ml-2">
                $249.99
              </span>
            </div>
          </div>
        </div>

        <div className="w-1/2">
          <img src={speaker} alt="speaker" />
        </div>

      </div>
    </div>
  );
}
export default Hero;
