import React, { useState } from "react";

export function Select({ children, className, value, onValueChange }) {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className={`relative ${className}`}>
      {React.Children.map(children, child => 
        React.cloneElement(child, { 
          isOpen, 
          setIsOpen,
          value,
          onValueChange 
        })
      )}
    </div>
  );
}

export function SelectTrigger({ children, className, isOpen, setIsOpen, value }) {
  return (
    <button
      className={`flex w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      onClick={() => setIsOpen(!isOpen)}
    >
      <span>{value ? children : "Selecciona una opción"}</span>
      <svg
        className="h-4 w-4 opacity-50"
        fill="none"
        height="24"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        viewBox="0 0 24 24"
        width="24"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </button>
  );
}

export function SelectValue({ children, className }) {
  return <span className={className}>{children}</span>;
}

export function SelectContent({ children, className, isOpen, setIsOpen, onValueChange }) {
  if (!isOpen) return null;
  
  return (
    <div 
      className={`absolute z-50 mt-1 w-full min-w-[8rem] overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 ${className}`}
      onClick={(e) => e.stopPropagation()}
    >
      <div className="p-1">
        {React.Children.map(children, child =>
          React.cloneElement(child, {
            onClick: () => {
              onValueChange(child.props.value);
              setIsOpen(false);
            }
          })
        )}
      </div>
    </div>
  );
}

export function SelectItem({ children, className, onClick, value }) {
  return (
    <div
      className={`relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 ${className}`}
      onClick={onClick}
    >
      <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
        <svg
          className="h-4 w-4"
          fill="none"
          height="24"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          width="24"
        >
          <path d="M5 12l5 5l10 -10" />
        </svg>
      </span>
      {children}
    </div>
  );
}