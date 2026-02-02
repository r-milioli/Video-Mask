export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container flex h-14 items-center justify-center text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} Video Mask. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
