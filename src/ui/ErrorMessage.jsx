function ErrorMessage({ children }) {
  return (
    <div className="h-screen flex flex-col justify-center items-center">
      <p className="text-md font-bold text-red-500">{children}</p>
    </div>
  );
}
export default ErrorMessage;
