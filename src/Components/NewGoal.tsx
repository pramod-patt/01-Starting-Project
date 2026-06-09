import { useRef } from "react";

type NewGoalProps = {
    onAddGoal: (title: string, description: string) => void;
}

export default function NewGoal({ onAddGoal }: NewGoalProps) {
    
        const title= useRef<HTMLInputElement>(null);
        const description = useRef<HTMLInputElement>(null);

    function addGoalHandler(event: React.FormEvent<HTMLFormElement>) {
        // Logic to add a new goal
        event.preventDefault();

       const enteredTitle = title.current!.value;
       const enteredDescription = description.current!.value;
        
        onAddGoal(enteredTitle, enteredDescription);
       
    }
    
    
    return(
        <form onSubmit={addGoalHandler}>
        <p>
            <label htmlFor="title">Goal Title:</label>
            <input type="text" id="title" placeholder="Enter Goal Title" ref={title} /> 
       </p>
        <p>
            <label htmlFor="description">Goal Description:</label>
            <input type="text" id="description" placeholder="Enter Goal Description" ref={description} />
        </p>
        <button type="submit">Add Goal</button>
        </form>

    )};