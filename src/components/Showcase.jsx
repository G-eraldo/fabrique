"use client";

import { projects } from "@/lib/projects";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";

const number = (value) => String(value).padStart(2, "0");

export default function Showcase() {
  const [index, setIndex] = useState(0);
  const start = useRef(null);
  const activeSite = useRef(null);
  const project = projects[index];

  function move(direction) {
    setIndex(
      (current) => (current + direction + projects.length) % projects.length,
    );
  }

  return (
    <section
      className="showcase"
      aria-label="Sélection de projets web"
      aria-roledescription="carrousel"
      onKeyDown={(event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        if (event.target === activeSite.current) {
          requestAnimationFrame(() =>
            activeSite.current?.focus({ preventScroll: true }),
          );
        }
        move(event.key === "ArrowRight" ? 1 : -1);
      }}
      onTouchStart={(event) => {
        start.current = event.touches.length === 1 ? event.touches[0] : null;
      }}
      onTouchCancel={() => {
        start.current = null;
      }}
      onTouchEnd={(event) => {
        if (!start.current) return;
        const { clientX, clientY } = event.changedTouches[0];
        const distance = clientX - start.current.clientX;
        if (
          Math.abs(distance) >
          Math.max(48, Math.abs(clientY - start.current.clientY))
        ) {
          move(distance < 0 ? 1 : -1);
        }
        start.current = null;
      }}
    >
      <div className="stage">
        {projects.map(({ image, id, url, title }, i) => {
          const offset = (i - index + projects.length) % projects.length;
          const position =
            offset === 0
              ? "active"
              : offset === 1
                ? "next"
                : offset === projects.length - 1
                  ? "prev"
                  : "back";
          const screen = (
            <>
              <span className="browser-strip" aria-hidden="true">
                <i />
                {new URL(url).hostname.replace("www.", "")}
                <ArrowUpRight />
              </span>
              <Image
                src={image}
                alt={"Accueil du site " + title}
                width={1280}
                height={720}
                unoptimized
                preload={i === 0}
                loading={i === 0 ? undefined : "eager"}
                draggable={false}
              />
            </>
          );
          return (
            <div
              className="screen"
              data-position={position}
              key={id}
              aria-hidden={position === "back"}
            >
              {i === index ? (
                <a
                  ref={activeSite}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={"Visiter " + title + " dans un nouvel onglet"}
                >
                  {screen}
                </a>
              ) : (
                <button
                  type="button"
                  aria-label={"Afficher " + title}
                  tabIndex={-1}
                  onClick={() => setIndex(i)}
                >
                  {screen}
                </button>
              )}
            </div>
          );
        })}
      </div>
      <div className="showcase-bar">
        <button
          type="button"
          onClick={() => move(-1)}
          aria-label="Projet précédent"
        >
          <ArrowLeft aria-hidden="true" />
        </button>
        <div className="project-caption" aria-live="polite" aria-atomic="true">
          <span className="counter">
            {number(index + 1)} / {number(projects.length)}
          </span>
          <h2>{project.title}</h2>
        </div>
        <button
          type="button"
          onClick={() => move(1)}
          aria-label="Projet suivant"
        >
          <ArrowRight aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
