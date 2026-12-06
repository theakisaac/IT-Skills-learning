import { useState } from "React";


export const Counter = () => {
const [count, setCount] = useState(0);

const handleClick = () => {
    setCount(count + 1);
}
    return (
        <div>
            <p>Count: {count}</p>
            <button onClick={handleClick}>Click here</button>
        </div>
    )
}