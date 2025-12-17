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
          item={item}
          setOpen={setOpen}
          key={item.id}
          open={open}
        />
      ))}
    </div>
  );
}

export default Accordion;
function AccordionItem({ item, setOpen, open }) {
  const isOpen = open === item.id;
  return (
    <div className={`accordion-item ${isOpen ? "accordion__expanded" : ""}`}>
      <div className="accordion-item__header" onClick={() => setOpen(item.id)}>
        {item.header}
        <ChevronDownIcon className="accordion-item__chevron" />
      </div>
      <div className="accordion-item__content">{item.content}</div>
    </div>
  );
}
