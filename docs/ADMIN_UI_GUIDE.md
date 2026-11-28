# Admin UI Guide

The shared theme is defined in `resources/css/shared/theme.css`. Landing, login, the admin application, and the Users module load this file through their Vite entry points. Add or change design tokens there; do not add color literals to component or module CSS.

## Theme variables

| Variable | Use |
|---|---|
| `--color-primary` / `--theme-primary` | Primary actions, links, selected navigation, and focus |
| `--color-secondary` / `--theme-dark-green` | Brand headings and high contrast text |
| `--color-accent` / `--theme-lime-200` | Small brand accents |
| `--color-bg`, `--color-surface`, `--theme-background` | Page and card surfaces |
| `--theme-light-green`, `--theme-soft-background` | Quiet surfaces and selected rows |
| `--color-text` / `--theme-brand-text` | Main text |
| `--color-text-muted` / `--theme-muted` | Supporting text |
| `--color-border` / `--theme-border` | Default borders |
| `--theme-success`, `--theme-warning`, `--theme-danger` | Status text and indicators |
| `--font-family` / `--theme-font-family` | Shared typeface |
| `--radius-md`, `--theme-radius-control`, `--theme-radius-card`, `--theme-radius-pill` | Form, card, and pill shapes |
| `--shadow-sm`, `--theme-shadow-primary`, `--theme-shadow-card`, `--theme-shadow-header` | Shared elevation styles |

Additional feature tints, login/hero gradients, focus colors, status backgrounds, and existing site shadows are also tokens in `theme.css`.

## Shared admin CSS classes

The classes below are defined by `resources/css/admin/`. Component-specific Users styles live in `Modules/Users/resources/css/users.css`.

```text
Layout: .admin-shell .admin-shell--collapsed .admin-main .admin-content
        .admin-page-heading .admin-page-heading__date .admin-eyebrow .admin-footer
        .admin-inline-alert .admin-inline-status
Topbar: .admin-header .admin-header__brand .admin-header__actions
        .admin-header__menu .admin-header__search .admin-header__wide-action
        .admin-header__mobile-search .admin-account .admin-account__avatar
        .admin-account__details .admin-brand-mark .admin-icon-button
        .admin-notification__dot
Sidebar: .admin-sidebar .admin-sidebar__brand .admin-sidebar__brand-name
         .admin-sidebar__caption .admin-sidebar__close .admin-sidebar__search
         .admin-sidebar__bottom .admin-sidebar__scrim .admin-nav .admin-nav__list
         .admin-nav__branch .admin-nav__row .admin-nav__link .admin-nav__icon
         .admin-nav__label .admin-nav__expand .admin-nav__children .admin-nav-state
         .admin-nav-state--error .admin-collapse-button
Buttons: .admin-button .admin-button--primary .admin-button--secondary
         .admin-icon-button .admin-text-button .admin-text-button--danger
Forms: .admin-field .admin-field__label .admin-input .admin-select .admin-textarea
       .admin-search .admin-filter .admin-form-grid .admin-form-actions
       .admin-form-panel .admin-notice .admin-notice--danger .admin-definition-list
Tables: .admin-panel .admin-panel__heading .admin-panel__body .admin-list-page
        .admin-list-toolbar .admin-table-wrap .admin-table .admin-table__message
        .admin-table__footer .admin-pagination
Cards/status: .admin-card .admin-badge .admin-badge--success .admin-badge--warning
              .admin-badge--danger .admin-empty-state .admin-empty-state__title
Modal: .admin-modal-backdrop .admin-modal .admin-modal__header
       .admin-modal__body .admin-modal__footer
Utilities: .admin-stack .admin-row .admin-row--between .admin-text-muted
Form templates: .form-templates .form-templates__grid .form-templates__col-md-4
                .form-templates__card .form-templates__card-heading
                .form-templates__fields .form-templates__choice-list
                .form-templates__choice .form-templates__button-list
Analytics: .analytics-overview .analytics-toolbar .analytics-toolbar__actions
           .analytics-metrics-grid .analytics-metric-card
           .analytics-metric-card__value .analytics-metric-card__change
           .analytics-grid .analytics-card .analytics-card--revenue
           .analytics-card--devices .analytics-card--summary
           .analytics-card--activity .analytics-card__heading
           .analytics-card__label .analytics-card__subtle
           .analytics-bar-chart .analytics-bar-chart--7-days
           .analytics-bar-chart--30-days .analytics-bar-chart--90-days
           .analytics-bar-chart__item .analytics-bar-chart__bar--1 through --7
           .analytics-revenue-sources .analytics-source .analytics-source__icon
           .analytics-source__copy .analytics-source__tag .analytics-device-total
           .analytics-device-legend .analytics-device-breakdown
           .analytics-device-stat .analytics-device-stat__icon
           .analytics-activity-metric .analytics-activity-metric__heading
           .analytics-sparkline .analytics-sparkline--secondary
           .analytics-sparkline--warning .analytics-recent
           .analytics-recent__heading .analytics-recent__filters
           .analytics-customer
State classes: .is-active .is-open .is-visible
```

## Page templates

Reusable templates are in `resources/js/admin/templates/`: `ListPageTemplate`, `FormPageTemplate`, and `DetailsPageTemplate`. Shared controls are in `resources/js/admin/components/`.

```jsx
<ListPageTemplate toolbar={<ListToolbar />}>
    <Table columns={columns}>{rows}</Table>
</ListPageTemplate>

<FormPageTemplate title="Create record" description="Enter the record details.">
    <Form onSubmit={saveRecord}>
        <div className="admin-form-grid">
            <Input id="record-name" label="Name" name="name" />
            <Select id="record-status" label="Status" options={statusOptions} />
        </div>
        <div className="admin-form-actions"><Button type="submit">Save</Button></div>
    </Form>
</FormPageTemplate>

<DetailsPageTemplate title="Record details" actions={<Button variant="secondary">Close</Button>}>
    <dl className="admin-definition-list">...</dl>
</DetailsPageTemplate>
```

Use the `Users` module as the working example: its list, create/edit form, detail view, shared layout, controls, and table are connected to the existing module API.

The `Form Templates` page at `/form-templates` shows the shared input, search, select, and button controls. Its `.form-templates__col-md-4` wrappers take one third of the 12-column grid at tablet and desktop widths and stack on mobile. The examples use `Input`, `Select`, `SearchInput`, `Form`, and `Button` from `resources/js/admin/components/`; all page styles are globally imported from `resources/css/admin/admin.css`.
