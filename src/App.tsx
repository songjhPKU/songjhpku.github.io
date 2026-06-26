import { useEffect, useMemo, useState } from "react";
import type * as React from "react";
import { aboutSlides, home, nav, works, type ActionLink, type InlineSegment, type WorkItem } from "./data/site";

const isExternal = (href: string) => /^(https?:|mailto:)/.test(href);

type AppLinkProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  navigate?: (href: string) => void;
};

function AppLink({ href, navigate, children, ...props }: AppLinkProps) {
  const external = isExternal(href);

  return (
    <a
      href={href}
      {...props}
      target={external && href.startsWith("http") ? "_blank" : props.target}
      rel={external && href.startsWith("http") ? "noreferrer" : props.rel}
      onClick={(event) => {
        props.onClick?.(event);
        if (
          !external &&
          navigate &&
          !event.defaultPrevented &&
          event.button === 0 &&
          !event.metaKey &&
          !event.ctrlKey &&
          !event.shiftKey &&
          !event.altKey
        ) {
          event.preventDefault();
          navigate(href);
        }
      }}
    >
      {children}
    </a>
  );
}

function RichInline({ segments, navigate }: { segments: InlineSegment[]; navigate?: (href: string) => void }) {
  return (
    <>
      {segments.map((segment, index) => {
        if (segment.break) {
          return <br key={index} />;
        }

        let content: React.ReactNode = segment.text;
        if (segment.strong) {
          content = <strong>{content}</strong>;
        }
        if (segment.sup) {
          content = <sup>{content}</sup>;
        }
        if (segment.href) {
          return (
            <AppLink className="inline-link" href={segment.href} key={index} navigate={navigate}>
              {content}
            </AppLink>
          );
        }

        return <span key={index}>{content}</span>;
      })}
    </>
  );
}

function usePath() {
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    const handlePop = () => setPath(window.location.pathname);
    window.addEventListener("popstate", handlePop);
    return () => window.removeEventListener("popstate", handlePop);
  }, []);

  const navigate = (href: string) => {
    if (window.location.pathname !== href) {
      window.history.pushState(null, "", href);
      setPath(window.location.pathname);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return { path: path.replace(/\/$/, "") || "/", navigate };
}

function NavBar({ path, navigate }: { path: string; navigate: (href: string) => void }) {
  const [open, setOpen] = useState(false);
  const isHome = path === "/";
  const isWork = path === "/all-posts" || path.startsWith("/work/");
  const isAbout = path === "/contact";

  useEffect(() => setOpen(false), [path]);

  return (
    <header className="navigation-bar">
      <div className="nav-container">
        <AppLink
          aria-current={isHome ? "page" : undefined}
          className={`brand ${isHome ? "w-current" : ""}`}
          href="/"
          navigate={navigate}
        >
          <span className="site-name">Jiahe Song</span>
          <span className="site-name chinese-name">宋家和</span>
        </AppLink>
        <nav aria-label="Main navigation" className={`navigation-menu ${open ? "is-open" : ""}`}>
          <AppLink
            aria-current={isHome ? "page" : undefined}
            className={`navigation-link ${isHome ? "w-current" : ""}`}
            href="/"
            navigate={navigate}
          >
            Home
          </AppLink>
          <AppLink
            aria-current={isWork ? "page" : undefined}
            className={`work-navi ${isWork ? "w-current" : ""}`}
            href="/all-posts"
            navigate={navigate}
          >
            Work
          </AppLink>
          <AppLink className="cv-provigator" href={nav.cv}>
            CV
          </AppLink>
          <AppLink className="contact" href={nav.email}>
            Contact
          </AppLink>
          <AppLink
            aria-current={isAbout ? "page" : undefined}
            className={`about-me-navi ${isAbout ? "w-current" : ""}`}
            href="/contact"
            navigate={navigate}
          >
            About me
          </AppLink>
        </nav>
        <button
          aria-expanded={open}
          aria-label="Toggle menu"
          className="menu-button"
          onClick={() => setOpen((value) => !value)}
          type="button"
        >
          <span className="hamburger" />
        </button>
      </div>
    </header>
  );
}

function HomePage({ navigate }: { navigate: (href: string) => void }) {
  return (
    <main className="content-wrapper-copy">
      <div className="container-2">
        <div className="home-row">
          <section className="home-copy">
            <h1 className="heading">
              <strong>{home.title}</strong>
            </h1>
            <p className="paragraph">
              <RichInline segments={home.intro} navigate={navigate} />
            </p>
            <AppLink className="emai-button button" href={nav.email}>
              <strong>✉️I'm looking for Ph.D. opportunity in 25Fall or Internship from now!🔭</strong>
            </AppLink>
            <AppLink className="button-2 button" href="/all-posts" navigate={navigate}>
              View my work ➡
            </AppLink>
            <AppLink className="email-me button" href={home.cv}>
              Get my Curriculum Vitae ➡
            </AppLink>
            <AppLink className="email-me-copy button" href={nav.email}>
              Send me an Email ➡
            </AppLink>
            <AppLink className="more-about-me button" href="/contact" navigate={navigate}>
              More about me ➡
            </AppLink>
          </section>
          <figure className="content-column">
            <img alt={home.profileAlt} src={home.profileImage} />
          </figure>
        </div>
      </div>
    </main>
  );
}

function ActionButton({
  action,
  className = "button-4",
  navigate,
}: {
  action: ActionLink;
  className?: string;
  navigate?: (href: string) => void;
}) {
  return (
    <AppLink className={`${className} button`} href={action.href} navigate={navigate}>
      {action.label}
    </AppLink>
  );
}

function WorkCard({ work, navigate }: { work: WorkItem; navigate: (href: string) => void }) {
  return (
    <article className="collection-item">
      <AppLink className="work-image-link" href={`/work/${work.slug}`} navigate={navigate}>
        <img alt={work.title} className="image-4" src={work.cover} />
      </AppLink>
      <div className="div-block-2">
        <h1 className="heading-3">{work.title}</h1>
        <div className="rich-text-block-2">
          <p>
            <RichInline segments={work.authors} navigate={navigate} />
          </p>
        </div>
        <img alt={work.statusAlt} className="status-image" src={work.statusImage} />
        <div className="div-block-3">
          {work.actions.map((action) => (
            <ActionButton action={action} key={action.label} navigate={navigate} />
          ))}
          <ActionButton action={{ label: "More", href: `/work/${work.slug}` }} navigate={navigate} />
        </div>
      </div>
    </article>
  );
}

function WorkListPage({ navigate }: { navigate: (href: string) => void }) {
  return (
    <main className="collection-list-wrapper">
      <div className="work-list">
        {works.map((work) => (
          <WorkCard key={work.slug} navigate={navigate} work={work} />
        ))}
      </div>
    </main>
  );
}

function Slider({
  images,
  labels,
  className,
}: {
  images: string[];
  labels?: string[];
  className: "work-slider" | "about-slider";
}) {
  const [active, setActive] = useState(0);
  const total = images.length;

  const goTo = (nextIndex: number) => {
    setActive((nextIndex + total) % total);
  };

  useEffect(() => {
    setActive(0);
  }, [images]);

  return (
    <section aria-roledescription="carousel" className={`slider-3 ${className}`}>
      <div className="slider-mask">
        {images.map((image, index) => (
          <div aria-hidden={active !== index} className={`slide ${active === index ? "is-active" : ""}`} key={image}>
            <div className="div-block">
              <img alt={labels?.[index] ?? ""} className={className === "about-slider" ? "image-5" : "image-3"} src={image} />
              {labels?.[index] ? <h1 className="heading-5">{labels[index]}</h1> : null}
            </div>
          </div>
        ))}
      </div>
      <button aria-label="Previous slide" className="slider-arrow slider-arrow-left" onClick={() => goTo(active - 1)} type="button">
        ‹
      </button>
      <button aria-label="Next slide" className="slider-arrow slider-arrow-right" onClick={() => goTo(active + 1)} type="button">
        ›
      </button>
      <div aria-label="Slide navigation" className="slider-nav">
        {images.map((image, index) => (
          <button
            aria-label={`Show slide ${index + 1}`}
            className={`slider-dot ${active === index ? "is-active" : ""}`}
            key={`${image}-dot`}
            onClick={() => goTo(index)}
            type="button"
          >
            {index + 1}
          </button>
        ))}
      </div>
    </section>
  );
}

function WorkDetailPage({ navigate, work }: { navigate: (href: string) => void; work: WorkItem }) {
  return (
    <main className="section-2">
      <div className="work-container">
        <AppLink className="back button" href="/all-posts" navigate={navigate}>
          ⬅ back
        </AppLink>
        <h1 className="heading-2">{work.title}</h1>
        <div className="slice" />
        <Slider className="work-slider" images={work.slides} />
        <p className="paragraph-2">{work.description}</p>
        <div className="slicebottom" />
        {work.detailActions.length > 0 ? (
          <div className="bottom-nav">
            {work.detailActions.map((action, index) => (
              <ActionButton
                action={action}
                className={index === 0 ? "button-3" : index === 1 ? "posterbottom" : "demo-bottom"}
                key={action.label}
                navigate={navigate}
              />
            ))}
          </div>
        ) : null}
      </div>
    </main>
  );
}

function AboutPage() {
  return (
    <main className="aboutme">
      <div className="container-2">
        <h1>I'm a/an ...</h1>
        <Slider
          className="about-slider"
          images={aboutSlides.map((slide) => slide.image)}
          labels={aboutSlides.map((slide) => slide.title)}
        />
      </div>
    </main>
  );
}

function NotFoundPage({ navigate }: { navigate: (href: string) => void }) {
  return (
    <main className="section-2">
      <div className="work-container">
        <AppLink className="back button" href="/all-posts" navigate={navigate}>
          ⬅ back
        </AppLink>
        <h1 className="heading-2">Page not found</h1>
      </div>
    </main>
  );
}

export default function App() {
  const { path, navigate } = usePath();
  const slug = path.startsWith("/work/") ? path.split("/")[2] : "";
  const work = useMemo(() => works.find((item) => item.slug === slug), [slug]);

  useEffect(() => {
    if (path === "/") {
      document.title = "Blog Home";
    } else if (path === "/all-posts") {
      document.title = "All posts";
    } else if (path === "/contact") {
      document.title = "Contact";
    } else if (work) {
      document.title = "Jiahe Song";
    }
  }, [path, work]);

  let page: React.ReactNode;
  if (path === "/") {
    page = <HomePage navigate={navigate} />;
  } else if (path === "/all-posts") {
    page = <WorkListPage navigate={navigate} />;
  } else if (path === "/contact") {
    page = <AboutPage />;
  } else if (work) {
    page = <WorkDetailPage navigate={navigate} work={work} />;
  } else {
    page = <NotFoundPage navigate={navigate} />;
  }

  return (
    <>
      <NavBar navigate={navigate} path={path} />
      {page}
    </>
  );
}
