function Button({ children, style, size, onClick }) {
  return (
    <button className={`btn ${style} ${size}`} onClick={onClick}>
      {children}
    </button>
  );
}

export default Button;