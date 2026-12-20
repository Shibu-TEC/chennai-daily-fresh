# POS Mobile UI - Layout Guide

## Screen Size Breakpoints

```
┌─────────────────────────────────────────────────────────┐
│                    RESPONSIVE LAYOUT                     │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  Mobile      Tablet       Laptop       Desktop           │
│  < 640px     640-1024px   1024-1280px  > 1280px          │
│                                                          │
│  2 col       3 col        4 col        4 col + sidebar   │
│  grid        grid         grid         grid              │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

---

## Mobile Layout (< 640px)

```
┌─────────────────────────────────────────┐
│  ◀ 👤 Walk-in          [≡]    [🖨️]   │ <- Top Bar (48px)
├─────────────────────────────────────────┤
│  [🔍 Search products…]                   │ <- Search (44px)
│  [All] [Veg] [Fruits] [Spices] →        │ <- Categories (32px)
├─────────────────────────────────────────┤
│                                          │
│  ┌──────┐  ┌──────┐                     │
│  │ 🌿   │  │ 🌿   │   <- 2 columns     │
│  │ Amla │  │ Apple│      grid           │
│  │₹145  │  │₹120  │      (compact)      │
│  └──────┘  └──────┘                     │
│                                          │
│  ┌──────┐  ┌──────┐                     │
│  │ 🌿   │  │ 🌿   │                     │
│  │Banana│  │Mango │                     │
│  │₹80   │  │₹100  │                     │
│  └──────┘  └──────┘                     │
│                                          │
│  ┌──────┐  ┌──────┐                     │
│  │ 🌿   │  │ 🌿   │                     │
│  │ Carrot │  │ Tomato                   │
│  │₹60   │  │₹40   │                     │
│  └──────┘  └──────┘                     │
│                                          │
├─────────────────────────────────────────┤
│  [🛒 2 items · ₹400]                    │ <- Floating cart (56px)
│  (sticky, above nav bar)                │
└─────────────────────────────────────────┘
```

---

## Tablet Layout (640px - 1024px)

```
┌──────────────────────────────────────────────────┐
│ ◀ 👤 Walk-in  [🔍] [💼] [📋] [🔄] [📊] [↩️] [👤] │
├──────────────────────────────────────────────────┤
│ [🔍 Search] [All] [Veg] [Fruits] [Spices] →      │
├────────────────────────┬──────────────────────────┤
│                        │                          │
│ ┌──────┐ ┌──────┐     │    🛒 CURRENT BILL       │
│ │ 🌿   │ │ 🌿   │     │                          │
│ │ Amla │ │ Apple│     │ Amla                     │
│ │₹145  │ │₹120  │     │ 1kg × ₹145 = ₹145       │
│ └──────┘ └──────┘     │                          │
│                        │ [−] 1kg [+] [🗑]        │
│ ┌──────┐ ┌──────┐     │                          │
│ │ 🌿   │ │ 🌿   │     │ Apple                    │
│ │Banana│ │Mango │     │ 500g × ₹120 = ₹60      │
│ │₹80   │ │₹100  │     │                          │
│ └──────┘ └──────┘     │ [−] 500g [+] [🗑]      │
│        3 columns      │                          │
│ ┌──────┐ ┌──────┐     ├──────────────────────────┤
│ │ 🌿   │ │ 🌿   │     │ Subtotal  ₹205           │
│ │Carrot│ │Tomato│     │ TOTAL     ₹205 ✓         │
│ │₹60   │ │₹40   │     │                          │
│ └──────┘ └──────┘     │ [💳 CHECKOUT]           │
│                        │                          │
└────────────────────────┴──────────────────────────┘
```

---

## Desktop Layout (1024px+)

```
┌──────────────┬──────────────────────────┬──────────────────────────┐
│ ◀ 👤 Walk-in│ [🔍] [💼] [📋] [🔄] [📊] [↩️] [👤] Staff  │
├──────────────┼──────────────────────────┼──────────────────────────┤
│              │ [🔍 Search] [All] [Veg]  │                          │
│              │ [Fruits] [Spices]        │    🛒 CURRENT BILL       │
│              ├──────────────────────────┤                          │
│  🛒 All Items│                          │ Amla                     │
│  🥦 Veg      │ ┌──────┐ ┌──────┐       │ 1kg × ₹145 = ₹145        │
│  🍎 Fruits   │ │ 🌿   │ │ 🌿   │       │                          │
│  🌶️ Spices   │ │ Amla │ │ Apple│       │ [−] 1kg [+] [🗑]         │
│  🥜 Nuts     │ │₹145  │ │₹120  │       │                          │
│  🛢️ Oils     │ └──────┘ └──────┘       │ Apple                    │
│              │                          │ 500g × ₹120 = ₹60        │
│              │ ┌──────┐ ┌──────┐       │                          │
│              │ │ 🌿   │ │ 🌿   │       │ [−] 500g [+] [🗑]        │
│              │ │Banana│ │Mango │       │                          │
│              │ │₹80   │ │₹100  │       ├──────────────────────────┤
│              │ └──────┘ └──────┘       │ Subtotal  ₹205           │
│  SIDEBAR     │                          │ TOTAL     ₹205 ✓         │
│  150px width │ ┌──────┐ ┌──────┐       │                          │
│              │ │ 🌿   │ │ 🌿   │       │ [💳 CHECKOUT]           │
│              │ │Carrot│ │Tomato│       │                          │
│              │ │₹60   │ │₹40   │       │                          │
│              │ └──────┘ └──────┘       │                          │
│              │                          │                          │
│              │        4 columns        │       Right: 320px       │
│              │        grid             │       (Cart panel)       │
│              │                          │                          │
└──────────────┴──────────────────────────┴──────────────────────────┘
```

---

## Component Sizing Reference

### Top Bar (Green Header)
```
┌─────────────────────────────────────────────────┐
│ Mobile:  px-2  py-2   (8px padding, 48px tall) │
│ Tablet:  px-3  py-2   (12px padding)           │
│ Desktop: px-3  py-2   (12px padding)           │
└─────────────────────────────────────────────────┘
```

### Product Cards
```
┌─────────────────────────────────────────────────┐
│ Mobile:                                         │
│  - Border: rounded-xl (8px)                     │
│  - Padding: p-1.5 (6px)                         │
│  - Text: text-[11px]                            │
│  - Gap: gap-1.5 (6px)                           │
│                                                  │
│ Desktop:                                        │
│  - Border: rounded-2xl (16px)                   │
│  - Padding: p-2 (8px)                           │
│  - Text: text-xs (12px)                         │
│  - Gap: gap-2.5 (10px)                          │
└─────────────────────────────────────────────────┘
```

### Button Sizing
```
┌─────────────────────────────────────────────────┐
│ Mobile Small:  w-7 h-7   (28px)                │
│ Mobile Large:  w-12 h-12  (48px - float btn)   │
│ Desktop Small: w-8 h-8   (32px)                │
│ Desktop Large: w-14 h-14  (56px)               │
└─────────────────────────────────────────────────┘
```

### Text Sizing
```
┌─────────────────────────────────────────────────┐
│ Mobile:                                         │
│  - Labels: text-[9px]  (9px)                    │
│  - Body:   text-[11px] (11px)                   │
│  - Price:  text-xs     (12px)                   │
│                                                  │
│ Desktop:                                        │
│  - Labels: text-[10px] (10px)                   │
│  - Body:   text-xs     (12px)                   │
│  - Price:  text-sm     (14px)                   │
└─────────────────────────────────────────────────┘
```

---

## Navigation Flow

### Mobile View Switching
```
Products View (default)
        ↓
   [Add Item]
        ↓
Floating Cart Button Shows
        ↓
   [Tap Cart Button]
        ↓
Cart View (full screen)
        ↓
   [Tap Back/Products]
        ↓
Back to Products View
```

### Mobile Actions Menu (3-dot menu)
```
When tapped in mobile:
┌─────────────────────────┐
│ X                       │
│                         │
│ 💤 Hold Bill            │
│ 🔄 Recall Bill          │
│ 📊 Day Summary          │
│ ↩️ Return / Refund      │
│                         │
│ [Cancel]                │
└─────────────────────────┘
```

---

## Color Scheme

| Element | Color | Purpose |
|---------|-------|---------|
| Top Bar | Green 700 | Primary action area |
| Buttons | Green 600 | CTA buttons |
| Cards | White | Content areas |
| Text | Gray 900 | Primary text |
| Prices | Green 700 | Emphasis |
| Disabled | Gray 400 | Inactive state |
| Error | Red 500 | Delete/negative |

---

## Performance Tips

1. **Images**: Use `.webp` format for product images
2. **Lazy Loading**: Implement for product grid
3. **Virtualization**: For long cart lists (100+ items)
4. **Caching**: Store cart state in localStorage
5. **Touch**: Add `active:scale-95` for feedback

---

## Keyboard Shortcuts (Desktop)

| Key | Function |
|-----|----------|
| F2 | Focus search |
| F4 | Open checkout |
| F6 | Hold bill |
| F7 | Recall bills |
| F8 | Day summary |
| ESC | Close modals |
| Enter | Confirm |

---

## Testing Resolutions

```
Mobile:
  - iPhone SE: 375×667
  - iPhone 12: 390×844
  - Android: 360×800

Tablet:
  - iPad Mini: 768×1024
  - iPad: 810×1080
  - Android Tablet: 600×800

Desktop:
  - 1024×768
  - 1366×768
  - 1920×1080
  - 2560×1440
```

---

## Accessibility

✓ Touch targets minimum 44px × 44px
✓ Color contrast ratio ≥ 4.5:1
✓ Font sizes scale with system settings
✓ Icons have text labels
✓ Forms have clear labels
✓ Error messages are visible
✓ No functionality locked to hover

---

## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS 14+, Android 10+)

---

## Notes

- All measurements in `px` unless otherwise specified
- Tailwind CSS classes used throughout
- Responsive breakpoints: `sm:` (640px), `md:` (768px), `lg:` (1024px)
- Safe area padding for notched devices included via CSS
