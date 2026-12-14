"use client";

import { useId, useRef, useState } from "react";
import Link from "next/link";
import { FiChevronDown } from "react-icons/fi";
import { serviceGroups } from "@/app/resources/services";

export function ServicesMenu() {
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const pointerOpened = useRef(false);

  function close() {
    pointerOpened.current = false;
    setOpen(false);
  }

  return (
    <div
      className="portfolio-services-menu"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") {
          pointerOpened.current = true;
          setOpen(true);
        }
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse" && (!event.currentTarget.contains(document.activeElement) || document.activeElement === trigger.current)) close();
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          close();
          trigger.current?.focus();
        }
      }}
    >
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => {
          if (pointerOpened.current) pointerOpened.current = false;
          else setOpen((value) => !value);
        }}
      >
        Services <FiChevronDown aria-hidden="true" />
      </button>
      <div id={id} className="portfolio-services-popover" hidden={!open}>
        <div className="portfolio-services-columns">
          {serviceGroups.map((group) => (
            <div key={group.id}>
              <Link href={`/#${group.id}`} onClick={close}>{group.title}</Link>
              <p>{group.intro}</p>
              <ul>
                {group.items.map((item, index) => (
                  <li key={item}><Link href={`/#${group.id}-${index + 1}`} onClick={close}>{item}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Link className="portfolio-all-services" href="/#services" onClick={close}>Explore all services</Link>
      </div>
    </div>
  );
}
