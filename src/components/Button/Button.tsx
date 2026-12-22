type ButtonProps = {
    label?: string,
    onClick?: () => void,
    children?: React.ReactNode
}

const Button = ({label, onClick, children} : ButtonProps) => {

    return (
        <>
        <button onClick={onClick}>
            {label}
            {children}
            </button>
        </>
    );
}

export default Button;