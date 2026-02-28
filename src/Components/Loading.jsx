const sizeMap = {
  sm: "text-sm",
  md: "text-base",
  lg: "text-xl",
};

function Loading({ size = "md", message = "Loading..." }) {
  return (
    <div className={`font-medium ${sizeMap[size]}`}>
      {message}
    </div>
  );
}

export default Loading;