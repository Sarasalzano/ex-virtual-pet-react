import { useState } from "react";
import PetContext from "../context/petContext";
import Screen from "./Screen";
import Buttons from "./Buttons";

export default function Console(){
const [hunger, setHunger] = useState(30);
const [fun, setFun] = useState(30);
const [sleep, setSleep] = useState(30);

    return(
        <PetContext.Provider value={{ hunger, setHunger, fun, setFun, sleep, setSleep }}>
        <div className="bg-container">
            <div className="main-container">
                <Screen />
                <Buttons />
            </div>
        </div>
        </PetContext.Provider>
    );
}