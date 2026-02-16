import React from "react";
import players from "../players";
import PlayerCard from "./PlayerCard";

const PlayerList = () => {
  return (
    <div
      style={{
        display: "flex",
        gap: "30px",
        justifyContent: "center",
        flexWrap: "wrap",
        padding: "40px"
      }}
    >
      {players.map((player) => (
        <PlayerCard
          key={player.id}
          name={player.name}
          team={player.team}
          nationality={player.nationality}
          jerseyNumber={player.jerseyNumber}
          age={player.age}
          image={player.image}
        />
      ))}
    </div>
  );
};

export default PlayerList;
