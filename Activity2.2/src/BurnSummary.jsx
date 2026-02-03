function BurnSummary({ exercise, duration, caloriesPerMinute }) {
  // Ensure we are multiplying numbers, not strings
  const totalBurn = (Number(duration) * Number(caloriesPerMinute)) || 0;

  return (
    <div className="bg-blue-600 text-white p-6 rounded-lg shadow-lg">
      <h2 className="text-sm uppercase tracking-wide font-semibold opacity-80">Workout summary</h2>
      
      <div className="mt-4">
        <p className="text-xs">total Burn</p>
        <p className="text-xl font-bold capitalize">
          {exercise || "---"}
        </p>
      </div>

      <div className="mt-6 flex justify-between items-end">
        <div>
          <p className="text-xs italic opacity-80">Estimated Burn</p>
          <p className="text-4xl font-extrabold">{totalBurn.toLocaleString()}</p>
        </div>
        <span className="text-lg font-medium">Calories</span>
      </div>
    </div>
  );
}

export default BurnSummary;