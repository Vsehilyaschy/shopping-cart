import { useContext } from 'react';
import { AppContext } from './../Cart';

const ButtonDelete = ({id}) => {

    // Деструктурируем объект, доставая из него фукнцию deleteProduct(), которую объявляли в Cart, чтобы использовать в дальнейшем коде
    const {deleteProduct} = useContext(AppContext);

    return (
        <button type="button" onClick={()=>{deleteProduct(id)}}>
            <img src="./img/icons/cross.svg" alt="Delete" />
        </button>
    );
}
 
export default ButtonDelete;