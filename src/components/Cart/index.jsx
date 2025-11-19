import { useEffect, useState, createContext } from 'react';
import CartFooter from '../CartFooter';
import CartHeader from '../CartHeader';
import Product from './../Product';
import Button from './../Button';
import {serverPath} from './../../helpers/variables';

// Экспортируем createContext, чтобы впоследствие использовать в других компонентах
export const AppContext = createContext(null);

const Cart = () => {

    // Данные товаров в состоянии компонента
    const [cart, setCart] = useState(null);

    // Состояние для общей цены и общей стоимости
    const [total, setTotal] = useState(null);

    // Состояние, которое играет роль флага. Если оно меняется, срабатывает useEffect() для получения данных с JSON сервера
    const [fetchData, setFetchData] = useState(true);

    // Получение данных с JSON сервера
    useEffect(() => {
        fetch(serverPath + 'products').then((res) => res.json()).then((data) => {
            setCart(data);
        })
    }, [fetchData])

    // При изменении состояния товаров - cart, у нас также будет изменяться состояние для посчёта общего количества - total
    useEffect(() => {

        // Мы расчитываем состояние total, если есть корзина (cart)
        if (cart) {
            setTotal({
                price: cart.reduce((prev, current) => prev + current.priceTotal, 0),
                count: cart.reduce((prev, current) => prev + current.count, 0)
            })
        }
    }, [cart])


    // Функция удаления продукта
    const deleteProduct = (id) => {

        // Изменение состояния
        // setCart((cart) => cart.filter((product)=> id !== product.id))

        // fetch-запрос на удаление товара из данных
        fetch(serverPath + 'products/' + id, {
            method: 'DELETE'
        }).then((res) => {

            // Изменение флага у состояния fetchData для получения данных с JSON сервера
            res.ok && setFetchData((value) => !value);
        });
    }

    // Функция для увеличения счётчика
    const increase = (id) => {

        // Нашли продукт. Теперь в product содержится объект товара, количество которого мы намерены изменить
        const product = cart.find(product => id === product.id)

        // Создали объект, который его описывает, но изменили нужные значения
        const data = {
            ...product,
            count: product.count + 1,
            priceTotal: (product.count + 1) * product.price
        }
        
        // fetch-запрос для обращения к нужному товару по id и обновлению данных
        fetch(serverPath + 'products/' + id, {
            method: 'PUT',
            headers: {'Content-Type': 'application/json'},
            
            // Отправили объект, описывающий товар, в виде JSON-строки
            body: JSON.stringify(data)
        }).then((res) => {

            // Изменение флага у состояния fetchData для получения данных с JSON сервера
            res.ok && setFetchData((value) => !value);
        });
    }

    // Функция для уменьшения счётчика
    const decrease = (id) => {
        
        // Нашли продукт. Теперь в product содержится объект товара, количество которого мы намерены изменить
        const product = cart.find(product => id === product.id)
        
        // Посчитали новое количество. Сделали условие, чтобы текущее значение не было меньше 1
        const newCount = product.count - 1 > 1 ? product.count - 1 : 1;
        
        // Создали объект, который его описывает, но изменили нужные значения
        const data = {
            ...product,
            count: newCount,
            priceTotal: newCount * product.price
        }
        
        // fetch-запрос для обращения к нужному товару по id и обновлению данных
        fetch(serverPath + 'products/' + id, {
            method: 'PUT',
            headers: {'Content-Type': 'application/json'},
            
            // Отправили объект, описывающий товар, в виде JSON-строки
            body: JSON.stringify(data)
        }).then((res) => {
        
            // Изменение флага у состояния fetchData для получения данных с JSON сервера
            res.ok && setFetchData((value) => !value);
        });
    }


    // Функция изменяет количество товара для конкретного продукта, идентифицируемого по введённому ID
    const changeValue = (id, value) => {

        // Нашли товар с нужным id
        const product = cart.find(product => id === product.id)

        // Создали объект, который его описывает, но изменили нужные значения
        const data = {
            ...product,
            count: value,
            priceTotal: value * product.price
        }
        
        // fetch-запрос для обращения к нужному товару по id и обновлению данных
        fetch(serverPath + 'products/' + id, {
            method: 'PUT',
            headers: {'Content-Type': 'application/json'},
            
            // Отправили объект, описывающий товар, в виде JSON-строки
            body: JSON.stringify(data)
        }).then((res) => {

            // Изменение флага у состояния fetchData для получения данных с JSON сервера
            res.ok && setFetchData((value) => !value);
        });
    }

    // Функция добавляет случайный продукт
    const addProduct = () => {

        // Массив со случайными картинками
        const images = ['macbook.jpg', 'apple-watch.jpg', 'mac-pro.jpg'];

        // Массив со случайными названиями
        const titles = ['Apple MacBook Air 13', 'Apple Watch', 'Mac Pro'];

        // Массив со случайными ценами
        const prices = [110000, 29000, 190000];

        // Функция для возвращения случайного значения из массива
        const randomValue = (array) => {
            return array[Math.floor((Math.random() * array.length))];
        }

        // Случайная цена
        const price = randomValue(prices);


        // Новый случайный объект с товаром
        const data = {
            "img": randomValue(images),
            "title": randomValue(titles),
            "count": 1,
            "price": price,
            "priceTotal": price
        }

        // fetch-запрос для создания нового случайного товара
        fetch(serverPath + 'products/', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            
            // Отправили объект, описывающий товар, в виде JSON-строки
            body: JSON.stringify(data)
        }).then((res) => {

            // Изменение флага у состояния fetchData для получения данных с JSON сервера
            res.ok && setFetchData((value) => !value);
        });
    }

    // Функция генерирует JSX-разметку с компонентами продуктов на основе корзины (cart), которая у нас есть и возвращать эту сгенерированную разметку
    const products = () => {

        // Массив из элементов компонентов Product
        return cart.map((product) => {
            return (
                <Product product={product} key={product.id} changeValue={changeValue} />
            );
        })
    }

    return (
        <AppContext.Provider value={{deleteProduct, increase, decrease, changeValue, addProduct}}>
            <section className="cart">

                <CartHeader />

                {/* Будем отображать продукты (product), когда есть корзина (cart) */}
                {cart && products()}

                {/* Будем отображать CartFooter, когда есть total */}
                {total && <CartFooter total={total} />}
            </section>

            {/* Обёртка для кнопки */}
            <section className="button-wrapper">

                {/* Кнопка для добавления случайного продукта */}
                <Button title='Add product' />
            </section>
        </AppContext.Provider>
    );
}
 
export default Cart;