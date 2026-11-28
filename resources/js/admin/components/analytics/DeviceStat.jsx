export default function DeviceStat({ icon: Icon, label, value }) {
    return (
        <div className="analytics-device-stat">
            <span className="analytics-device-stat__icon"><Icon size={18} /></span>
            <strong>{value}</strong>
            <small>{label}</small>
        </div>
    );
}
