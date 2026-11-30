import en from './en.json';
import cs from './cs.json';
import el from './el.json';

export const translations = {
    en,
    cs,
    el
};

export type Locale = keyof typeof translations;
