---
inclusion: always
name: project-structure
description: File organization and naming
---

# Project Structure

src/
  components/
    layout/           -> Header, Footer, TabNavigation, Hero
    course-mapper/    -> CourseMapper, CourseCard, MajorSelector, FilterBar
    ge-comparison/    -> GEComparison, GEAreaCard
    decision-helper/  -> DecisionHelper, StepCard, RecommendationCard
    ui/               -> Reusable: Button, Card, Badge, SearchInput
  data/               -> Static JSON data files only
  types/              -> TypeScript interfaces only
  hooks/              -> Custom React hooks
  utils/              -> Pure utility functions
  constants/          -> App-wide constants (colors, links, labels)
  App.tsx             -> Root component, imports and layout only
  main.tsx            -> Entry point, do not edit
  index.css           -> Tailwind import, do not edit
