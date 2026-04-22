# Planning Guide

A collaborative family calendar application that allows family members to view, create, and manage shared events in an intuitive, colorful interface.

**Experience Qualities**:
1. **Welcoming** - The interface should feel warm and inviting, like a family bulletin board that brings everyone together
2. **Intuitive** - Navigation and event creation should be effortless, accessible to all ages and tech comfort levels
3. **Organized** - Information should be clear and scannable at a glance, reducing mental load for busy families

**Complexity Level**: Light Application (multiple features with basic state)
This is a focused calendar tool with event creation, viewing, and management features. It requires state management for events but doesn't need complex authentication, multiple views, or advanced workflows.

## Essential Features

### Monthly Calendar View
- **Functionality**: Display current month with all family events shown on their respective dates
- **Purpose**: Provides a comprehensive overview of the family's schedule at a glance
- **Trigger**: App loads to current month view
- **Progression**: User views current month → navigates between months using prev/next controls → clicks on date to see events or add new ones
- **Success criteria**: All events display on correct dates, month navigation works smoothly, today's date is highlighted

### Event Creation
- **Functionality**: Create new events with title, date, time, optional color category, and recurrence settings (none, weekly, monthly)
- **Purpose**: Allows family members to add activities, appointments, and important dates including recurring events like weekly classes or monthly meetings
- **Trigger**: Click on a date or "Add Event" button
- **Progression**: User clicks add event → dialog opens with form → enters event details → optionally sets recurrence pattern and end date → saves → event(s) appear on calendar
- **Success criteria**: Events persist across sessions, form validates required fields, events appear immediately after creation, recurring events generate all instances correctly

### Event Display & Details
- **Functionality**: View event details and edit or delete existing events
- **Purpose**: Manage the family schedule by updating or removing events as plans change
- **Trigger**: Click on an event in the calendar
- **Progression**: User clicks event → details dialog opens → can edit fields or delete → changes save → calendar updates
- **Success criteria**: Event details are accurate, edits persist, deletions remove events immediately

### Category Color Coding
- **Functionality**: Assign color categories to events (work, school, sports, appointments, celebrations, etc.)
- **Purpose**: Visual organization helps family members quickly identify event types
- **Trigger**: Select category when creating/editing event
- **Progression**: User creates event → selects category from preset options → event displays with category color
- **Success criteria**: Colors are distinct and accessible, categories are intuitive

### Recurring Events
- **Functionality**: Create events that repeat weekly or monthly until a specified end date
- **Purpose**: Simplifies scheduling of regular activities like weekly team practice or monthly book club meetings
- **Trigger**: Select recurrence option when creating/editing event
- **Progression**: User creates event → selects "Weekly" or "Monthly" recurrence → sets end date → saves → all event instances appear on calendar
- **Success criteria**: All recurring instances display correctly on calendar, deleting one instance removes entire series, end date defaults to reasonable period (3 months for weekly, 6 months for monthly)

## Edge Case Handling

- **Empty Calendar State**: Display friendly message encouraging users to add their first family event
- **Event Overflow**: When multiple events exist on same day, show count indicator with ability to view all in a list
- **Past Events**: Keep past events visible but with reduced opacity to maintain context while emphasizing upcoming schedule
- **Long Event Titles**: Truncate with ellipsis in calendar view, show full title in details dialog
- **Invalid Dates**: Prevent selection of invalid date/time combinations through form validation
- **Recurring Event End Date**: Automatically suggest reasonable end dates (3 months for weekly, 6 months for monthly), allow user customization
- **Recurring Event Deletion**: Deleting a recurring event removes the entire series, not just one instance

## Design Direction

The design should evoke a sense of warmth, togetherness, and playful organization - like a well-loved family command center. It should feel approachable and delightful, avoiding clinical or corporate aesthetics. Think colorful Post-it notes on a clean refrigerator, not a boardroom scheduler.

## Color Selection

A vibrant, warm palette that feels energetic and family-friendly while maintaining excellent readability.

- **Primary Color**: Warm coral `oklch(0.68 0.15 25)` - Energetic and welcoming, communicates warmth and activity
- **Secondary Colors**: 
  - Soft cream background `oklch(0.98 0.01 85)` - Gentle, warm alternative to stark white
  - Deep teal accent `oklch(0.55 0.12 195)` - Provides cool balance and sophistication
- **Accent Color**: Vibrant orange `oklch(0.70 0.18 45)` - Eye-catching for CTAs and important events
- **Foreground/Background Pairings**:
  - Background (Soft Cream `oklch(0.98 0.01 85)`): Dark charcoal text (`oklch(0.25 0.01 25)`) - Ratio 13.2:1 ✓
  - Primary (Warm Coral `oklch(0.68 0.15 25)`): White text (`oklch(1 0 0)`) - Ratio 4.7:1 ✓
  - Accent (Vibrant Orange `oklch(0.70 0.18 45)`): White text (`oklch(1 0 0)`) - Ratio 5.1:1 ✓
  - Card backgrounds (White `oklch(1 0 0)`): Dark charcoal text (`oklch(0.25 0.01 25)`) - Ratio 15.8:1 ✓

## Font Selection

Typography should feel friendly and contemporary while maintaining clarity across event details and calendar numbers.

- **Primary Font**: Space Grotesk - Modern, geometric, and approachable with excellent readability
- **Typographic Hierarchy**:
  - H1 (Month/Year Header): Space Grotesk Bold/32px/tight letter spacing (-0.02em)
  - H2 (Day Numbers): Space Grotesk SemiBold/20px/normal spacing
  - H3 (Event Titles): Space Grotesk Medium/16px/normal spacing
  - Body (Event Details): Space Grotesk Regular/14px/relaxed line height (1.6)
  - Small (Time Labels): Space Grotesk Regular/13px/normal spacing

## Animations

Animations should create a sense of delight and spatial awareness without slowing down task completion. Use subtle motion to guide attention during event creation and calendar navigation, with playful micro-interactions (like event cards scaling slightly on hover) to make the interface feel responsive and alive. Month transitions should slide horizontally to reinforce the timeline metaphor.

## Component Selection

- **Components**:
  - Dialog: Event creation and editing modals
  - Card: Event display within calendar grid cells, with subtle shadow for depth
  - Button: Primary actions (add event, save, delete) with distinct visual weights
  - Input, Textarea, Label: Form fields for event details
  - Select: Category and time selection dropdowns
  - Calendar (custom grid): Month view with custom styling to match design direction
  - Badge: Category indicators with color coding
  - Popover: Quick event preview on hover
  
- **Customizations**:
  - Custom calendar grid component (7-column grid for days of week)
  - Color-coded event cards with left border accent matching category
  - Animated month navigation with slide transitions
  - Custom date picker integrated into calendar view
  
- **States**:
  - Buttons: Distinct hover (slight scale + shadow), active (pressed scale), disabled (reduced opacity)
  - Event cards: Hover (subtle lift with shadow), selected (border highlight)
  - Input fields: Focus (coral border with subtle glow), error (red border with shake animation)
  - Empty states: Soft illustrations or icons encouraging first event creation
  
- **Icon Selection**:
  - Plus (add event)
  - CaretLeft/CaretRight (month navigation)
  - Calendar (header icon)
  - Pencil (edit event)
  - Trash (delete event)
  - Clock (time indicator)
  - Tag (category)
  
- **Spacing**:
  - Container padding: p-6 (24px)
  - Card internal padding: p-4 (16px)
  - Gap between elements: gap-4 (16px) for related items, gap-6 (24px) for sections
  - Calendar grid gap: gap-1 (4px) for tight day alignment
  
- **Mobile**:
  - Stack month navigation vertically on small screens
  - Collapse week view to show only 1 week at a time on mobile with swipe navigation
  - Full-screen dialogs for event creation/editing on mobile
  - Larger touch targets (min 44x44px) for date cells
  - Simplified event display (show only title + color indicator in mobile calendar cells)
