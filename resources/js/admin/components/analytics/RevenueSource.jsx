export default function RevenueSource({ icon: Icon, label, detail, value }) {
    return (
        <div className="analytics-source">
            <span className="analytics-source__icon"><Icon size={17} /></span>
            <span className="analytics-source__copy"><strong>{label}</strong><small>{detail}</small></span>
            <span className="analytics-source__tag">{value}</span>
        </div>
    );
}
