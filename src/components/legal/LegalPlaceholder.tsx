import { Container } from "@/components/layout/Container";

export interface LegalPlaceholderProps {
  title: string;
}

export function LegalPlaceholder({ title }: LegalPlaceholderProps) {
  return (
    <main className="flex-1 bg-bg1 py-pad-lg">
      <Container className="grid gap-pad-xs">
        <h1 className="text-header">{title}</h1>
        <p>This page is being prepared. Please check back soon.</p>
      </Container>
    </main>
  );
}
