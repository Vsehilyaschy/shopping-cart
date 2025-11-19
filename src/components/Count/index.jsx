import { useContext } from 'react';
import { AppContext } from './../Cart';
import './style.scss'

const Count = ({count, id}) => {

    // Деструктурируем объект, доставая из него методы increase(), decrease() и changeValue(), которую объявляли в Cart, чтобы использовать в дальнейшем коде
    const {increase, decrease, changeValue} = useContext(AppContext);

    return (
        <div className="count">
            <div className="count__box">
                <input onChange={(event)=> {changeValue(id, +event.target.value)}} type="number" className="count__input" min="1" max="100" value={count} />
            </div>
            <div className="count__controls">
                <button type="button" className="count__up" onClick={()=>{increase(id)}}>
                    <img src="./img/icons/icon-up.svg" alt="Increase" />
                </button>
                <button type="button" className="count__down" onClick={()=>{decrease(id)}}>
                    <img src="./img/icons/icon-down.svg" alt="Decrease" />
                </button>
            </div>
        </div>
    );
}
 
export default Count;