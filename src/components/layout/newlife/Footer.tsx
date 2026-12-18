export default function Footer() {
  return (
    <footer className="bg-teal text-cream py-6">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <p className="text-sm">
            © {new Date().getFullYear()} 新生命季刊. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
