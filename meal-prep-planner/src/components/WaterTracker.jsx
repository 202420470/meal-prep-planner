// WaterTracker shows glassesTarget icons for the currently selected day.
// Clicking a glass sets the consumed count to that glass's position
// (click the 5th glass -> 5 consumed), which fills every glass up to
// it. Clicking the last filled glass again empties it by one.

function WaterTracker({ dayWater, onSetGlasses }) {
  const { glassesTarget, glassesConsumed } = dayWater;

  const handleGlassClick = (index) => {
    const clickedPosition = index + 1;
    if (clickedPosition === glassesConsumed) {
      // Clicking the last filled glass empties it
      onSetGlasses(glassesConsumed - 1);
    } else {
      onSetGlasses(clickedPosition);
    }
  };

  return (
    <div className="water-tracker">
      <div className="water-tracker__header">
        <h3>Water Intake</h3>
        <span className="water-tracker__count">
          {glassesConsumed} / {glassesTarget} glasses
        </span>
      </div>

      <div className="water-tracker__glasses">
        {Array.from({ length: glassesTarget }).map((_, index) => {
          const filled = index < glassesConsumed;
          return (
            <button
              key={index}
              className={`water-glass ${filled ? "water-glass--filled" : ""}`}
              onClick={() => handleGlassClick(index)}
              aria-label={`Glass ${index + 1}`}
              title={`Glass ${index + 1}`}
            >
              💧
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default WaterTracker;
