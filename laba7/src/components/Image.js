import React, { useState } from 'react';

function Image() {
    const [visible, setVisible] = useState(true);
    const [imageWidth, setImageWidth] = useState(600);

    return (
        <div>
            <div id="imageContainer">
                {visible && (
                    <a href="https://kyivcity.gov.ua/" target="_blank" rel="noreferrer">
                        <img
                            id="cityImage"
                            src="/Kyiv.jpg"
                            alt="Київ"
                            style={{ width: imageWidth + 'px' }}
                        />
                    </a>
                )}
            </div>

            <div className="image-buttons">
                <button
                    onClick={() => {
                        setVisible(true);
                        setImageWidth(600);
                    }}
                    disabled={visible}
                >
                    Додати зображення
                </button>

                <button
                    onClick={() => setImageWidth(imageWidth + 100)}
                    disabled={!visible}
                >
                    Збільшити
                </button>

                <button
                    onClick={() => setImageWidth(Math.max(100, imageWidth - 100))}
                    disabled={!visible || imageWidth <= 100}
                >
                    Зменшити
                </button>

                <button
                    onClick={() => setVisible(false)}
                    disabled={!visible}
                >
                    Видалити зображення
                </button>
            </div>
        </div>
    );
}

export default Image;
