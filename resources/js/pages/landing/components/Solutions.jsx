import { solutions } from '../data/solutions.js';
import Reveal from './Reveal.jsx';
import SolutionCard from './SolutionCard.jsx';
import SectionHeading from './SectionHeading.jsx';

export default function Solutions() {
    return (
        <section id="solutions" aria-labelledby="solutions-heading" tabIndex="-1" className="bg-white py-24 md:py-32">
            <div className="section-wrap">
                <Reveal>
                    <SectionHeading
                        id="solutions-heading"
                        eyebrow="Solutions for every scale"
                        title="Solar monitoring that meets you where you are."
                        description="Different installations need different kinds of clarity. SolarPulse helps bring each system's production into view."
                    />
                </Reveal>
                <div className="mt-12 grid gap-5 md:mt-16 md:grid-cols-2">
                    {solutions.map((solution, index) => <SolutionCard key={solution.title} solution={solution} index={index} />)}
                </div>
            </div>
        </section>
    );
}
