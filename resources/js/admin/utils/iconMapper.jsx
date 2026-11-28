import {
    Activity,
    BadgeCheck,
    Bell,
    BriefcaseBusiness,
    ChartNoAxesCombined,
    ClipboardList,
    CircleHelp,
    CreditCard,
    FileChartColumn,
    FolderKanban,
    Gauge,
    LayoutDashboard,
    LifeBuoy,
    Package,
    Settings,
    ShieldCheck,
    ShoppingBag,
    Users,
} from 'lucide-react';

const iconMap = {
    Activity,
    BadgeCheck,
    Bell,
    BriefcaseBusiness,
    ChartNoAxesCombined,
    ClipboardList,
    CircleHelp,
    CreditCard,
    FileChartColumn,
    FolderKanban,
    Gauge,
    LayoutDashboard,
    LifeBuoy,
    Package,
    Settings,
    ShieldCheck,
    ShoppingBag,
    Users,
};

export function getMenuIcon(iconName) {
    return iconMap[iconName] ?? FolderKanban;
}
