---
name: Bangô King's
description: A bold restaurant homepage shaped by the shop's nighttime storefront and the food on its menu.
colors:
  ink: "#151310"
  cream: "#f7f0e2"
  gold: "#ffda61"
typography:
  display:
    fontFamily: "Barlow Condensed, sans-serif"
    fontSize: "clamp(5rem, 8vw, 8.65rem)"
    fontWeight: 800
    lineHeight: 0.86
    letterSpacing: "-0.025em"
  body:
    fontFamily: "DM Sans Variable, sans-serif"
    fontSize: "1rem"
rounded:
  control: "5px"
components:
  button-gold:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 19px"
    height: "54px"
  button-dark:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cream}"
    rounded: "{rounded.control}"
    padding: "0 19px"
    height: "54px"
---

# Design System for Bangô King's

## Overview

The nighttime storefront sets the palette. Warm ink frames food photography, cream provides a brighter break at the menu, and crown gold marks the actions and location.

## Colors

Use cream for display text on ink and ink for text on cream or gold. Gold connects the crown, ordering buttons, and visit section.

## Typography

Barlow Condensed 800 sets uppercase display and category headings. DM Sans carries descriptions, navigation, and actions. Let headlines break into short lines and keep supporting copy close to its action.

## Layout

The desktop hero places copy alongside a full-bleed photo. On mobile, the photo sits above the copy, and the menu examples stack on narrow screens. The interior layout uses a 1280px content maximum.

## Elevation & Depth

The crown has dimensional edges and a soft shadow. The story photos overlap with an ink border that distinguishes the front image.

## Shapes

Controls and photo crops share a 5px corner radius. The crown is circular and set in perspective.

## Components

Ordering and visiting appear together in the hero. Direction links lead to the address and route. The mobile menu opens below its trigger and closes on Escape or navigation. The crown responds to pointer movement on compatible devices and stays still when reduced motion is requested.
