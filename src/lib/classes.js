/** Join optional CSS class names in declaration order. */
export const classes = (...names) => names.filter(Boolean).join(' ');
