// A small presentational wrapper used by all sections.
// Keeps layout consistent and demonstrates prop usage (title + children).
import React from 'react';

export default function SectionCard({ title, children }) {
  // title: string shown in header
  // children: content (form / display block)
  return (
    <section className="card">
      <div className="cardHeader">
        <h2>{title}</h2>
      </div>
      <div className="cardBody">{children}</div>
    </section>
  );
}
