
function Gallery() {
  return (
    <div className="page">
      <h1>Gallery</h1>
      <p><b>EXPLORE OUR DIGITAL GALLERY</b></p>
      <p>
        Explore Our Digital Gallery: A Visual Journey into Cyber Crime Prevention and Awareness.
        Witness our journey through impactful events, training programs, community initiatives,
        and groundbreaking research in cybersecurity.
      </p>

      <div className="gallery">
        <img 
          src="https://images.unsplash.com/photo-1518770660439-4636190af475" 
          alt="Phishing scam email example" 
        />
        <img 
          src="https://images.unsplash.com/photo-1510511459019-5dda7724fd87" 
          alt="Hacker coding cyber attack" 
        />
        <img 
          src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b" 
          alt="Ransomware locked computer screen" 
        />
        <img 
          src="https://images.unsplash.com/photo-1563986768609-322da13575f3" 
          alt="Cyber security data breach warning" 
        />
      </div>
    </div>
  );
}

export default Gallery;