import ButtonDelete from './../ButtonDelete';
import Count from './../Count';
import priceFormatter from './../../utils/priceFormatter';
import './style.scss'

const Product = ({product}) => {

    // Деструктурировали объект product
    const {img, title, priceTotal, count, id} = product;

    return (
        <section className="product">
            <div className="product__img"><img src={`./img/products/${img}`} alt={title} /></div>
            <div className="product__title">{title}</div>
            <div className="product__count">

                {/* Подключение счётчика */}
                <Count count={count} id={id} />

            </div>
            <div className="product__price">{priceFormatter.format(priceTotal)} руб.</div>
            <div className="product__controls">

                {/* Подключение кнопки Delete */}
                <ButtonDelete id={id} />
            </div>
        </section>
    );
}
 
export default Product;