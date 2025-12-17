import React from "react";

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
  return (
    <div className="accordion">
      {data.map((item) => (
        <AccordionItem item={item} />
      ))}
    </div>
  );
}

export default Accordion;
function AccordionItem({ item }) {
  return (
    <div key={item.id} className="accordion-item">
      <div className="accordion-item__header">{item.header}</div>
      <div className="accordion-item__content">{item.content}</div>
    </div>
  );
}
