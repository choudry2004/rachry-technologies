import { forwardRef } from 'react';

import { classes } from '@/lib/classes.js';
/** Build a ref-forwarding primitive with semantic defaults. */
export const element = (tag, base, defaults = {}) =>
  forwardRef(function Element({ as: Tag = tag, className, ...props }, ref) {
    return <Tag {...defaults} ref={ref} className={classes(base, className)} {...props} />;
  });
