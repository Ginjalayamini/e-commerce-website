function Roll(props) {
    return (
        <div>
            <h1>Roll Component</h1> 
            
            <p>User Name: {props.User.name}</p>
            <p>User Age: {props.User.age}</p>
            <p>User Dept: {props.User.dept}</p>
        </div>
    );
}   
export default Roll;