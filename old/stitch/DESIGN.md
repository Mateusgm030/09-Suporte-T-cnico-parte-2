---
name: Nexus Operacional
colors:
  surface: '#fcf8fa'
  surface-dim: '#dcd9db'
  surface-bright: '#fcf8fa'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f5'
  surface-container: '#f0edef'
  surface-container-high: '#eae7e9'
  surface-container-highest: '#e4e2e4'
  on-surface: '#1b1b1d'
  on-surface-variant: '#45464d'
  inverse-surface: '#303032'
  inverse-on-surface: '#f3f0f2'
  outline: '#76777d'
  outline-variant: '#c6c6cd'
  surface-tint: '#565e74'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#131b2e'
  on-primary-container: '#7c839b'
  inverse-primary: '#bec6e0'
  secondary: '#0058be'
  on-secondary: '#ffffff'
  secondary-container: '#2170e4'
  on-secondary-container: '#fefcff'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#191c1e'
  on-tertiary-container: '#818486'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dae2fd'
  primary-fixed-dim: '#bec6e0'
  on-primary-fixed: '#131b2e'
  on-primary-fixed-variant: '#3f465c'
  secondary-fixed: '#d8e2ff'
  secondary-fixed-dim: '#adc6ff'
  on-secondary-fixed: '#001a42'
  on-secondary-fixed-variant: '#004395'
  tertiary-fixed: '#e0e3e5'
  tertiary-fixed-dim: '#c4c7c9'
  on-tertiary-fixed: '#191c1e'
  on-tertiary-fixed-variant: '#444749'
  background: '#fcf8fa'
  on-background: '#1b1b1d'
  surface-variant: '#e4e2e4'
typography:
  display:
    fontFamily: Inter
    fontSize: 30px
    fontWeight: '700'
    lineHeight: 38px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  title-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
  caption:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  sidebar_width: 260px
  header_height: 64px
  container_padding: 2rem
  gutter: 1.5rem
  stack_sm: 0.5rem
  stack_md: 1rem
  stack_lg: 1.5rem
---

## Brand & Style

The design system is engineered for high-performance technical support environments where clarity, speed, and reliability are paramount. It follows a **Corporate / Modern** aesthetic with a strong emphasis on **Information Architecture**. 

The brand personality is authoritative yet supportive, utilizing a deep navy foundation to evoke stability and trust. The visual language balances high-density data displays with generous whitespace to prevent cognitive overload. Interactive elements are clearly defined to facilitate rapid task execution, ensuring that technical operators can navigate complex workflows with minimal friction.

The emotional response should be one of "controlled efficiency"—the user should feel they have all necessary tools at their fingertips without the clutter of non-essential ornamentation.

## Colors

The palette is anchored by a functional hierarchy. **Primary (#0F172A)** is reserved for the sidebar and structural navigation, providing a grounded frame for the application. The **Background (#F8FAFC)** is a cool light grey that reduces eye strain during long shifts.

**Vibrant Accents** are strictly functional, used to categorize technical domains:
- **TI (Blue):** Standard technical infrastructure.
- **Elétrica (Yellow):** Power and energy systems.
- **Civil (Green):** Facilities and structure.
- **Segurança (Purple):** Surveillance and access control.
- **Telecom (Orange):** Connectivity and networks.

Neutral greys are used for borders (#E2E8F0) and secondary text (#64748B). Success, Error, and Warning states follow standard semantic patterns to ensure immediate recognition.

## Typography

The design system utilizes **Inter** exclusively to leverage its exceptional legibility in data-heavy interfaces. 

- **Hierarchy:** Use `Display` and `Headline` levels for page titles and dashboard summaries. 
- **Data Tables:** Use `Body-md` for standard table rows to maximize information density without sacrificing readability. 
- **Labels:** Use `Label-md` with uppercase styling for table headers and section overviews to create a clear visual distinction from content.
- **Numbers:** Monospaced features of Inter should be enabled for numerical data in tables to ensure vertical alignment.

## Layout & Spacing

This design system uses a **Fixed-Fluid Hybrid** layout model. 
- **Persistent Sidebar:** A 260px left-aligned sidebar containing the primary navigation.
- **Sticky Header:** A 64px top bar for global search, notifications, and user profile.
- **Main Content:** A fluid area using a 12-column grid system with 24px (1.5rem) gutters.

**Breakpoints:**
- **Desktop (1280px+):** Full 12-column visibility with persistent sidebar.
- **Tablet (768px - 1279px):** Sidebar collapses into an icon-only rail or hamburger menu. Margins reduce to 1rem.
- **Mobile (<768px):** Single column stack. Sidebar becomes a bottom sheet or full-screen overlay. Data tables must implement horizontal scrolling or card-view reflow.

## Elevation & Depth

Hierarchy is established through **Tonal Layering** and **Subtle Shadows**. 

- **Level 0 (Base):** The #F8FAFC background.
- **Level 1 (Cards/Containers):** Pure white (#FFFFFF) surfaces with a 1px border (#E2E8F0) and a "Soft Drop" shadow: `0px 1px 3px rgba(0, 0, 0, 0.05), 0px 1px 2px rgba(0, 0, 0, 0.03)`.
- **Level 2 (Dropdowns/Modals):** Floating elements use a more pronounced shadow to indicate focus: `0px 10px 15px -3px rgba(0, 0, 0, 0.1)`.

Avoid heavy blurs or vibrant glows. Depth should feel systematic and architectural, rather than decorative.

## Shapes

The design system adopts a **Soft (0.25rem)** roundedness approach. This provides a professional, modern feel that is friendlier than sharp corners but more serious than highly rounded "bubbly" interfaces.

- **Standard Elements:** Buttons, Input fields, and Small cards use `0.25rem` (4px).
- **Large Containers:** Dashboard widgets and Modals use `rounded-lg` (0.5rem / 8px).
- **Badges/Chips:** Status indicators use `rounded-full` (pill shape) to distinguish them from interactive buttons.

## Components

### Buttons
- **Primary:** Background #0F172A, Text #FFFFFF. Bold, reliable.
- **Secondary:** Border #E2E8F0, Background #FFFFFF, Text #0F172A. 
- **Ghost:** No background, Text #64748B. Used for secondary actions in tables.

### Status Badges (Emblemas)
Pill-shaped with a 10% opacity background of the accent color and 100% opacity text of the same color. For example, "Telecom" uses #EA580C at 10% for the background and #EA580C for the text.

### Data Tables (Tabelas de Dados)
- **Header:** Background #F1F5F9, Typography `Label-md`, Text #64748B.
- **Rows:** White background, 1px bottom border #F1F5F9. High density (48px row height).
- **Interactive:** Hover state changes background to #F8FAFC.

### Input Fields
- White background, 1px border #D1D5DB.
- Focus state: Border #3B82F6 with 2px outer glow (ring).
- Placeholder text: #94A3B8.

### Cards
Used for "Métricas em Tempo Real" (Real-time metrics). Each card should contain a label, a large value, and a small trend indicator (e.g., +12% em relação a ontem).