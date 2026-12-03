import { ButtonLink, Container, Eyebrow } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="py-24">
      <Eyebrow>404</Eyebrow>
      <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-ink">This page does not exist</h1>
      <p className="mt-4 max-w-xl text-lg text-muted">The link may be old, or the address may have a typo.</p>
      <div className="mt-8">
        <ButtonLink href="/">Back to home</ButtonLink>
      </div>
    </Container>
  );
}
