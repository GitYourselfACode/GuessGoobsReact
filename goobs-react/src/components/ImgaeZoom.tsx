import React, { ImgHTMLAttributes, useState } from "react";
import "../App.css";

interface ImageZoomProps {
    src: string;
    alt: string;
    description: string;
}

function ImageZoom({ src, alt, description }: ImageZoomProps) {
    const [isZoomed, setIsZoomed] = useState<boolean>(false);

    return (
        <>
            <div className="photo-container">
                <img src={src}
                    alt={alt}
                    className="thumbnail"
                    onClick={() =>
                        setIsZoomed(true)
                    } />

                <div className="photo-info">
                    <p>{description}</p>
                </div>
            </div>

            {
                isZoomed && (
                    <div
                        className="lightbox"
                        onClick={() => setIsZoomed(false)
                        }>
                        <img
                            src={src}
                            alt={alt}
                            className="zoomed-image"
                        />
                    </div>
                )
            }

        </>
    );
}

export default ImageZoom;