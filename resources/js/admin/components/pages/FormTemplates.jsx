import Form from '../Form.jsx';
import Button from '../Button.jsx';
import Input from '../common/Input.jsx';
import SearchInput from '../common/SearchInput.jsx';
import Select from '../common/Select.jsx';

const selectOptions = [
    { value: '', label: 'Choose an option' },
    { value: 'solar', label: 'Solar panels' },
    { value: 'storage', label: 'Battery storage' },
    { value: 'service', label: 'Maintenance service' },
];

const countryOptions = [
    { value: '', label: 'Select country' },
    { value: 'in', label: 'India' },
    { value: 'us', label: 'United States' },
    { value: 'gb', label: 'United Kingdom' },
];

function ChoiceField({ id, label, type, value }) {
    return (
        <label className="form-templates__choice" htmlFor={id}>
            <input id={id} name={type === 'radio' ? 'template-plan' : id} type={type} value={value} />
            <span>{label}</span>
        </label>
    );
}

function TemplateCard({ title, description, children }) {
    return (
        <section className="admin-card form-templates__card">
            <div className="form-templates__card-heading">
                <h2>{title}</h2>
                <p>{description}</p>
            </div>
            <div className="form-templates__fields">{children}</div>
        </section>
    );
}

export default function FormTemplates() {
    function preventDemoSubmit(event) {
        event.preventDefault();
    }

    return (
        <div className="form-templates">
            <p className="form-templates__intro">Reusable form controls styled with the shared admin components and theme.</p>
            <Form className="form-templates__grid" onSubmit={preventDemoSubmit}>
                <div className="form-templates__col-md-4">
                    <TemplateCard title="Text inputs" description="Common text and contact fields.">
                        <Input id="template-text" label="Text" type="text" placeholder="Enter a name" />
                        <Input id="template-email" label="Email" type="email" placeholder="name@example.com" />
                        <Input id="template-password" label="Password" type="password" placeholder="Enter a password" />
                        <Input id="template-number" label="Number" type="number" placeholder="0" />
                        <Input id="template-tel" label="Telephone" type="tel" placeholder="+91 00000 00000" />
                        <Input id="template-url" label="Website URL" type="url" placeholder="https://example.com" />
                    </TemplateCard>
                </div>

                <div className="form-templates__col-md-4">
                    <TemplateCard title="Date and time" description="Native browser date and time controls.">
                        <Input id="template-date" label="Date" type="date" />
                        <Input id="template-time" label="Time" type="time" />
                        <Input id="template-datetime" label="Date and time" type="datetime-local" />
                        <Input id="template-month" label="Month" type="month" />
                        <Input id="template-week" label="Week" type="week" />
                    </TemplateCard>
                </div>

                <div className="form-templates__col-md-4">
                    <TemplateCard title="Search and selection" description="Search, select, and choose options.">
                        <div className="admin-field">
                            <span className="admin-field__label">Search</span>
                            <SearchInput type="search" aria-label="Search records" placeholder="Search records" />
                        </div>
                        <Select id="template-category" label="Category" options={selectOptions} defaultValue="" />
                        <Select id="template-country" label="Country" options={countryOptions} defaultValue="" />
                        <div className="admin-field">
                            <span className="admin-field__label">Textarea</span>
                            <textarea className="admin-textarea" id="template-notes" placeholder="Add notes" rows="3" />
                        </div>
                    </TemplateCard>
                </div>

                <div className="form-templates__col-md-4">
                    <TemplateCard title="Choice controls" description="Checkbox, radio, range, and color inputs.">
                        <div className="form-templates__choice-list">
                            <ChoiceField id="template-terms" label="Accept terms and conditions" type="checkbox" value="accepted" />
                            <ChoiceField id="template-newsletter" label="Send me product updates" type="checkbox" value="subscribed" />
                        </div>
                        <div className="form-templates__choice-list">
                            <ChoiceField id="template-plan-basic" label="Basic plan" type="radio" value="basic" />
                            <ChoiceField id="template-plan-pro" label="Professional plan" type="radio" value="professional" />
                        </div>
                        <Input id="template-range" label="Range" type="range" min="0" max="100" defaultValue="50" />
                        <Input id="template-color" label="Color" type="color" />
                        <Input id="template-file" label="File upload" type="file" />
                    </TemplateCard>
                </div>

                <div className="form-templates__col-md-4">
                    <TemplateCard title="Buttons" description="Shared button styles for common actions.">
                        <div className="form-templates__button-list">
                            <Button type="submit">Save changes</Button>
                            <Button type="button" variant="secondary">Cancel</Button>
                            <Button type="button" variant="secondary" disabled>Disabled</Button>
                        </div>
                    </TemplateCard>
                </div>
            </Form>
        </div>
    );
}
