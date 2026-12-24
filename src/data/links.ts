import { person } from './cv';

/** Address of the CV file, including the base path of the site. */
export const cvUrl = `${import.meta.env.BASE_URL}${person.cvFile}`;
