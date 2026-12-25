---
colors:
  primitives:
    expressive:
      atardecer:
        "100": 32.3 90.7% 91.6%
        "300": 31.7 88.3% 73.1%
        "500": 30.6 82.5% 55.3%
        "700": 27.3 75.2% 41.2%
        "900": 27.5 77.4% 24.3%
      coqui:
        "100": 125.5 47.8% 91%
        "300": 127.6 45.8% 69.6%
        "500": 131.4 54.1% 40.2%
        "700": 132.1 57.5% 28.6%
        "900": 132.2 59% 16.3%
      noche:
        "100": 275.3 43.6% 92.4%
        "300": 273.1 37.7% 69.8%
        "500": 273 38.8% 40.4%
        "700": 273.2 42.4% 25.9%
        "900": 268.6 48.8% 16.9%
      primary:
        "100": 348.4 100% 93.9%
        "300": 348.7 100% 73.9%
        "500": 349.1 86% 52.4%
        "700": 348.3 84.9% 39%
        "900": 348 83.3% 23.5%
      secondary:
        "100": 202.8 70.7% 92%
        "300": 202 64.3% 72.5%
        "500": 202.4 56.3% 50.6%
        "700": 205 63.8% 36.9%
        "900": 205.7 61.4% 22.4%
      tertiary:
        "100": 57.2 91.5% 90.8%
        "300": 57 89.6% 73.5%
        "500": 57.1 87.6% 58.8%
        "700": 55.1 82.6% 40.6%
        "900": 55.1 82.9% 22.9%
    neutral:
      neutral:
        "100": 45 88.9% 89.4%
        "300": 44.1 65.3% 80.8%
        "500": 45 9% 56.5%
        "700": 204 13.9% 28.2%
        "900": 208.6 27.3% 15.1%
    status:
      danger:
        "100": 0 86.7% 94.1%
        "300": 0 80.4% 78%
        "500": 0 68.2% 53.1%
        "700": 0 68% 38%
        "900": 0 69.4% 21.8%
      success:
        "100": 125.5 47.8% 91%
        "300": 127.6 45.8% 69.6%
        "500": 131.4 54.1% 40.2%
        "700": 132.1 57.5% 28.6%
        "900": 132.2 59% 16.3%
      warning:
        "100": 32.3 90.7% 91.6%
        "300": 31.7 88.3% 73.1%
        "500": 30.6 82.5% 55.3%
        "700": 27.3 75.2% 41.2%
        "900": 27.5 77.4% 24.3%
  semantic:
    accent: "{color.expressive.tertiary.500}"
    accent-foreground: "{color.neutral.neutral.900}"
    background: "{color.neutral.neutral.100}"
    border: "{color.neutral.neutral.300}"
    card: "{color.expressive.secondary.100}"
    card-foreground: "{color.neutral.neutral.900}"
    destructive: "{color.status.danger.700}"
    destructive-foreground: "{color.neutral.neutral.100}"
    foreground: "{color.neutral.neutral.900}"
    input: "{color.neutral.neutral.300}"
    muted: "{color.neutral.neutral.300}"
    muted-foreground: "{color.neutral.neutral.700}"
    popover: "{color.neutral.neutral.100}"
    popover-foreground: "{color.neutral.neutral.900}"
    primary: "{color.expressive.primary.500}"
    primary-foreground: "{color.neutral.neutral.100}"
    ring: "{color.expressive.secondary.700}"
    secondary: "{color.expressive.secondary.500}"
    secondary-foreground: "{color.neutral.neutral.900}"
    success: "{color.status.success.700}"
    success-foreground: "{color.neutral.neutral.100}"
    warning: "{color.status.warning.500}"
    warning-foreground: "{color.neutral.neutral.900}"
components:
  button:
    secondary:
      outlineColor: foreground
      outlineWidth: 2px
      style: outline
    shadow: md
  menu:
    shadow: lg
description: Puerto Rico sky-blue and cream fan app with a punchy Bad Bunny red,
  sticker yellow and coquí green. It pairs chunky retro display type with heavy
  grotesk headings and typewriter body copy, drawn from the Tracking Bad Bunny
  campaign and the dithered concert GIFs.
font:
  acumin-pro:
    cssFamilyName: acumin-pro
    fallback: sans-serif
    source: adobe
    sourceFamilyId: nyty
  cooper-black-std:
    cssFamilyName: cooper-black-std
    fallback: serif
    source: adobe
    sourceFamilyId: pbzd
  courier-prime:
    cssFamilyName: courier-prime
    fallback: sans-serif
    source: adobe
    sourceFamilyId: xscx
id: 49e58778-6734-41e9-b3b4-7745a94313e7
radii:
  button: 9999px
  full: 9999px
  lg: 1rem
  md: 0.75rem
  none: 0px
  sm: 0.375rem
  xl: 1.5rem
spacing:
  2xl: 3rem
  3xl: 4.5rem
  lg: 1.5rem
  md: 1rem
  sm: 0.5rem
  xl: 2rem
  xs: 0.25rem
type:
  scale:
    body:
      fontKey: courier-prime
      fontSize: 1.0625rem
      fontStyle: normal
      letterSpacing: normal
      lineHeight: "1.53"
    caption:
      fontKey: acumin-pro
      fontSize: 0.875rem
      fontStyle: normal
      letterSpacing: 0.005em
      lineHeight: "1.3"
    display:
      fontKey: cooper-black-std
      fontSize: 3.875rem
      fontStyle: normal
      letterSpacing: -0.012em
      lineHeight: "1.04"
    heading:
      fontKey: acumin-pro
      fontSize: 1.75rem
      fontStyle: normal
      letterSpacing: -0.005em
      lineHeight: "1.19"
    label:
      fontKey: acumin-pro
      fontSize: 0.875rem
      fontStyle: normal
      letterSpacing: 0.005em
      lineHeight: "1.3"
    mono:
      fontKey: courier-prime
      fontSize: 0.875rem
      fontStyle: normal
      letterSpacing: normal
      lineHeight: "1.5"
  weights:
    body: 400
    caption: 600
    display: 400
    heading: 900
    label: 700
    mono: 700
version: 1
---

Puerto Rico sky-blue and cream fan app with a punchy Bad Bunny red, sticker yellow and coquí green. It pairs chunky retro display type with heavy grotesk headings and typewriter body copy, drawn from the Tracking Bad Bunny campaign and the dithered concert GIFs.