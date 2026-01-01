# Tasks: Modern Podcast Website

**Input**: Design documents from `/specs/001-podcast-website/`
**Prerequisites**: plan.md (Next.js static site), spec.md (4 user stories), research.md, data-model.md, contracts/

**Tests**: Tests are NOT requested in the feature specification - focusing on implementation tasks only.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 Initialize Next.js project with TypeScript and Tailwind CSS
- [ ] T002 [P] Configure next.config.js for static export with output: 'export'
- [ ] T003 [P] Setup ESLint, Prettier, and TypeScript configuration
- [ ] T004 [P] Create project directory structure: src/{components,pages,data,lib,types}, public/{images,audio}/episodes, tests/
- [ ] T005 [P] Install dependencies: @headlessui/react, @heroicons/react, @types/node
- [ ] T006 [P] Setup Playwright for E2E testing configuration

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T007 Create TypeScript type definitions in src/types/index.ts for Podcast, Episode, Host, FAQ interfaces
- [ ] T008 [P] Create sample podcast data file in src/data/podcast.json
- [ ] T009 [P] Create sample episodes data file in src/data/episodes.json with 20 mock episodes
- [ ] T010 [P] Create sample hosts data file in src/data/hosts.json
- [ ] T011 [P] Create sample FAQ data file in src/data/faq.json
- [ ] T012 [P] Create data loading utilities in src/lib/data.ts for getAllEpisodes, getFeaturedEpisode, etc.
- [ ] T013 [P] Setup global CSS with Tailwind imports in src/styles/globals.css
- [ ] T014 Create base Layout component in src/components/layout/Layout.tsx
- [ ] T015 [P] Create Navigation component in src/components/layout/Navigation.tsx
- [ ] T016 [P] Create SEO/Head component in src/components/common/SEO.tsx
- [ ] T017 [P] Add placeholder audio files to public/audio/episodes/ directory
- [ ] T018 [P] Add placeholder artwork to public/images/ directories

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Discover Featured Episode (Priority: P1) 🎯 MVP

**Goal**: Landing page with prominently displayed featured episode that visitors can immediately see and interact with

**Independent Test**: Visit homepage and verify featured episode displays with title, description, play button, and visual elements

### Implementation for User Story 1

- [ ] T019 [P] [US1] Create EpisodeCard component in src/components/episode/EpisodeCard.tsx for featured variant
- [ ] T020 [P] [US1] Create AudioPlayer component in src/components/episode/AudioPlayer.tsx with HTML5 audio
- [ ] T021 [P] [US1] Create Hero section component in src/components/common/Hero.tsx
- [ ] T022 [US1] Implement homepage in src/pages/index.tsx with featured episode layout
- [ ] T023 [US1] Implement getFeaturedEpisode logic in data utilities
- [ ] T024 [US1] Add responsive styling for featured episode display (mobile-first)
- [ ] T025 [US1] Integrate audio playback functionality with episode data
- [ ] T026 [US1] Add SEO metadata for homepage with podcast information

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - Browse All Episodes (Priority: P2)

**Goal**: Episodes page displaying all 20 episodes with titles, descriptions, and publication dates in organized format

**Independent Test**: Navigate to episodes page and verify all episodes are displayed with consistent formatting and metadata

### Implementation for User Story 2

- [ ] T027 [P] [US2] Create EpisodeGrid component in src/components/episode/EpisodeGrid.tsx
- [ ] T028 [P] [US2] Create EpisodeList component in src/components/episode/EpisodeList.tsx for list view
- [ ] T029 [P] [US2] Create episode filter/sort utilities in src/lib/utils.ts
- [ ] T030 [US2] Implement episodes listing page in src/pages/episodes/index.tsx
- [ ] T031 [US2] Implement individual episode pages in src/pages/episodes/[id].tsx using getStaticPaths
- [ ] T032 [US2] Add getStaticProps for episode data loading and static generation
- [ ] T033 [US2] Create episode detail view with full description and audio player
- [ ] T034 [US2] Add navigation between episodes (previous/next)
- [ ] T035 [US2] Implement responsive grid layout for episode browsing
- [ ] T036 [US2] Add episode search/filter functionality (by title/description)

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Learn About the Podcast (Priority: P3)

**Goal**: About page providing compelling information about podcast creators, mission, and value proposition

**Independent Test**: Visit about page and verify it provides clear information about podcast hosts and mission

### Implementation for User Story 3

- [ ] T037 [P] [US3] Create HostCard component in src/components/host/HostCard.tsx
- [ ] T038 [P] [US3] Create PodcastStats component in src/components/common/PodcastStats.tsx
- [ ] T039 [P] [US3] Create About content section components in src/components/about/
- [ ] T040 [US3] Implement about page in src/pages/about.tsx
- [ ] T041 [US3] Add host profiles with photos and bio information
- [ ] T042 [US3] Display podcast mission statement and value proposition
- [ ] T043 [US3] Add podcast statistics (total episodes, duration, start date)
- [ ] T044 [US3] Implement social media links and contact information
- [ ] T045 [US3] Add responsive layout for about page content

**Checkpoint**: User Stories 1, 2, and 3 should all work independently

---

## Phase 6: User Story 4 - Get Questions Answered (Priority: P3)

**Goal**: FAQ page with common questions organized by categories (General, Technical, Content)

**Independent Test**: Visit FAQ page and verify questions are organized by categories and easily scannable

### Implementation for User Story 4

- [ ] T046 [P] [US4] Create FAQItem component in src/components/faq/FAQItem.tsx with expandable sections
- [ ] T047 [P] [US4] Create FAQCategory component in src/components/faq/FAQCategory.tsx
- [ ] T048 [P] [US4] Create FAQ search component in src/components/faq/FAQSearch.tsx
- [ ] T049 [US4] Implement FAQ page in src/pages/faq.tsx
- [ ] T050 [US4] Group FAQ items by categories (General, Technical, Content)
- [ ] T051 [US4] Add accordion-style expand/collapse for answers
- [ ] T052 [US4] Implement FAQ search functionality
- [ ] T053 [US4] Add responsive mobile-friendly FAQ layout

**Checkpoint**: All user stories should now be independently functional

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T054 [P] Add 404 error page in src/pages/404.tsx
- [ ] T055 [P] Implement loading states for all components
- [ ] T056 [P] Add skeleton loading for episode cards and lists
- [ ] T057 [P] Optimize images with next/image component across all pages
- [ ] T058 [P] Add accessibility improvements (ARIA labels, keyboard navigation)
- [ ] T059 [P] Implement podcast subscription links (Apple Podcasts, Spotify, Google)
- [ ] T060 [P] Add social sharing functionality for episodes
- [ ] T061 [P] Create sitemap.xml generation for SEO
- [ ] T062 [P] Add RSS feed generation for podcast
- [ ] T063 [P] Performance optimization: bundle analysis and code splitting
- [ ] T064 [P] Add analytics integration (Google Analytics/Plausible)
- [ ] T065 [P] Cross-browser testing and compatibility fixes
- [ ] T066 Run build validation and quickstart.md verification

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-6)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3)
- **Polish (Phase 7)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - Reuses components from US1 but is independently testable
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 4 (P3)**: Can start after Foundational (Phase 2) - No dependencies on other stories

### Within Each User Story

- Component creation before page implementation
- Data utilities before component integration
- Core functionality before responsive styling
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational phase completes, all user stories can start in parallel (if team capacity allows)
- Components within a story marked [P] can run in parallel
- Different user stories can be worked on in parallel by different team members

---

## Parallel Example: User Story 1

```bash
# Launch all components for User Story 1 together:
Task: "Create EpisodeCard component in src/components/episode/EpisodeCard.tsx for featured variant"
Task: "Create AudioPlayer component in src/components/episode/AudioPlayer.tsx with HTML5 audio"
Task: "Create Hero section component in src/components/common/Hero.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1 (Featured Episode)
4. **STOP and VALIDATE**: Test homepage with featured episode independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo (MVP + Episodes)
4. Add User Story 3 → Test independently → Deploy/Demo (MVP + About)
5. Add User Story 4 → Test independently → Deploy/Demo (Complete site)
6. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1 (Homepage/Featured)
   - Developer B: User Story 2 (Episodes)
   - Developer C: User Story 3 & 4 (About/FAQ)
3. Stories complete and integrate independently

---

## Notes

- All tasks follow Next.js static site patterns with TypeScript
- Mobile-first responsive design required for all components
- Audio playback uses HTML5 audio with custom controls
- Static JSON data files replace database functionality
- Each user story delivers independent value
- [P] tasks work on different files/components with no dependencies
- Performance and accessibility requirements from constitution must be met
- Build output must be deployable to static hosting (CDN)
