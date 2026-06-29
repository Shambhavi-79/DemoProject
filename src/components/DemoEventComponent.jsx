import {useState} from 'react';
function DemoEventComponent() {
    const [count, setCount] = useState(0);
    const inc =()=>{
        if(count<10)
            setCount(count+1);
        else
            setCount(1);
    }
    const dec =()=>{
        if(count>1)
            setCount(count-1);
        else
            setCount(10);
    }
    return (
        <div>
            <h1>Demo Event Component</h1>
            <p>Count: {count}</p>
           {/* <button onClick={()=> setCount(count+1)}>Increment</button>
            <button onClick={()=> setCount(count-1)}>Decrement</button>*/}
            <button onClick={inc}>Increment</button>
            <button onClick={dec}>Decrement</button>
        </div>
    );
}

export default DemoEventComponent;