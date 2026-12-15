import { CheckCircle, Clock, ListTodo } from "lucide-react";
import "./summarytask.css"
interface SummaryTaskProps{
    title:string;
    value:string;
    color:string;
    description:string;
}
const SummaryTask=({
    title,value,color,description,
}:SummaryTaskProps)=>{
    const getIcon =()=>{
        if(title=== "Total Tasks"){
            return <ListTodo size={20}/>
        }
        if(title ==="Completed Tasks"){
            return <CheckCircle size={20}/>
        }
        return <Clock size={20}/>
    }
    return (
        <div className="summary-card">
            <div className="summary-card-header">
            <p>{title}</p>
             <div className="summary-icon" style={{backgroundColor:color}}>{getIcon()}
                </div>
            </div>
            <h2 className="summary-value">{value}</h2>
            <p className="summary-description">{description}</p>
        </div>
    )
}
export default SummaryTask;