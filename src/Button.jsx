export const Button = () => {

    const handleClick2 = (name) => {
        alert(`Dear ${name}, Your Registration is Successful! 🎉`)
    }
    return (
<>

<button onClick={() => handleClick2("Isaac")}>Sign up</button>

</>
    );
}