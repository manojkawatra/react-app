import { useState } from "react";

interface props {
  items: string[];
  heading: string;
  onSelectedItem: (item: string) => void;
}

function ListGroup({ items, heading, onSelectedItem }: props) {
  let emptyItems = (
    <>
      <p>No items found</p>
    </>
  );

  let [selectedIndex, setSelectedIndex] = useState(-1);

  // const onClickHandler = (event: MouseEvent) => console.log(event);
  //items = [];
  //items.map((item) => <li className="list-group-item">{item}</li>);
  return (
    <>
      <h1>{heading}</h1>
      {/* {items.length === 0 ? emptyItems : null} */}
      {items.length === 0 && emptyItems}

      <ul className="list-group">
        {items.map((item, index) => (
          <li
            key={item}
            className={
              selectedIndex === index
                ? "list-group-item active"
                : "list-group-item"
            }
            onClick={() => {
              setSelectedIndex(index);
              onSelectedItem(item);
            }}
          >
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}

export default ListGroup;
