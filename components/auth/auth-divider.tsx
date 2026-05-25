import { FieldSeparator } from "@/components/ui/field";

export function AuthDivider() {
  return (
    <FieldSeparator className="*:data-[slot=field-separator-content]:bg-card">
      <span className="px-3 text-xs text-muted-foreground uppercase tracking-wide">
        or continue with email
      </span>
    </FieldSeparator>
  );
}
