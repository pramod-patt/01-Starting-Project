
import { type ReactNode } from "react";

type CourseGoalProps = {
  id: number;
  title: string;
  children: ReactNode;
  onDelete: (id: number) => void;
}


export default function CourseGoal({title, children, id, onDelete}: CourseGoalProps) {
  return (
   <article>
   <div>
           <h2>{title}</h2>
           {children}
            <button onClick={ () =>  onDelete(id)}>Delete</button>
   </div>
   </article>
    );
}