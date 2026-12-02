import { Container } from "@/components/ui";

interface AnnouncementBarProps {
  message?: string;
}

/**
 * Minimal top announcement strip highlighting complimentary shipping terms.
 */
export function AnnouncementBar({
  message = "Complimentary shipping on orders over $100",
}: AnnouncementBarProps) {
  return (
    <div className="border-b border-border bg-surface text-primary">
      <Container className="flex h-9 items-center justify-center">
        <p className="text-center text-[11px] font-normal uppercase tracking-[0.18em] text-primary/90">
          {message}
        </p>
      </Container>
    </div>
  );
}
