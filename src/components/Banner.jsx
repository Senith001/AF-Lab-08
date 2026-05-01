function Banner({ message, backgroundColor }) {
  return (
    <div className="banner" style={{ backgroundColor }}>
      <h2>{message}</h2>
      <button>Call to Action</button>
    </div>
  );
}

export default Banner;