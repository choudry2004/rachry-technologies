/** @param {{name:string,label:string,error?:string,hint?:React.ReactNode,children:React.ReactNode}} props */
export function FormField({ name, label, error, children, hint }) {
  return (
    <div className="ui-fields">
      <div className="flex items-baseline justify-between gap-2">
        <label htmlFor={name}>{label}</label>
        {hint}
      </div>
      {children}
      {error && (
        <span id={name + '-error'} className="type-small text-error">
          {error}
        </span>
      )}
    </div>
  );
}
