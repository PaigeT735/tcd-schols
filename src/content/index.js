import guide from './business-p1/guide.js';
import jan2021 from './business-p1/jan-2021.js';
import jan2022 from './business-p1/jan-2022.js';
import jan2023 from './business-p1/jan-2023.js';
import jan2025 from './business-p1/jan-2025.js';
import jan2026 from './business-p1/jan-2026.js';
import mock2027 from './business-p1/mock-2027.js';
import topicBank from './business-p1/topics.js';
import p1predicted from './business-p1/predicted-topics.js';
import p1kb from './business-p1/knowledge-base.js';
import p1flash from './business-p1/flashcards.js';

import p2guide from './business-p2/guide.js';
import p2jan2021 from './business-p2/jan-2021.js';
import p2jan2022 from './business-p2/jan-2022.js';
import p2jan2023 from './business-p2/jan-2023.js';
import p2jan2025 from './business-p2/jan-2025.js';
import p2jan2026 from './business-p2/jan-2026.js';
import p2mock2027 from './business-p2/mock-2027.js';
import p2notes570 from './business-p2/buu11570.js';
import p2notes580 from './business-p2/buu11580.js';
import p2strategy from './business-p2/strategy.js';
import p2flash from './business-p2/flashcards.js';

import mockSections from './business-p2-mock/index.js';
import cramP1 from './business-cram/paper-1.js';
import cramP2 from './business-cram/paper-2.js';
import { ECON_P1, ECON_P4, ECON_SHARED } from './econ-index.js';

export const SITE = { title: 'Schols Revision' };

/**
 * Subjects → papers → sittings (tabs).
 * Add a past paper by creating a file in src/content/<subject>-<paper>/ and
 * listing it in that paper's `sittings` array below.
 */
export const SUBJECTS = [
  {
    id: 'business',
    label: 'Business',
    icon: 'B',
    accent: 'business',
    papers: [
      {
        id: 'p1',
        label: 'Paper 1',
        title: 'Business Paper 1: General Paper',
        sittings: [guide, p1predicted, p1flash, p1kb, jan2021, jan2022, jan2023, jan2025, jan2026, mock2027, topicBank],
      },
      {
        id: 'p2',
        label: 'Paper 2',
        title: 'Business Paper 2: Sustainable Development and Management',
        sittings: [p2guide, p2strategy, p2notes570, p2notes580, p2flash, p2jan2021, p2jan2022, p2jan2023, p2jan2025, p2jan2026, p2mock2027],
      },
      {
        id: 'p2-mock',
        label: 'P2 Mock Exam',
        title: 'Business Paper 2 Mock Exam: twelve sections of notes',
        sittings: mockSections,
      },
      {
        id: 'cram',
        label: 'Pre-Exam Cram',
        title: 'Concise Study Guide – Pre-Exam Cram: all of Paper 1 and Paper 2 for a five-hour final revision',
        sittings: [cramP1, cramP2],
      },
    ],
  },
  {
    id: 'econ',
    label: 'Economics',
    icon: 'E',
    accent: 'econ',
    papers: [
      {
        id: 'p1',
        label: 'Paper 1',
        title: 'Economics Paper 1: Intermediate Microeconomics (XSCH3420)',
        sittings: ECON_P1,
      },
      {
        id: 'p4',
        label: 'Paper 4',
        title: 'Economics Paper 4: Quantitative Methods (XSCH3423)',
        sittings: ECON_P4,
      },
      {
        id: 'shared',
        label: 'Shared resources',
        title: 'Economics: shared resources for Papers 1 and 4',
        sittings: ECON_SHARED,
      },
    ],
  },
];
