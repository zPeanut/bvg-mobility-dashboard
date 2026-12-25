import metroBusUrl from "../../assets/icons/logo-metro.svg";


interface metroBusIconProps {
    className?: string;
}

export default function MetroBusIcon({ className = ""}: metroBusIconProps) {
    return (
        <img src={metroBusUrl} className = {`metrobus-icon ${className}`} alt = "" draggable={false}/>
    );
}