
import CourseGoalsList from "./Components/CourseGoalsList"
import goalsImg from "./assets/goals.jpg"
import Header from "./Components/Header"
import { useState } from "react"
import NewGoal from "./Components/NewGoal"

export type courseGoal = 
{
  title: string, 
  id: number,
  children: string
}

function App() {

  var [goals, setGoals] = useState<courseGoal[]>([])

  function addGoalHandler(title: string, description: string) {

    var newGoals= {
      title: title, 
      id: Math.random(),
      children: description}

    setGoals([...goals, newGoals])
  }

  function deleteGoalHandler(id: number) {
    setGoals(goals.filter((goal) => goal.id !== id))
  }
  
  
  return(
    <main>
      <Header image={{src: goalsImg, alt: "Goals"}}>
        <p>Your Couse goals</p>
      </Header>
      <NewGoal onAddGoal={addGoalHandler} />
      <CourseGoalsList goals={goals} onDeleteGoal={deleteGoalHandler} />
    </main>
   );
}

export default App
