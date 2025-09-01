import React, { useState } from "react";
import { useLocation, useParams } from "react-router-dom";

export default function ProductDetail() {
  const location = useLocation();
  console.log(location.state.product)
  const product = location.state.product

  const [images,setImages] = useState(product.images)
  const [selectedImage, setSelectedImage] = useState(product.images[0]);

  return (
    <div style={styles.container}>
      {/* Left side: Thumbnails + Main Image */}
      <div style={styles.left}>
        <div style={styles.thumbnails}>
          {images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`Thumbnail ${index + 1}`}
              style={{
                ...styles.thumbnail,
                border: selectedImage === img ? "2px solid black" : "1px solid #ccc",
              }}
              onClick={() => setSelectedImage(img)}
            />
          ))}
        </div>
        <div>
          <img src={selectedImage} alt="Selected" style={styles.image} />
        </div>
      </div>

      {/* Right side: Info */}
      <div style={styles.info}>
        <h2>{product.name}</h2>
        <p>{product.description}</p>
        <h3>₹{product.price}</h3>
        <button style={styles.button}>Add to Cart</button>
      </div>
    </div>
  );
}

// Inline styles
const styles = {
  container: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
    alignItems: "start",
    maxWidth: "900px",
    margin: "0 auto",
  },
  left: {
    display: "grid",
    gridTemplateColumns: "100px 1fr",
    gap: "10px",
  },
  thumbnails: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  thumbnail: {
    width: "80px",
    height: "80px",
    objectFit: "cover",
    cursor: "pointer",
    borderRadius: "4px",
  },
  image: {
    width: "100%",
    borderRadius: "8px",
  },
  info: {
    fontSize: "16px",
    lineHeight: "1.5",
  },
  button: {
    marginTop: "10px",
    padding: "10px 20px",
    fontSize: "16px",
    backgroundColor: "black",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};
