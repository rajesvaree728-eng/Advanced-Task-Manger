export interface Task{
    id:number;
    title:string;
    schedule:string;
    category:string;
    date:string
    status:"Done"|"In Progress"|"Unfinished";
    priority:"High"|"Medium"|"Low";
    progress: number;
}