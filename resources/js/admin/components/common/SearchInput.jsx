import { Search } from 'lucide-react';
import Input from './Input.jsx';

export default function SearchInput({ className = '', ...inputProps }) {
    return (
        <div className={`admin-search ${className}`.trim()}>
            <Search size={17} aria-hidden="true" />
            <Input aria-label="Search" placeholder="Search" {...inputProps} />
        </div>
    );
}
