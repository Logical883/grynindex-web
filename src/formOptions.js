// Answer lists shared by the enquiry forms and the student tools.
import { destinationsSection } from './content'

export const QUALIFICATIONS = ['Secondary school certificate (e.g. WASSCE, NECO)', 'Diploma / OND', 'HND', 'Bachelor’s degree', 'Master’s degree', 'Doctorate', 'Other']
export const LEVELS = ['Foundation or pathway programme', 'Undergraduate (bachelor’s)', 'Postgraduate taught (master’s)', 'Postgraduate research (PhD)', 'Diploma or vocational', 'Not sure yet']
export const METHODS = ['In person (Ikeja office, by appointment)', 'Phone call', 'WhatsApp', 'Video call', 'Email']
export const INTAKES = ['January', 'February', 'April / May', 'July', 'September', 'Not sure yet']
export const DESTINATIONS = [...destinationsSection.items.map((d) => d.name), 'Another destination', 'Not sure yet']
