export default function Item({ item, handleDeleteItems, handleToggleItem }) {
  return (
    <li className="item">
      <input
        type="checkbox"
        onChange={() => {
          handleToggleItem(item.id);
        }}
      ></input>
      <span style={item.packed ? { textDecoration: "line-through" } : {}}>
        {item.quantity} {item.description}
      </span>
      <button onClick={() => handleDeleteItems(item.id)}>❌</button>
    </li>
  );
}
