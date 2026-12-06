export const Student = (props) => {


    return(

        <>
        <p>Name: {props.name}
        </p>
        <p>Age: {props.age}</p>
        <p>Is he a Student? {props.isStudent ? "Yes" : "No"}
        </p>
</>
    );
}