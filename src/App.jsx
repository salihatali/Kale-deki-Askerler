import "./styles.css";

import { useState } from "react";
import Enemy from "./components/Enemy";
import Button from "./components/Button";
import runGame from "./utilities/runGame";
import initialEnemyData from "./data/initialEnemyData";

export default function App() {
  const [gameRunning, setGameRunning] = useState(false);
  const [enemiesData, setEnemiesData] = useState(initialEnemyData);

  runGame(gameRunning, setEnemiesData);

  return (
    <div className="wrapper">
      <div className="meadow-container">
        <div className="castle-container">
        <Enemy
        currentImage={enemiesData[0].currentImage}
        position={enemiesData[0].position}
        orientation={enemiesData[0].orientation}
        />
        <Enemy
        currentImage={enemiesData[1].currentImage}
        position={enemiesData[1].position}
        orientation={enemiesData[1].orientation}
        />
        <Enemy
        currentImage={enemiesData[2].currentImage}
        position={enemiesData[2].position}
        orientation={enemiesData[2].orientation}
        />
        </div>
      </div>

      <Button stateProps={{ gameRunning, setGameRunning }} />
    </div>
  );
}
