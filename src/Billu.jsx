import { useState } from "react"

export default function Meaw (){
    const [mew, setMew] = useState (10);
    const handleAdd = () => {
       const bilaiDake=  mew + 1;
        setMew(bilaiDake);
    }
    const handleRemove = () =>{
        setMew(mew -1)
    }
    const mewmew = {
        border: '2px solid purple',
        margin: '15px',
        padding: '15px',
        borderRadius: '15px',
    }
    return (
        <div style= {mewmew}>
            <h3>Bilai Bole {mew}</h3>
            <button onClick={handleAdd}>More Mew</button>
            <button onClick={handleRemove}>Less Mew</button>
        </div>
    )
}