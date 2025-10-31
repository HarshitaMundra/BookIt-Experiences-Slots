# BookIt: Experiences & Slots - Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from Airbnb Experiences, Booking.com, and modern travel platforms. This booking platform requires visual appeal to showcase experiences while maintaining clarity for the booking flow.

**Design Principles**:
- Visual storytelling through high-quality imagery
- Clear booking progression with strong CTAs
- Trust signals through ratings, availability, and confirmation feedback
- Mobile-first responsive design with seamless desktop scaling

---

## Typography System

**Font Families** (via Google Fonts CDN):
- Primary: 'Inter' - for UI elements, body text, and general content
- Accent: 'Poppins' - for headlines and experience titles

**Type Scale**:
- Hero/Page Titles: text-4xl md:text-5xl lg:text-6xl font-bold (Poppins)
- Experience Titles: text-2xl md:text-3xl font-semibold (Poppins)
- Section Headings: text-xl md:text-2xl font-semibold (Inter)
- Body Text: text-base md:text-lg (Inter)
- Card Metadata: text-sm font-medium (Inter)
- Labels/Captions: text-xs md:text-sm uppercase tracking-wide (Inter)
- Price Display: text-2xl md:text-3xl font-bold (Poppins)

---

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24
- Component padding: p-4 md:p-6 lg:p-8
- Section spacing: py-12 md:py-16 lg:py-24
- Card gaps: gap-6 md:gap-8
- Form field spacing: space-y-4 md:space-y-6

**Container Widths**:
- Page container: max-w-7xl mx-auto px-4 md:px-6 lg:px-8
- Content sections: max-w-6xl mx-auto
- Forms: max-w-2xl mx-auto

**Grid Systems**:
- Experience cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Slot selection: grid-cols-2 md:grid-cols-3 lg:grid-cols-4
- Checkout layout: Single column mobile, 2-column desktop (form + summary)

---

## Page-Specific Layouts

### Home Page
**Hero Section** (h-[60vh] md:h-[70vh]):
- Full-width background image with gradient overlay (from-black/40 to-transparent)
- Centered content: Main heading + search/filter bar + CTA
- Blurred background buttons with backdrop-blur-sm

**Experience Grid Section**:
- Sticky filter bar (categories, price range, ratings)
- 3-column grid on desktop, masonry-style with varying card heights
- Each card: Image (aspect-video), title, location, price/person, rating stars
- Hover: subtle scale transform and shadow increase

### Details Page
**Hero Gallery** (h-[50vh] md:h-[60vh]):
- Main large image with 4 smaller thumbnail grid (2x2) on desktop
- Mobile: Single image with carousel dots
- Blurred "View all photos" button overlay on bottom-right

**Content Layout** (2-column desktop, stacked mobile):
- Left column (w-full lg:w-2/3): Description, highlights (icon list), meeting point, cancellation policy
- Right column (w-full lg:w-1/3): Sticky booking card with calendar + time slots + price summary

**Slot Selection UI**:
- Calendar widget showing available dates (green dots for available, gray for full)
- Time slot cards (rounded-lg border with check icon when selected)
- Show remaining capacity: "Only 3 spots left!" in amber badge

### Checkout Page
**Split Layout** (grid-cols-1 lg:grid-cols-3 gap-8):
- Left section (lg:col-span-2): Multi-step form with progress indicator
  - Contact details section (name, email, phone with proper input types)
  - Traveler count selector with +/- buttons
  - Special requests textarea
  - Promo code input with "Apply" button and validation feedback
  
- Right section (lg:col-span-1): Sticky order summary card
  - Experience thumbnail + title
  - Selected date & time slot
  - Price breakdown (base price, promo discount, total)
  - Prominent "Complete Booking" button

### Result Page
**Confirmation Layout** (centered, max-w-3xl):
- Success icon animation (checkmark in circle with pulse effect)
- Booking ID in prominent monospace font
- Summary card with all booking details in organized sections
- QR code placeholder for booking reference
- Primary CTA: "View My Bookings" + Secondary: "Book Another Experience"

---

## Component Library

### Navigation Header
- Sticky top bar with backdrop blur
- Logo (left), search icon (center mobile, integrated desktop), user menu (right)
- Mobile: Hamburger menu with slide-in drawer

### Experience Cards
- Rounded-xl overflow-hidden with shadow-md hover:shadow-xl transition
- Image: aspect-[4/3] object-cover with loading skeleton
- Badge overlays: "Featured", "New", "Almost Full" in top-left
- Footer: Flex layout with rating stars + reviews count + heart icon

### Date Picker
- Custom calendar component with month navigation
- Grid of date cells with hover and selected states
- Disabled dates shown with reduced opacity and no pointer events
- Available slots shown below selected date as pill buttons

### Form Inputs
- Consistent input styling: rounded-lg border-2 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10
- Floating labels that move up on focus/filled
- Error states: border-red-500 with error message in text-sm text-red-600
- Success states: border-green-500 with checkmark icon

### Price Summary Card
- Sticky positioning on scroll
- Border-2 with shadow-lg
- Itemized breakdown with dashed divider lines
- Promo discount shown in green with strikethrough original price
- Total in larger, bold text

### Loading States
- Skeleton screens matching card/content layouts
- Spinner overlay for button actions
- Progress bar for multi-step forms

### Feedback Components
- Toast notifications: slide in from top-right with auto-dismiss
- Alert banners: for sold-out slots, booking errors
- Success animations: checkmark with scale-in effect

### Sold-Out Indicators
- Grayed-out slot cards with "Fully Booked" text
- Banner on details page if all slots full
- Alternative dates suggestion module

---

## Images

**Required Images**:
1. **Hero Section (Home)**: Vibrant travel scene - people enjoying an experience, adventure activity, or scenic destination (1920x1080)

2. **Experience Cards (8-12 images)**: Variety of travel experiences
   - Outdoor activities (hiking, kayaking)
   - Cultural experiences (cooking classes, city tours)
   - Adventure sports (paragliding, scuba diving)
   - Food & wine experiences
   - Each image should be engaging, high-quality, and showcase people actively participating

3. **Details Page Gallery**: 5 images per experience
   - Main hero image showing the experience highlight
   - 4 supporting images showing different aspects/moments

4. **Success Page**: Celebratory illustration or animation-ready element

**Image Treatment**:
- All images should have subtle gradient overlays when text overlays
- Use object-cover for consistent aspect ratios
- Lazy loading on scroll for performance
- Placeholder backgrounds during load

---

## Responsive Breakpoints

**Mobile (base to md)**:
- Single column layouts
- Stacked navigation with hamburger menu
- Full-width cards
- Simplified calendar (month view only)

**Tablet (md to lg)**:
- 2-column experience grid
- Side-by-side form layouts begin
- Expanded calendar with week view

**Desktop (lg+)**:
- 3-column experience grid
- Sticky sidebar elements
- Full-featured calendar with tooltips
- Multi-column checkout layout

---

## Interactive States

**Buttons**:
- Primary CTA: Solid background with scale-105 on hover, active:scale-95
- Secondary: Outline style with background fill on hover
- Disabled: opacity-50 cursor-not-allowed

**Cards**:
- Hover: transform scale-102, shadow elevation increase
- Active/Selected: border-2 border-blue-500 with checkmark badge

**Form Fields**:
- Focus: ring effect with brand color, border color change
- Error: shake animation on invalid submission
- Success: slide-in checkmark icon

---

This design system ensures a cohesive, professional booking platform that's both visually appealing and functionally robust for the complete user journey from browsing to booking confirmation.