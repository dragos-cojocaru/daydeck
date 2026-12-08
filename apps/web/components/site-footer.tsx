import Image from "next/image";
import Link from "next/link";
import githubLogoBlack from "@/assets/brand/github/github-invertocat-black-clearspace.svg";
import githubLogoWhite from "@/assets/brand/github/github-invertocat-white-clearspace.svg";
import { BufferLink } from "./buffer-link";
import { ThemeMenu } from "./theme-menu";

const REPO_URL = "https://github.com/dragos-cojocaru/daydeck";

const footerLink =
  "inline-flex min-h-11 items-center underline underline-offset-3 hover:text-foreground md:pointer-fine:min-h-8";

/**
 * Shown on every page: the app is built on Buffer's API, not made by Buffer, links to the privacy
 * page and the public code, and the theme menu. Its controls stay 44px tall for fingers and
 * shrink to 32px for a mouse from 768px. On a narrow phone the sentence wraps first.
 */
export function SiteFooter() {
  return (
    <footer className="flex flex-wrap items-center justify-center gap-x-4 px-4 py-2 text-center text-muted-foreground text-sm md:py-3">
      <span>
        {/* Plain spaces around the link, the same as between the other words. */}
        Built on the <BufferLink /> API. <span>Not affiliated with or endorsed by Buffer.</span>
      </span>
      <Link href="/privacy" className={footerLink}>
        Privacy
      </Link>
      <a
        href={REPO_URL}
        // The name starts with the visible word (WCAG 2.5.3) and warns about the new tab.
        aria-label="GitHub, Daydeck's code (opens in a new tab)"
        target="_blank"
        rel="noopener noreferrer"
        className={`${footerLink} gap-1`}
      >
        {/* GitHub's own files, unchanged (brand.github.com/foundations/logo): only black or white,
            for the most contrast in each theme. The Clearspace files hold the logo's empty space. */}
        <Image
          src={githubLogoBlack}
          alt=""
          width={20}
          height={20}
          className="shrink-0 dark:hidden"
        />
        <Image
          src={githubLogoWhite}
          alt=""
          width={20}
          height={20}
          className="hidden shrink-0 dark:block"
        />
        GitHub
      </a>
      <ThemeMenu />
    </footer>
  );
}
