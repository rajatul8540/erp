import { ListFilter } from 'lucide-react';
import Select from './Select.jsx';

export default function FilterSelect({ options, className = '', ...selectProps }) {
    return (
        <div className={`admin-filter ${className}`.trim()}>
            <ListFilter size={16} aria-hidden="true" />
            <Select aria-label="Filter" options={options} {...selectProps} />
        </div>
    );
}
