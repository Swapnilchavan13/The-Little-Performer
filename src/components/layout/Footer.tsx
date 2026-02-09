import { Heart } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 px-5 md:px-8 bg-tlp-charcoal text-tlp-cream">
      <div className="container-wide mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-serif text-lg">The Little Performers</span>
          </div>
          
          <div className="flex items-center gap-1 text-sm text-tlp-cream/70">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-primary fill-primary" />
            <span>in Dehradun</span>
          </div>
          
          <p className="text-sm text-tlp-cream/70">
            © {currentYear} The Little Performers. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
