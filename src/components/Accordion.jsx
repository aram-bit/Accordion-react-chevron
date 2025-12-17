import { ChevronDownIcon } from "@heroicons/react/16/solid";
import React, { useState } from "react";

function Accordion() {
  const data = [
    {
      id: 1,
      header: "What is React?",
      content: "React is a JavaScript library for building user interfaces.",
    },
    {
      id: 2,
      header: "What is a component?",
      content:
        "A component is a reusable piece of code that represents a part of a user interface.",
    },
    {
      id: 3,
      header: "What is state in React?",
      content:
        "State is an object that holds data that may change over the lifetime of a component.",
    },
  ];
  const [open, setOpen] = useState(null);
  return (
    <div className="accordion">
      {data.map((item) => (
        <AccordionItem
          id={item.id}
          setOpen={setOpen}
          key={item.id}
          open={open}
          header={item.header}
        >
          {item.content}
        </AccordionItem>
      ))}
      <AccordionItem
        setOpen={setOpen}
        open={open}
        id="4"
        header="Additional Question"
      >
        <p>Lorem ipsum dolor sit amet consectetur adipisicing.</p>
        <h1>Ask Question</h1>
      </AccordionItem>
    </div>
  );
}

export default Accordion;
function AccordionItem({ id, setOpen, open, children, header }) {
  const isOpen = open === id;
  return (
    <div className={`accordion-item ${isOpen ? "accordion__expanded" : ""}`}>
      <div className="accordion-item__header" onClick={() => setOpen(id)}>
        {header}
        <ChevronDownIcon className="accordion-item__chevron" />
      </div>
      <div className="accordion-item__content">{children}</div>
    </div>
  );
}
