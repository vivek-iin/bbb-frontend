export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

export const TABS = {
  SINGLE: 'single',
  BATCH: 'batch',
  FILE: 'file'
};

export const BATCH_FORMATS = {
  MANUAL: 'manual',
  CSV: 'csv'
};

export const SAMPLE_MOLECULES = [
  'CCO,Ethanol',
  'c1ccccc1,Benzene',
  'CC(=O)OC1=CC=CC=C1C(=O)O,Aspirin',
  'CN1C=NC2=C1C(=O)N(C(=O)N2C)C,Caffeine',
  'CC(C)CC1=CC=C(C=C1)C(C)C(=O)O,Ibuprofen'
];

export const CAFFEINE_SMILES = 'CN1C=NC2=C1C(=O)N(C(=O)N2C)C';

export const JSME_CONFIG = {
  options: "query,hydrogens"
};