// Componentes de sidebar simplificados para evitar conflictos
export function Sidebar({ children, className }) {
  return <div className={className}>{children}</div>;
}
export function SidebarContent({ children, className }) {
  return <div className={className}>{children}</div>;
}
export function SidebarGroup({ children, className }) {
  return <div className={className}>{children}</div>;
}
export function SidebarGroupContent({ children, className }) {
  return <div className={className}>{children}</div>;
}
export function SidebarMenu({ children, className }) {
  return <div className={className}>{children}</div>;
}
export function SidebarMenuItem({ children, className }) {
  return <div className={className}>{children}</div>;
}
export function SidebarMenuButton({ children, className, asChild, ...props }) {
  if (asChild) {
    return <div className={className} {...props}>{children}</div>;
  }
  return <button className={className} {...props}>{children}</button>;
}
export function SidebarHeader({ children, className }) {
  return <div className={className}>{children}</div>;
}
export function SidebarFooter({ children, className }) {
  return <div className={className}>{children}</div>;
}
export function SidebarProvider({ children }) {
  return <>{children}</>;
}
export function SidebarTrigger({ className, onClick, children }) {
  return (
    <button className={className} onClick={onClick}>
      {children || '☰'}
    </button>
  );
}