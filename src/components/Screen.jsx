import { useEffect, useState, useContext } from "react";
import PetContext from "../context/petContext";

// import stati pet
import happyMood from "../assets/happy.png";
import normalMood from "../assets/normal.png";
import sadMood from "../assets/sad.png";
import dead from "../assets/dead.png";

// import cloud
import sleepyCloud from "../assets/sleepy-cloud.png";
import hungryCloud from "../assets/hungry-cloud.png";
import boredCloud from "../assets/bored-cloud.png";

// import bottoni
import Buttons from "./Buttons";

export default function Screen() {
  const { hunger, setHunger, fun, setFun, sleep, setSleep } = useContext(PetContext);

  const [life, setLife] = useState("happy");
  const [clouds, setClouds] = useState([]);
  const [petImages, setPetImages] = useState();
  const [lifePercent, setLifePercent] = useState(100);

  // Un unico useEffect per life, clouds e petImages
  useEffect(() => {
    // Determina stato vita
    let newLife = "happy";
    if (hunger === 0 || fun === 0 || sleep === 0) newLife = "dead";
    else if (hunger < 10 && fun < 10 && sleep < 10) newLife = "critical";
    else if (hunger < 15 || fun < 15 || sleep < 15) newLife = "sad";
    else if (hunger < 19 || fun < 19 || sleep < 19) newLife = "normal";

    setLife(newLife);

    // Determina nuvolette
    if (newLife === "dead") setClouds([]);
    else if (newLife === "critical") setClouds([hungryCloud, boredCloud, sleepyCloud]);
    else {
      const newClouds = [];
      if (hunger < 14) newClouds.push(hungryCloud);
      if (fun < 16) newClouds.push(boredCloud);
      if (sleep < 18) newClouds.push(sleepyCloud);
      setClouds(newClouds);
    }

    // Determina immagine pet
    const images = { happy: happyMood, normal: normalMood, sad: sadMood, critical: sadMood, dead: dead };
    setPetImages(images[newLife]);

    // Barra vita
    if (newLife !== "dead") {
      const percent = ((hunger + fun + sleep) / 90) * 100;
      setLifePercent(percent);
    }

  }, [hunger, fun, sleep]);

  // Decrementa valori nel tempo
  useEffect(() => {
    const timer = setInterval(() => {
      setHunger(prev => Math.max(prev - 1, 0));
      setFun(prev => Math.max(prev - 1, 0));
      setSleep(prev => Math.max(prev - 1, 0));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="inner-container">
      <div className={`life-container ${life === "dead" ? "dead" : ""}`}>
        <div className="life-bar-fill" style={{ width: `${lifePercent}%` }}></div>
      </div>

      <div className="pet-wrapper">
        <img src={petImages} alt="virtual pet" />
      </div>

      <div className="cloud">
        {clouds.map((cloud, index) => (
          <img key={index} src={cloud} className={`cloud cloud-${index + 1}`} />
        ))}
      </div>
    </div>
  );
}