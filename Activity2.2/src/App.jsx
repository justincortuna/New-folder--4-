import { useState } from "react";
import WorkoutForm from "./WorkoutForm";
import BurnSummary from "./BurnSummary";

function App() {
  const [exercise, setExercise] = useState("");
  const [duration, setDuration] = useState("");
  const [caloriesPerMinute, setCaloriesPerMinute] = useState("");

  const clearLog = () => {
    setExercise("");
    setDuration("");
    setCaloriesPerMinute("");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-6 text-gray-800">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-blue-600">Workout Details</h1>
        <p className="text-gray-500">Keep track of your fitness progress</p>
      </header>

      <main className="w-full max-w-md space-y-6">
        <WorkoutForm
          exercise={exercise}
          duration={duration}
          caloriesPerMinute={caloriesPerMinute}
          setExercise={setExercise}
          setDuration={setDuration}
          setCaloriesPerMinute={setCaloriesPerMinute}
          clearLog={clearLog}
        />

        <BurnSummary
          exercise={exercise}
          duration={duration}
          caloriesPerMinute={caloriesPerMinute}
        />
      </main>
    </div>
  );
}

export default App;