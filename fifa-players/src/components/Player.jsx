import React from 'react'

function Player({ name, team, nationality, jerseyNumber, age, image }) {
  return (
    <div>
    <div className="card " style={{width:"18rem;"}}>
          <img src={image} className="card-img-top" alt="..."/>
          <div className="card-body" >
            <h5 className="card-title">{name}</h5>
            <div className="card-text">
                <p>Équipe: {team} </p>
                  <p>Nationalité: {nationality} </p>
                  <p>Numéro: {jerseyNumber} </p>
                  <p>Âge: {age} </p>
            </div>
          </div>
    </div>
    </div>
  )
}

// Props par défaut
Player.defaultProps = {
  name: "Nom inconnu",
  team: "Équipe inconnue",
  nationality: "Inconnue",
  jerseyNumber: 0,
  age: 0,
  image: "https://via.placeholder.com/150"
};

export default Player
