/**
 * Tiny utility to merge class names conditionally.
 * Avoids adding a full clsx dependency.
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}
