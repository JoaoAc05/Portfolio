import { useEffect, useId, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Project } from "../data/content";
import { tr, type Locale } from "../data/localized";
import { ProjectCard } from "./Shared";

type CarouselLayout = {
  positions: number[];
  visibleCount: number;
};

function nearestPosition(positions: number[], scrollLeft: number) {
  return positions.reduce(
    (nearest, position, index) =>
      Math.abs(position - scrollLeft) <
      Math.abs(positions[nearest] - scrollLeft)
        ? index
        : nearest,
    0
  );
}

/**
 * Scroll one project at a time. The available positions are measured from
 * the actual cards so navigation stays in sync at every viewport width.
 */
export default function DigitalProjectsCarousel({
  projects,
  locale,
}: {
  projects: Project[];
  locale: Locale;
}) {
  const viewport = useRef<HTMLDivElement>(null);
  const trackId = useId();
  const [layout, setLayout] = useState<CarouselLayout>({
    positions: [0],
    visibleCount: 1,
  });
  const [active, setActive] = useState(0);
  const { positions, visibleCount } = layout;

  useEffect(() => {
    const track = viewport.current;
    if (!track) return;

    function measure() {
      if (!track) return;

      const slides = Array.from(track.children) as HTMLElement[];
      if (!slides.length) return;

      const first = slides[0].getBoundingClientRect();
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      const offsets = [0];

      for (const slide of slides.slice(1)) {
        const offset = Math.min(
          maxScroll,
          Math.round(slide.getBoundingClientRect().left - first.left)
        );

        if (offset - offsets[offsets.length - 1] > 1) {
          offsets.push(offset);
        }
      }

      if (maxScroll - offsets[offsets.length - 1] > 1) {
        offsets.push(maxScroll);
      }

      setLayout({
        positions: offsets,
        visibleCount: Math.max(1, slides.length - offsets.length + 1),
      });
      setActive(nearestPosition(offsets, track.scrollLeft));
    }

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);

    return () => observer.disconnect();
  }, [projects.length]);

  function goTo(index: number) {
    const track = viewport.current;
    if (!track) return;

    const next = Math.min(Math.max(index, 0), positions.length - 1);
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    track.scrollTo({
      left: positions[next],
      behavior: reducedMotion ? "instant" : "smooth",
    });
  }

  const first = active + 1;
  const last = Math.min(projects.length, active + visibleCount);
  const range = first === last ? String(first) : first + "–" + last;

  return (
    <div className="digital-carousel">
      <div
        className="digital-carousel-track"
        data-digital-carousel=""
        id={trackId}
        ref={viewport}
        role="region"
        aria-label={tr(
          locale,
          "Digital experiences carousel",
          "Carrossel de experiências digitais"
        )}
        tabIndex={0}
        onScroll={event =>
          setActive(nearestPosition(positions, event.currentTarget.scrollLeft))
        }
        onKeyDown={event => {
          if (event.target !== event.currentTarget) return;

          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            goTo(active + (event.key === "ArrowRight" ? 1 : -1));
          }
        }}
      >
        {projects.map(project => (
          <div className="digital-carousel-slide" key={project.id}>
            <ProjectCard project={project} locale={locale} />
          </div>
        ))}
      </div>
      {positions.length > 1 && (
        <div className="digital-carousel-controls">
          <button
            type="button"
            className="digital-carousel-arrow"
            aria-label={tr(locale, "Previous project", "Projeto anterior")}
            aria-controls={trackId}
            disabled={active === 0}
            onClick={() => goTo(active - 1)}
          >
            <ChevronLeft size={22} aria-hidden />
          </button>
          <div className="digital-carousel-pagination">
            <div
              className="digital-carousel-dots"
              role="group"
              aria-label={tr(
                locale,
                "Carousel positions",
                "Posições do carrossel"
              )}
            >
              {positions.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  className="digital-carousel-dot"
                  aria-label={tr(
                    locale,
                    "Show from project " + (index + 1),
                    "Mostrar a partir do projeto " + (index + 1)
                  )}
                  aria-controls={trackId}
                  aria-current={index === active ? "true" : undefined}
                  onClick={() => goTo(index)}
                />
              ))}
            </div>
            <span
              className="digital-carousel-range"
              aria-live="polite"
              aria-atomic="true"
            >
              {range} {tr(locale, "of", "de")} {projects.length}
            </span>
          </div>
          <button
            type="button"
            className="digital-carousel-arrow"
            aria-label={tr(locale, "Next project", "Próximo projeto")}
            aria-controls={trackId}
            disabled={active === positions.length - 1}
            onClick={() => goTo(active + 1)}
          >
            <ChevronRight size={22} aria-hidden />
          </button>
        </div>
      )}
    </div>
  );
}
