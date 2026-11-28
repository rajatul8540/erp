import { Sun } from 'lucide-react';

export default function Brand() {
    return (
        <a href="#home" className="inline-flex items-center gap-2.5 rounded-full text-dark-green" aria-label="SolarPulse home">
            <span className="grid size-9 place-items-center rounded-full bg-dark-green text-lime-200">
                <Sun aria-hidden="true" className="size-[19px]" strokeWidth={1.8} />
            </span>
            <span className="font-sans text-[17px] font-semibold tracking-[-0.055em]">SolarPulse</span>
        </a>
    );
}
