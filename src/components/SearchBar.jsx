import { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [text, setText] = useState("");

  const submit = (e) => {
    e.preventDefault();            // stop the page from reloading
    if (text.trim()) onSearch(text.trim());
  };

  return (
    <form className="search" onSubmit={submit}>
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Search a dish, e.g. pasta, paneer, cake..." />
      <button type="submit">Search</button>
    </form>
  );
}
