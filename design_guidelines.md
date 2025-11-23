# Design Guidelines: Christmas Party Booking Management System

## Design Approach
**Selected Approach:** Design System-Based with Festive Adaptation

This is a data-management application requiring clarity, efficiency, and structure. Base design on **Material Design principles** adapted for Arabic RTL layout with subtle Christmas celebratory elements.

**Core Principle:** Functional elegance - prioritize data clarity and efficient workflows while maintaining a warm, festive atmosphere through accent touches rather than overwhelming decoration.

## Typography
**Font Family:**
- Primary: 'Tajawal' (Arabic-optimized, clean, modern)
- Fallback: system-ui, sans-serif

**Type Scale:**
- Page Headers: text-3xl font-bold (32px)
- Section Titles: text-xl font-semibold (24px)
- Card Headers: text-lg font-medium (20px)
- Body/Labels: text-base (16px)
- Table Data: text-sm (14px)
- Helper Text: text-xs text-gray-600 (12px)

**RTL Considerations:** All text aligned right, forms flow right-to-left

## Layout System
**Spacing Units:** Consistent use of Tailwind units 2, 4, 6, 8, 12, 16

**Grid Structure:**
- Container: max-w-7xl mx-auto px-4 sm:px-6 lg:px-8
- Dashboard grid: Two-column on desktop (Statistics sidebar + Main content)
- Form layout: Single column max-w-3xl for input clarity
- Table: Full-width within container with horizontal scroll on mobile

**Vertical Rhythm:**
- Page sections: py-8 spacing
- Card padding: p-6
- Form groups: space-y-4
- Table rows: py-3

## Component Library

**Navigation Header:**
- Fixed top bar with app title, Christmas icon (subtle), and export button
- Height: h-16
- Background with subtle festive gradient accent

**Statistics Dashboard Cards:**
- 4-card grid showing: Total Children, Total Payment, Pending Payments, Total Servants
- Each card: rounded-lg, shadow-sm, p-6
- Large number display (text-4xl font-bold) with descriptive label below
- Icon in top-right corner

**Registration Form:**
- Clean card-based layout (rounded-lg, shadow-md, p-8)
- Grouped sections: Child Information, Parent Information, Servant Information
- Input fields: Full-width, rounded-md borders, p-3, focus states with ring
- Dropdowns for class selection (clear Arabic labels)
- Radio buttons for Yes/No selections (parent attendance)
- Number inputs for payment amounts
- Submit button: Full-width, py-3, festive accent color

**Data Table:**
- Rounded container with overflow-x-auto
- Striped rows (alternate background)
- Column headers: font-semibold, bg-gray-50, sticky top-0
- Row height: compact but readable (py-3)
- Action buttons per row: Edit/Delete icons (small, 20px)
- Empty state: Centered message with icon when no data

**Filter Panel:**
- Horizontal layout on desktop, collapsible on mobile
- Filter chips for quick selection (Class levels, Payment status)
- Search input with icon
- Clear filters button
- Active filters display count badge

**Export Section:**
- Prominent button with Excel icon
- Placed in header for easy access
- Success confirmation toast on export

## Festive Theme Integration
**Subtle Christmas Elements:**
- Accent color: Warm red (#dc2626) for primary actions
- Secondary accent: Forest green (#059669) for success states
- Small decorative icons: snowflakes, stars (used sparingly in headers only)
- No overwhelming animations or distracting decorations

**Color Palette:**
- Primary Action: Red-600
- Success/Paid: Green-600
- Warning/Pending: Amber-500
- Background: Gray-50
- Cards: White
- Text: Gray-900, Gray-600, Gray-400

## Interaction Patterns
**Form Workflow:**
1. User fills form in logical top-to-bottom flow
2. Real-time validation feedback on blur
3. Submit button disabled until required fields complete
4. Success toast notification on save
5. Form clears automatically, ready for next entry

**Table Interactions:**
- Click row to view details
- Inline edit on click edit icon
- Delete with confirmation modal
- Sortable columns (click header)
- Pagination at bottom (10/25/50 per page options)

**Filter Behavior:**
- Instant filtering (no apply button needed)
- Multiple filters combine with AND logic
- Visual indication of active filters
- Filter count badge updates dynamically

## Accessibility
- High contrast ratios (WCAG AA minimum)
- Clear focus indicators (ring-2 ring-offset-2)
- Proper label associations for all inputs
- Keyboard navigation support throughout
- Arabic screen reader optimized labels

## No Images Required
This application is data-focused and does not require hero images or decorative photography. Visual interest comes from well-organized information, clear typography, and subtle festive accents.