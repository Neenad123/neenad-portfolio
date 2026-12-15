/**
 * Testimonials — leave the array empty and the section stays hidden.
 * Only add genuine, attributable feedback (name, role/company, quote, optional source link).
 */

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  source?: string;
};

export const testimonials: Testimonial[] = [];
export const showTestimonials = testimonials.length > 0;
