export default function Stats({ items }) {
  if (!items.length)
    return (
      <footer className="stats">
        <p>Start Adding Items For Your Journey Travler 🚀 </p>
      </footer>
    );
  const numItems = items.length;
  const numPacked = items.filter((item) => item.packed).length;
  const numPackedPer = Math.round((numPacked / numItems) * 100);
  return (
    <em>
      <footer className="stats">
        💼 Your Have {numItems} Items on Your List, and you already packed{" "}
        {numPacked} ( {numPackedPer}% )
      </footer>
    </em>
  );
}
