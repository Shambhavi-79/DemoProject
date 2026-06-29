import  {useState} from "react";

function Calc() {
    const [num1, setNum1] = useState(0);
    const [num2, setNum2] = useState(0);
    const [result, setResult] = useState(0);
    const add = () => {
        setResult(parseInt(num1) + parseInt(num2));
    }
     const diff = () => {
        setResult(parseInt(num1) - parseInt(num2));
    }
     const product = () => {
        setResult(parseInt(num1) * parseInt(num2));
    }
     const quotient = () => {
        setResult(parseInt(num1) / parseInt(num2));
    }
    return (
        <div>
            <table>
            <tr><td>Calc</td></tr>
            <tr>
                <td>
                    <input type="text" placeholder="Enter a number" value={num1} onChange={(e) => setNum1(e.target.value)}/>
                </td>
            </tr>

            <tr>
                <td>
                    <input type="text" placeholder="Enter second number" value={num2} onChange={(e) => setNum2(e.target.value)}/>
                </td>
            </tr>
            <tr>
                <td>
                    <input type="text" placeholder="Result" disabled value={result}/>
                </td>
            </tr>
            <tr>
                <td>
                    <input type="button" value="Add" onClick={add}/>
                     <input type="button" value="Diff" onClick={diff}/>
                      <input type="button" value="Multiple" onClick={product}/>
                       <input type="button" value="Quotient" onClick={quotient}/>
                </td>
            </tr>
            </table>
        </div>
    )
}

export default Calc;    