import PetContext from "../context/petContext";
import { useContext } from "react";
//import immagini
import lollies from "../assets/lollies.png";
import notes from "../assets/notes.png";
import sleep from "../assets/sleep.png";


export default function Buttons(){
const { setHunger, setFun, setSleep } = useContext(PetContext);   

    return(
        <div className="btn-wrapper">
            {/* bottone eat */}
            <div className="btn-row">
                <div className="btn-col">
                    <img src={lollies} alt="lollies" />
                </div>
                <div onClick={() => setHunger(prev => Math.min(prev + 5, 30))} className="btn-col">
                    <div className="btn eat"></div>
                </div>
            </div>
            {/* bottone divertimento */}
            <div className="btn-row">
                <div className="btn-col">
                    <img src={notes} alt="notes" />
                </div>
                <div onClick={() => setFun(prev => Math.min(prev + 5, 30))} className="btn-col">
                    <div className="btn dance"></div>
                </div>
            </div>
            {/* sleep sonno */}
            <div className="btn-row">
                <div className="btn-col">
                    <img src={sleep} alt="sleep" />
                </div>
                <div onClick={() => setSleep(prev => Math.min(prev + 5, 30))} className="btn-col">
                    <div className="btn sleep"></div>
                </div>
            </div>
        </div>
    );
}