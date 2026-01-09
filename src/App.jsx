import React, {
  useState,
  useMemo,
  useCallback,
  memo,
} from "react";


const MemoChild = memo(({ value }) => {
  console.log("MemoChild Rendered");
  return <h3>Child Value: {value}</h3>;
});


const MemoButton = memo(({ onClick }) => {
  console.log("MemoButton Rendered");
  return <button onClick={onClick}>Increment</button>;
});


const SearchList = memo(({ data }) => {
  console.log("SearchList Rendered");
  return (
    <ul>
      {data.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
});

function App() {
 
  const [count, setCount] = useState(0);
  const [filter, setFilter] = useState("");
  const [search, setSearch] = useState("");

  
  const expensiveValue = useMemo(() => {
    console.log("Expensive Calculation Running");
    let sum = 0;
    for (let i = 0; i < 50000000; i++) {
      sum += i;
    }
    return sum;
  }, []);

 
  const increment = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []);

  /* =====================================================
     Mini Project 1: List Filtering
  ===================================================== */
  const items = ["Apple", "Banana", "Orange", "Mango", "Grapes"];

  const filteredItems = useMemo(() => {
    console.log("Filtering List");
    return items.filter((item) =>
      item.toLowerCase().includes(filter.toLowerCase())
    );
  }, [filter]);

  /* =====================================================
     Mini Project 3: Search Suggestions
  ===================================================== */
  const searchResults = useMemo(() => {
    return items.filter((item) =>
      item.toLowerCase().startsWith(search.toLowerCase())
    );
  }, [search]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Day 25 – React Performance Optimization</h1>

      {/* =====================================================
          TASK 3, 4, 5: React.memo Demo
      ===================================================== */}
      <h2>React.memo Example</h2>
      <MemoChild value={count} />
      <button onClick={increment}>Increase Parent Count</button>

      <hr />

      {/* =====================================================
          Mini Project 2: Counter with Memoized Button
      ===================================================== */}
      <h2>Mini Project 2: Memoized Counter</h2>
      <h3>Count: {count}</h3>
      <MemoButton onClick={increment} />

      <hr />

      {/* =====================================================
          TASK 6 & 7: useMemo Example
      ===================================================== */}
      <h2>useMemo – Expensive Calculation</h2>
      <p>Result: {expensiveValue}</p>

      <hr />

      {/* =====================================================
          Mini Project 1: List Filtering App
      ===================================================== */}
      <h2>Mini Project 1: List Filtering</h2>
      <input
        type="text"
        placeholder="Filter items"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />
      <ul>
        {filteredItems.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <hr />

      {/* =====================================================
          Mini Project 3: Search Suggestion App
      ===================================================== */}
      <h2>Mini Project 3: Search Suggestions</h2>
      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <SearchList data={searchResults} />

      <hr />

      {/* =====================================================
          Mini Project 4: Expensive Calculation App
      ===================================================== */}
      <h2>Mini Project 4: Expensive Calculation</h2>
      <p>Memoized Value: {expensiveValue}</p>
    </div>
  );
}

export default App;
