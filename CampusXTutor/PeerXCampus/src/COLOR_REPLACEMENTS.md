# Color Replacement Guide

To update all components to use the emerald green color scheme, perform these find-and-replace operations across all `.tsx` files:

## Color Replacements

### Primary Colors
```
Find: indigo-600
Replace: emerald-500

Find: indigo-700
Replace: emerald-600

Find: indigo-500
Replace: emerald-400

Find: indigo-100
Replace: emerald-100

Find: indigo-50
Replace: emerald-50

Find: purple-600
Replace: teal-600

Find: purple-700
Replace: teal-700

Find: purple-500
Replace: teal-500

Find: purple-100
Replace: teal-100

Find: purple-50
Replace: teal-50
```

### Gradient Replacements
```
Find: from-indigo-600 to-purple-600
Replace: from-emerald-500 to-teal-500

Find: from-indigo-50 to-purple-50
Replace: from-emerald-50 to-teal-50

Find: from-blue-50 to-indigo-100
Replace: from-emerald-50 to-teal-100
```

### Text Colors
```
Find: text-indigo-600
Replace: text-emerald-600

Find: text-indigo-700
Replace: text-emerald-700

Find: text-indigo-100
Replace: text-emerald-100

Find: text-purple-600
Replace: text-teal-600

Find: text-purple-700
Replace: text-teal-700
```

### Background Colors
```
Find: bg-indigo-600
Replace: bg-emerald-500

Find: bg-indigo-700
Replace: bg-emerald-600

Find: bg-indigo-100
Replace: bg-emerald-100

Find: bg-indigo-50
Replace: bg-emerald-50

Find: bg-purple-50
Replace: bg-teal-50
```

### Border Colors
```
Find: border-indigo-
Replace: border-emerald-

Find: border-purple-
Replace: border-teal-
```

### Ring Colors
```
Find: ring-indigo-500
Replace: ring-emerald-500

Find: ring-indigo-600
Replace: ring-emerald-600
```

### Hover States
```
Find: hover:bg-indigo-
Replace: hover:bg-emerald-

Find: hover:text-indigo-
Replace: hover:text-emerald-
```

## Files to Update

1. `/components/DashboardHome.tsx`
2. `/components/FindTutors.tsx`
3. `/components/RequestSessionModal.tsx`
4. `/components/MySessions.tsx`
5. `/components/FeedbackModal.tsx`
6. `/components/MyProfile.tsx`
7. `/components/Notifications.tsx`
8. `/components/AdminDashboard.tsx`
9. `/components/AdminOverview.tsx`
10. `/components/AdminUsers.tsx`
11. `/components/AdminSessions.tsx`
12. `/components/AdminReports.tsx`

## Already Updated Files

✅ `/App.tsx` - Loading screen colors updated
✅ `/components/LoginPage.tsx` - Complete redesign with new color scheme
✅ `/components/StudentDashboard.tsx` - Header and navigation colors updated
✅ `/lib/mockData.ts` - Extended with more sample data

## Quick VS Code Method

1. Press `Ctrl+Shift+F` (or `Cmd+Shift+F` on Mac)
2. Click the `.*` button to enable regex
3. In "Find" field: `(indigo|purple)-(50|100|500|600|700)`
4. In "Replace" field: Use the replacements above manually
5. Replace all in each file

## Alternative: Manual Find & Replace

For each file, open it and:
1. Press `Ctrl+H` (or `Cmd+H` on Mac)
2. Use the replacements above
3. Click "Replace All"
4. Save the file

---

**Note**: The LoginPage.tsx has been completely redesigned and doesn't need color replacement - it already uses the new emerald color scheme.
