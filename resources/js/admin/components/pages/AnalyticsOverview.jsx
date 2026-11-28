import { useMemo, useState } from 'react';
import {
    ArrowDownRight,
    ArrowUpRight,
    BriefcaseBusiness,
    CircleDollarSign,
    Download,
    Laptop,
    Mail,
    MonitorSmartphone,
    MousePointer2,
    Search,
    Smartphone,
    Tablet,
    Users,
} from 'lucide-react';
import Button from '../Button.jsx';
import FilterSelect from '../common/FilterSelect.jsx';
import SearchInput from '../common/SearchInput.jsx';
import Table from '../Table.jsx';
import ActivityMetric from '../analytics/ActivityMetric.jsx';
import DeviceStat from '../analytics/DeviceStat.jsx';
import RevenueSource from '../analytics/RevenueSource.jsx';

const reportingPeriods = [
    { value: '7-days', label: 'Last 7 days' },
    { value: '30-days', label: 'Last 30 days' },
    { value: '90-days', label: 'Last 90 days' },
];

const dashboardData = {
    '7-days': {
        revenue: '$12,480', revenueChange: 8.5,
        users: '1,284', usersChange: 5.6, orders: '342', ordersChange: 3.2,
        conversion: '3.8%', conversionChange: 0.4, expense: '$2,140', sessions: '4,512',
        deviceTotal: '72%', devices: ['450', '300', '250'],
        sources: ['48%', '32%', '20%'],
        bars: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    },
    '30-days': {
        revenue: '$51,820', revenueChange: 12.4,
        users: '5,906', usersChange: 8.1, orders: '1,428', ordersChange: 6.7,
        conversion: '4.2%', conversionChange: 0.4, expense: '$8,360', sessions: '18,640',
        deviceTotal: '76%', devices: ['1,940', '1,120', '860'],
        sources: ['52%', '29%', '19%'],
        bars: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    },
    '90-days': {
        revenue: '$143,250', revenueChange: 16.8,
        users: '16,480', usersChange: 11.3, orders: '4,096', ordersChange: 9.5,
        conversion: '4.6%', conversionChange: 0.4, expense: '$24,870', sessions: '56,210',
        deviceTotal: '74%', devices: ['5,740', '3,280', '2,610'],
        sources: ['49%', '31%', '20%'],
        bars: ['Month 1', 'Month 2', 'Month 3'],
    },
};

const recentActivity = [
    { id: 1, name: 'Olivia Martin', email: 'olivia.martin@example.com', action: 'Purchased Solar Kit', amount: '$1,249', date: 'Today, 10:42 AM', status: 'Completed' },
    { id: 2, name: 'Liam Johnson', email: 'liam.johnson@example.com', action: 'Requested a quote', amount: '$840', date: 'Today, 9:18 AM', status: 'Pending' },
    { id: 3, name: 'Ava Thompson', email: 'ava.thompson@example.com', action: 'Purchased Panel Set', amount: '$2,180', date: 'Yesterday, 4:35 PM', status: 'Completed' },
    { id: 4, name: 'Noah Williams', email: 'noah.williams@example.com', action: 'Started a subscription', amount: '$89', date: 'Yesterday, 1:06 PM', status: 'Completed' },
    { id: 5, name: 'Emma Davis', email: 'emma.davis@example.com', action: 'Requested a quote', amount: '$1,540', date: 'Nov 25, 11:22 AM', status: 'Pending' },
];

const activityColumns = [
    { key: 'customer', label: 'Customer' },
    { key: 'activity', label: 'Activity' },
    { key: 'date', label: 'Date' },
    { key: 'amount', label: 'Amount' },
    { key: 'status', label: 'Status' },
];

const statusOptions = [
    { value: 'all', label: 'All statuses' },
    { value: 'Completed', label: 'Completed' },
    { value: 'Pending', label: 'Pending' },
];

function MetricCard({ icon: Icon, label, value, change }) {
    const isPositive = change >= 0;
    const ChangeIcon = isPositive ? ArrowUpRight : ArrowDownRight;
    const signedChange = `${isPositive ? '+' : '-'}${Math.abs(change).toFixed(1)}%`;

    return (
        <section className="analytics-metric-card">
            <div className="analytics-metric-card__top">
                <span className="analytics-metric-card__label">{label}</span>
                <span className="analytics-metric-card__icon"><Icon size={18} aria-hidden="true" /></span>
            </div>
            <strong className="analytics-metric-card__value">{value}</strong>
            <span className={`analytics-metric-card__change ${isPositive ? 'analytics-metric-card__change--positive' : 'analytics-metric-card__change--negative'}`}>
                <ChangeIcon size={15} aria-hidden="true" /> {signedChange} <span>vs previous period</span>
            </span>
        </section>
    );
}

function exportReport(data, period) {
    const rows = [
        ['Metric', 'Value'],
        ['Reporting period', period],
        ['Revenue', data.revenue],
        ['Active customers', data.users],
        ['Orders', data.orders],
        ['Conversion rate', data.conversion],
        ['Expenses', data.expense],
        ['Sessions', data.sessions],
    ];
    const csv = rows.map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(',')).join('\n');
    const file = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const fileUrl = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = fileUrl;
    link.download = `dashboard-${period}.csv`;
    link.click();
    URL.revokeObjectURL(fileUrl);
}

export default function AnalyticsOverview() {
    const [reportingPeriod, setReportingPeriod] = useState('30-days');
    const [activitySearch, setActivitySearch] = useState('');
    const [activityStatus, setActivityStatus] = useState('all');
    const data = dashboardData[reportingPeriod];

    const filteredActivity = useMemo(() => recentActivity.filter((activity) => {
        const matchesSearch = `${activity.name} ${activity.email} ${activity.action}`.toLowerCase().includes(activitySearch.trim().toLowerCase());
        const matchesStatus = activityStatus === 'all' || activity.status === activityStatus;

        return matchesSearch && matchesStatus;
    }), [activitySearch, activityStatus]);

    return (
        <div className="analytics-overview">
            <div className="analytics-toolbar">
                <div className="analytics-toolbar__title">
                    <h1>Analytics</h1>
                    <p>Overview of your store performance</p>
                </div>
                <div className="analytics-toolbar__actions">
                    <FilterSelect
                        aria-label="Reporting period"
                        options={reportingPeriods}
                        value={reportingPeriod}
                        onChange={(event) => setReportingPeriod(event.target.value)}
                    />
                    <Button type="button" onClick={() => exportReport(data, reportingPeriod)}><Download size={16} /> Export report</Button>
                </div>
            </div>

            <div className="analytics-metrics-grid">
                <MetricCard icon={CircleDollarSign} label="Total revenue" value={data.revenue} change={data.revenueChange} />
                <MetricCard icon={Users} label="Active customers" value={data.users} change={data.usersChange} />
                <MetricCard icon={BriefcaseBusiness} label="Orders" value={data.orders} change={data.ordersChange} />
                <MetricCard icon={MousePointer2} label="Conversion rate" value={data.conversion} change={data.conversionChange} />
            </div>

            <div className="analytics-grid">
                <section className="analytics-card analytics-card--revenue">
                    <div className="analytics-card__heading">
                        <div><span className="analytics-card__label">Revenue trend</span><span className="analytics-card__subtle">By {reportingPeriod === '7-days' ? 'day' : reportingPeriod === '30-days' ? 'week' : 'month'}</span></div>
                        <span className="analytics-chart-legend"><span /> Revenue</span>
                    </div>
                    <div className={`analytics-bar-chart analytics-bar-chart--${reportingPeriod}`} role="img" aria-label={`Revenue trend for the ${reportingPeriod.replace('-', ' ')}`}>
                        {data.bars.map((label, index) => (
                            <div className="analytics-bar-chart__item" key={label}>
                                <span className={`analytics-bar-chart__bar analytics-bar-chart__bar--${index + 1}`} />
                                <small>{label}</small>
                            </div>
                        ))}
                    </div>
                    <div className="analytics-revenue-sources">
                        <RevenueSource icon={BriefcaseBusiness} label="Direct sales" detail="Revenue channel" value={data.sources[0]} />
                        <RevenueSource icon={Search} label="Organic search" detail="Traffic source" value={data.sources[1]} />
                        <RevenueSource icon={Mail} label="Email campaigns" detail="Campaign source" value={data.sources[2]} />
                    </div>
                </section>

                <section className="analytics-card analytics-card--devices">
                    <div className="analytics-card__heading"><div><span className="analytics-card__label">Traffic by device</span><span className="analytics-card__subtle">Share of total sessions</span></div><span className="analytics-card__icon"><MonitorSmartphone size={19} /></span></div>
                    <div className="analytics-device-total"><strong>{data.deviceTotal}</strong><span>mobile traffic</span></div>
                    <div className="analytics-segmented-bar" role="img" aria-label="Mobile 45%, tablet 30%, desktop 25%"><span /><span /><span /></div>
                    <div className="analytics-device-legend"><span>Mobile 45%</span><span>Tablet 30%</span><span>Desktop 25%</span></div>
                    <div className="analytics-device-breakdown">
                        <DeviceStat icon={Smartphone} label="Mobile" value={data.devices[0]} />
                        <DeviceStat icon={Tablet} label="Tablet" value={data.devices[1]} />
                        <DeviceStat icon={Laptop} label="Desktop" value={data.devices[2]} />
                    </div>
                </section>

                <section className="analytics-card analytics-card--summary">
                    <span className="analytics-card__label">Expenses</span>
                    <div className="analytics-summary-value">{data.expense}</div>
                    <span className="analytics-card__subtle">for selected reporting period</span>
                </section>

                <section className="analytics-card analytics-card--summary">
                    <span className="analytics-card__label">Total sessions</span>
                    <div className="analytics-summary-value">{data.sessions}</div>
                    <span className="analytics-card__subtle">visits across all devices</span>
                </section>
            </div>

            <section className="analytics-card analytics-card--activity">
                <ActivityMetric icon={Users} label="Website visitors" value={data.users} change={data.usersChange} variant="primary" />
                <ActivityMetric icon={CircleDollarSign} label="New orders" value={data.orders} change={data.ordersChange} variant="secondary" />
                <ActivityMetric icon={MousePointer2} label="Total sessions" value={data.sessions} change="8.2%" variant="warning" />
            </section>

            <section className="analytics-recent">
                <div className="analytics-recent__heading">
                    <div><h3>Recent activity</h3><p>Latest customer actions from this demo workspace.</p></div>
                    <div className="analytics-recent__filters">
                        <SearchInput value={activitySearch} onChange={(event) => setActivitySearch(event.target.value)} placeholder="Search activity" aria-label="Search activity" />
                        <FilterSelect aria-label="Filter by status" options={statusOptions} value={activityStatus} onChange={(event) => setActivityStatus(event.target.value)} />
                    </div>
                </div>
                <Table columns={activityColumns} className="analytics-recent__table">
                    {filteredActivity.map((activity) => (
                        <tr key={activity.id}>
                            <td><span className="analytics-customer"><strong>{activity.name}</strong><small>{activity.email}</small></span></td>
                            <td>{activity.action}</td>
                            <td>{activity.date}</td>
                            <td><strong>{activity.amount}</strong></td>
                            <td><span className={`admin-badge admin-badge--${activity.status === 'Completed' ? 'success' : 'warning'}`}>{activity.status}</span></td>
                        </tr>
                    ))}
                    {filteredActivity.length === 0 && <tr><td className="admin-table__message" colSpan={activityColumns.length}>No activity matches these filters.</td></tr>}
                </Table>
            </section>
        </div>
    );
}
