function Button({ children, varient = "primary", className = "", ...props }) {
  const styles = {
    primary: "bg-blue-700 text-white hover:bg-blue-100 hover:text-blue-700 ",
    secondary: "bg-stone-100 border  border-stone-200 hover:bg-stone-50 ",
    danger: " bg-red-50 px-4 py-2  text-red-600 transition hover:bg-red-100",
  };

  return (
    <button
      className={`px-4 py-2 flex font-medium justify-center items-center text-sm transition-all duration-300 rounded cursor-pointer ${styles[varient]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
export default Button;
