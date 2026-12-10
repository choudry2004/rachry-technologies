import { forwardRef } from 'react';

import { classes } from '@/lib/classes.js';
/** Polymorphic action with a decorative duplicate for the roll animation. */
export const Button = forwardRef(function Button(
  { as: Tag = 'button', tone = 'solid', children, className, ...props },
  ref,
) {
  const text = typeof children === 'string';
  return (
    <Tag
      ref={ref}
      {...(Tag === 'button' ? { type: 'button' } : {})}
      {...props}
      data-tone={tone}
      className={classes('ui-button', className)}
    >
      {text ? (
        <span className="roll-window">
          <span className="roll-label">{children}</span>
          <span className="roll-echo" aria-hidden="true">
            {children}
          </span>
        </span>
      ) : (
        children
      )}
    </Tag>
  );
});
