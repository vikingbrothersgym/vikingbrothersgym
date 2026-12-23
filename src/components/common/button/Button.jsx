import { Link } from 'react-router-dom'
import './Button.css'

export default function Button({
    onClick,
    children,
    target,
    className,
    href
}) {
    return (
        <Link onClick={onClick} to={href} target={target} className={`button bg-third ${className}`}>
            {children}
        </Link>
    )
}