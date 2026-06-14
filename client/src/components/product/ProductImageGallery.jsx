import { useState } from 'react'

function ProductImageGallery({ images, productName }) {
    const [selectedImage, setSelectedImage] = useState(0)

    return (
        <div>
            <div className="bg-warm-white border border-border rounded-lg overflow-hidden mb-4">
                <img
                    src={images?.[selectedImage] || images?.[0]}
                    alt={productName}
                    className="w-full h-[500px] object-cover"
                />
            </div>
            {images && images.length > 1 && (
                <div className="flex gap-3">
                    {images.map((img, index) => (
                        <button
                            key={index}
                            onClick={() => setSelectedImage(index)}
                            className={`w-20 h-20 border-2 rounded-lg overflow-hidden ${selectedImage === index ? 'border-gold' : 'border-border'
                                }`}
                        >
                            <img src={img} alt={`${productName} view ${index + 1}`} className="w-full h-full object-cover" />
                        </button>
                    ))}
                </div>
            )}
        </div>
    )
}

export default ProductImageGallery