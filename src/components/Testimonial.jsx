function Testimonial({ quote, name, photo }) {
  return (
    <div className="testimonial">
      <img src={photo} alt={name} />
      <blockquote>{quote}</blockquote>
      <p>- {name}</p>
    </div>
  );
}

export default Testimonial;