import CourseGoal from "./CourseGoal";
import { type courseGoal as cGoal } from "../App";

type courseGoalListsProps = 
{
 goals: cGoal[],
onDeleteGoal: (id: number) => void
}

export default function CourseGoalsList({ goals, onDeleteGoal }: courseGoalListsProps) {  

    return(
         <ul>
              {
                goals.map((goal) => (
                  <li key={goal.id}>
                    <CourseGoal id={goal.id} title={goal.title} onDelete={() => onDeleteGoal(goal.id)}>
                      <p>{goal.children}</p>
                    </CourseGoal>
                  </li>
                )) 
              }
        </ul>
    )

}