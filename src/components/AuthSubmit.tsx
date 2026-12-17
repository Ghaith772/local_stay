import { Button } from "@/components/Button";

export function AuthSubmit({ pending, label, pendingLabel }: { pending: boolean; label: string; pendingLabel: string }) {
  return (
    <>
      <Button type="submit" className="support-submit" disabled={pending} aria-busy={pending}>
        {pending ? <span className="support-progress-mark" aria-hidden="true" /> : null}
        {pending ? pendingLabel : label}
      </Button>
      <span className="sr-only" role="status">{pending ? pendingLabel : ""}</span>
    </>
  );
}
