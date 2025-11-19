import { useContext } from 'react';
import { AppContext } from './../Cart';
import './style.scss';

const Button = ({title, onClick}) => {

    // Деструктурируем объект, доставая из него функцию addProduct(), которую объявляли в Cart, чтобы использовать в дальнейшем коде
    const {addProduct} = useContext(AppContext);

    return (<button className='button' onClick={addProduct}>{title}</button>);
}
 
export default Button;