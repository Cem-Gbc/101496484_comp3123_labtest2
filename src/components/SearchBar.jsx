import { useState } from 'react';

const QUICK = ['Toronto', 'London', 'Tokyo', 'Istanbul', 'New York'];

export default function SearchBar({ onSearch, loading }) {
  const [text, setText] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (text.trim()) onSearch(text);
  };

  return (
    <div className="search">
      <form onSubmit={submit} className="search-form">
        <input
          type="text"
          placeholder="Search a city (e.g. Toronto)"
          value={text}
          onChange={(e) => setText(e.target.value)}
          aria-label="City name"
        />
        <button type="submit" disabled={loading}>{loading ? '...' : 'Search'}</button>
      </form>
      <div className="chips">
        {QUICK.map((c) => (
          <button key={c} type="button" className="chip" onClick={() => onSearch(c)}>{c}</button>
        ))}
      </div>
    </div>
  );
}
