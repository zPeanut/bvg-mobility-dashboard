import expressBusUrl from "../../assets/icons/logo-expressbus.svg";


interface expressBusIconProps {
    className?: string;
}

export default function ExpressBusIcon({ className = ""}: expressBusIconProps) {
    return (
        <img src={expressBusUrl} className = {`expressbus-icon ${className}`} alt = "" draggable={false}/>
    );
}