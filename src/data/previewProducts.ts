import type { Product } from './products';

/** Preview-section products. Vorteks 4 fields are updated by preview_deploy. */
export const previewProducts: Product[] = [
  {
    id: 'v4',
    name: 'Vorteks 4',
    version: '4.0.1862.5',
    date: '12/01/2026',
    description:
      'An all-in-one application built from the ground up, drawing on the strengths of previous versions, with advanced features and a glimpse into the future of data analysis.',
    downloadUrl:
      'https://qualta.sharepoint.com/:u:/s/Qualta580/IQCtBiMDdexHSotQEStZ0DdcASkTIoM7uevlGyEWF9BflZU',
    sdkDownloadUrl:
      'https://qualta.sharepoint.com/:u:/s/Qualta580/IQCxh1f08lRkQqadQ1Rij317AVH5w8_XMrCJx0f9iB23lr0',
    modelsDownloadUrl:
      'https://qualta.sharepoint.com/:u:/s/Qualta580/IQDWmnsn4jI5TKf5OD9uZC8jAXHezGk_o43UWH3TMd6yFCs',
    basicModelsDownloadUrl:
      'https://qualta.sharepoint.com/:u:/s/Qualta580/IQCE5uyjP_BLRYE5Mr-nyw0nAR4OjAsPX8dYt7SxeXHlBAw',
    releaseNotesPath: '/preview/releases/v4',
    image: '/icon-transparent.png',
    accent: '#5b8def',
  },
  {
    id: 'v3',
    name: 'Vorteks 3',
    version: '3.3.49.4',
    date: '10/22/2026',
    description:
      'A comprehensive suite of three applications for data processing, storage, and visualization — refined over years of development for performance and depth of features.',
    downloadUrl:
      'https://qualta.sharepoint.com/:f:/s/Qualta580/IgAkIuosSu1IQrEydNa19mTEAfolsqnR6RanolkHNHXBbJk?e=tZItDu',
    releaseNotesPath: '/preview/releases/v3',
    image: '/vorteks_logo.png',
    accent: '#5b8def',
  },
];
