function Button({ text, className }) {
  return (
    <button
      className={`bg-blue-600 text-white px-6 py-3 hover:bg-blue-700 ${className}`}
    >
      {text}
    </button>
  );
}

export default Button;
