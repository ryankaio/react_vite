import { useState } from "react";

export default function Contador(){
    const [count, setCount] = useState(0);

    const aumentar = () => setCount(contador +1)
    return (
        <div>
            <p>Voçê clicou {count} vezes</p>
            <button onClick={() => setCount(count + 1)}>+1</button>
            <button onClick={() => setCount(count -1)}>-1</button>
            <button onClick={() => setCount( 0)}>zerar</button>
        </div>
    )
}