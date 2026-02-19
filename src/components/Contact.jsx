import Button from "./Button";

function Contact() {
  return (
    <div className="bg-gray-100 py-20">
      <div className="max-w-[1200px] mx-auto flex justify-between items-center">
        
        <div className="w-1/2">
          <p className="text-red-400 tracking-widest text-sm mb-4">
            USER CONTACT
          </p>

          <h2 className="text-3xl font-bold mb-4">
            Contact Us for those interested.
          </h2>

          <p className="text-gray-500">
            The standard chunk of Lorem Ipsum used since the is
            reproduced below for those interested.
          </p>
        </div>

        <div className="w-1/2 flex justify-end">
          <div className="flex w-[450px]">
            <input
              type="email"
              placeholder="Enter your email address"
              className="w-full px-4 py-3 border outline-none"
            />

            <Button
              text="SUBSCRIBE"
              className="py-3"
            />
          </div>
        </div>

      </div>
    </div>
  );
}

export default Contact;
