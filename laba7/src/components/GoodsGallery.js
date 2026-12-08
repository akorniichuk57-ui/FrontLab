import React from 'react';
import GoodsCard from './GoodsCard';

function GoodsGallery() {
    return (
        <div className="goods-container">
            <h2>Галерея товарів</h2>

            <div className="goods-gallery">

                <GoodsCard
                    image="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
                    name="Навушники"
                    price="2500"
                />

                <GoodsCard
                    image="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
                    name="Наручний годинник"
                    price="1800"
                />

                <GoodsCard
                    image="https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500"
                    name="Фотоапарат"
                    price="12500"
                />

                <GoodsCard
                    image="https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500"
                    name="Смартгодинник"
                    price="3200"
                />

                <GoodsCard
                    image="https://images.unsplash.com/photo-1503602642458-232111445657?w=500"
                    name="Стілець"
                    price="4500"
                />

                <GoodsCard
                    image="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
                    name="Спортивні кросівки"
                    price="2800"
                />

            </div>
        </div>
    );
}

export default GoodsGallery;
