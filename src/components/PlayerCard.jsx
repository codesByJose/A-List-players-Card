import React from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";

function PlayerCard({ name, team, nationality, jerseyNumber, age, image }) {
  return (
    <Card
      style={{
        width: "300px",
        borderRadius: "20px",
        overflow: "hidden",
        boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
        border: "none",
        margin: "20px"
      }}
    >
      {/* IMAGE SECTION */}
      <div style={{ position: "relative" }}>
        <Card.Img
          variant="top"
          src={image}
          style={{
            width: "100%",
            height: "350px",
            objectFit: "cover"
          }}
        />

        {/* Jersey Number Circle */}
        <div
          style={{
            position: "absolute",
            top: "20px",
            right: "20px",
            backgroundColor: "#2e8b57",
            color: "white",
            width: "60px",
            height: "60px",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "22px",
            fontWeight: "bold"
          }}
        >
          {jerseyNumber}
        </div>

        {/* Name Overlay */}
        <div
          style={{
            position: "absolute",
            bottom: "20px",
            left: "20px",
            color: "black",
            fontSize: "26px",
            fontWeight: "bold",
            letterSpacing: "1px"
          }}
        >
          {name?.toUpperCase()}
        </div>
      </div>

      {/* INFO SECTION */}
      <Card.Body style={{ padding: "20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div>
            <p style={{ color: "gray", marginBottom: "5px" }}>AGE</p>
            <h4 style={{ margin: 0 }}>{age}</h4>
          </div>

          <div>
            <p style={{ color: "gray", marginBottom: "5px" }}>NATION</p>
            <h4 style={{ margin: 0 }}>{nationality}</h4>
          </div>
        </div>

        <hr />

        <p style={{ marginBottom: "20px" }}>● {team}</p>

        <Button
          style={{
            width: "100%",
            backgroundColor: "#2e8b57",
            border: "none",
            padding: "12px",
            borderRadius: "12px",
            fontWeight: "bold"
          }}
        >
          VIEW PROFILE
        </Button>
      </Card.Body>
    </Card>
  );
}

export default PlayerCard;
