function WorkoutForm({
  exercise,
  duration,
  caloriesPerMinute,
  setExercise,
  setDuration,
  setCaloriesPerMinute,
  clearLog
}) {
  const inputStyle = "w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-400 outline-none";

  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
      <h2 className="text-lg font-semibold mb-4 border-b pb-2 text-gray-700">Add Workout</h2>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Exercise name</label>
          <input
            className={inputStyle}
            type="text"
            placeholder="e.g. Running,Cycling"
            value={exercise}
            onChange={(e) => setExercise(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Duration(Minutes)</label>
            <input
              className={inputStyle}
              type="number"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Calories per Minutes</label>
            <input
              className={inputStyle}
              type="number"
              value={caloriesPerMinute}
              onChange={(e) => setCaloriesPerMinute(e.target.value)}
            />
          </div>
        </div>

        <button 
          onClick={clearLog}
          className="w-full bg-gray-100 hover:bg-gray-200 text-gray-600 font-medium py-2 rounded transition"
        >
          Clear log
        </button>
      </div>
    </div>
  );
}

export default WorkoutForm;