import type { IconName } from '../components/Icon.astro';
import data from './site.json';

export interface Link {
  label: string;
  url: string;
  /** Optional icon shown next to the label. */
  icon?: IconName;
}

export interface Site {
  name: string;
  role: string;
  /** One string per paragraph. */
  bio: string[];
  /** Optional; shown next to the role when not empty. */
  location?: string;
  /** Optional; adds an "Email me" button on the home page and a footer icon. */
  email?: string;
  links: Link[];
}

/** Site-wide profile data. Edit the values in `site.json`; this file only adds types. */
export const site: Site = data as Site;
