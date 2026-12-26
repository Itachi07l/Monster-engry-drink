const mongoose =require("mongoose");

const ExerciseSchema = new mongoose.Schema({
  name: String,
  sets: Number,
  reps: String,
});

const WorkoutSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    unique: true,
  },
  workouts: {
    Chest: [ExerciseSchema],  
    Back: [ExerciseSchema],
    Legs: [ExerciseSchema],
    Shoulders: [ExerciseSchema],
    Arms: [ExerciseSchema],
    Abs: [ExerciseSchema],
  },
}, { timestamps: true });
const Workout = mongoose.model("Workout", WorkoutSchema);

module.exports = Workout;