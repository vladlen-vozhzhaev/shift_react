import {useEffect, useState} from "react";

function Counter(){
    const [count, setCount] = useState(0);
    const [count1, setCount1] = useState(0);
    useEffect(()=>{
        console.log('Произошло изменение переменной count', count)
    }, [count])
    function increment(){
        setCount(count + 1);
    }
    function increment1(){
        setCount1(count1 + 1);
    }
    return (
        <div>
            <p>Счётчик {count}</p>
            <button onClick={increment}>+1</button>
            <p>Счётчик {count1}</p>
            <button onClick={increment1}>+1</button>
        </div>
    )
}

export default Counter