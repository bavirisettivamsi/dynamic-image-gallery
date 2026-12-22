export default function Preview({
  image, position, total, playing, onPrevious, onNext, onTogglePlay, onOpen,
}) {
  return (
    <section className="preview">
      <div className="stage">
        <button type="button" className="arrow left" onClick={onPrevious} aria-label="Previous image">
          &#10094;
        </button>
        <img src={image.src} alt={image.title} onClick={onOpen} title="Click to view full screen" />
        <button type="button" className="arrow right" onClick={onNext} aria-label="Next image">
          &#10095;
        </button>
      </div>
      <div className="caption">
        <div>
          <h2>{image.title}</h2>
          <p>{image.description}</p>
        </div>
        <div className="controls">
          <span className="counter">{position} / {total}</span>
          <button type="button" className="chip" onClick={onTogglePlay}>
            {playing ? 'Pause' : 'Slideshow'}
          </button>
        </div>
      </div>
    </section>
  )
}
