import React from 'react';

function TalentCard({ talent }) {
    return (
        <div className="talent-card">
            <h2>{talent.name}</h2>
            <p>{talent.description}</p>
            <img src={talent.image} alt={talent.name} />
        </div>
    );
}

export default TalentCard;