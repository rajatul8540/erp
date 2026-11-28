export default function ActivityMetric({ icon: Icon, label, value, change, variant }) {
    return (
        <div className="analytics-activity-metric">
            <div className="analytics-activity-metric__heading"><span>{label}</span><Icon size={18} /></div>
            <strong>{value}</strong>
            <small>↑ {change} from previous period</small>
            <svg className={`analytics-sparkline analytics-sparkline--${variant}`} viewBox="0 0 220 70" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0 58 C15 57 21 42 35 47 S55 62 70 43 S88 18 101 36 S118 53 131 28 S153 11 163 32 S180 56 192 35 S208 24 220 31" />
            </svg>
        </div>
    );
}
