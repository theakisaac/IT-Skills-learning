function Button({ children, onClick, className="" }) {


    return (

        <button onClick={onClick}
        type="button"
        className={`bg-primary text-xs text-secondary hover:text-cyan-700 hover:bg-cyan-200 rounded-md px-4 py-2 ${className}`}>
{children}
        </button>
    )
}

export default Button;