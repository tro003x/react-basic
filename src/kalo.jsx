import { useState } from "react"
import './kalo.css'

export default function Kallu(){
    const [ache, setAche] = useState(1);
    const handleAdd = () => {
       const niggendro=  ache + 1;
        setAche(niggendro);
    }
    const handleRemove = () =>{
        setAche(ache -1)
    }
    return (
        <div className="box">
            <h3>
                Nigendronath Ki Bashay Achen?: {ache}
            </h3>
            <br />
            <button onClick={handleAdd}>Ache</button>
            <button onClick={handleRemove}>Nai</button>
        </div>
    )
}