# Scenario Building Dashboard

A comprehensive dashboard for visualizing LCA (Life Cycle Assessment) data with interactive circular progress indicators and risk assessment tools.

## Features

### 🎯 Circular Progress Indicators
- **CO₂ Intensity**: Visualizes current carbon intensity vs baseline and targets
- **Energy Efficiency**: Shows energy efficiency metrics with progress tracking
- **Renewable Energy**: Displays renewable energy adoption progress
- **Carbon Footprint**: Tracks carbon footprint reduction goals

### 📊 Risk Assessment
- **Smelting & Refining**: High-risk area with 85% risk level
- **Energy Consumption**: Medium-risk area with 65% risk level
- **Grid Intensity**: Low-risk area with 45% risk level
- **Furnace Efficiency**: Medium-risk area with 75% risk level

### 🎨 Interactive Components
- Animated circular progress bars with smooth transitions
- Color-coded risk indicators (Red, Orange, Yellow, Green)
- Responsive design for all screen sizes
- Framer Motion animations throughout

## Components

### CircularProgress
Reusable circular progress indicator with:
- Animated progress rings
- Color-coded status indicators
- Baseline, current, and target value display
- Smooth animations with easing

### DataCard
Information cards for displaying:
- Current scenario analysis
- Optimization recommendations
- Structured data with labels and values
- Type-specific styling (current vs recommendations)

### RiskIndicator
Risk assessment components featuring:
- Circular progress visualization
- Color-coded risk levels
- Status indicators with icons
- Animated progress bars

## Usage

The dashboard automatically loads with sample LCA data and displays:
1. Main metrics grid with circular progress indicators
2. Risk assessment section with individual risk indicators
3. Detailed data cards for current analysis and recommendations
4. Interactive scenario builder showing progression from current to target state

## Data Structure

The dashboard uses the following data structure for LCA metrics:

```typescript
interface LCAData {
  co2Intensity: {
    current: number;
    baseline: number;
    target: number;
    unit: string;
  };
  energyEfficiency: {
    current: number;
    baseline: number;
    target: number;
    unit: string;
  };
  renewableEnergy: {
    current: number;
    baseline: number;
    target: number;
    unit: string;
  };
  carbonFootprint: {
    current: number;
    baseline: number;
    target: number;
    unit: string;
  };
}
```

## Styling

- Uses Tailwind CSS for styling
- Poppins font family for typography
- Gradient backgrounds and shadows for depth
- Hover effects and transitions for interactivity
- Responsive grid layouts

## Animations

All animations are powered by Framer Motion:
- Staggered entrance animations
- Smooth progress bar animations
- Hover effects and transitions
- Scale and opacity animations

