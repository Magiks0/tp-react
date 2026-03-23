import { useEffect, useState } from "react";

export default function AutoComplete({ data, redirectElement }) {
  const [open, setOpen] = useState(false);
  const [filterData, setFilterData] = useState(data);

  const complete = (value) => {
    setOpen(value.length > 0);
      setFilterData(
      data.filter((item) =>
          item.name.toLowerCase().includes(value.toLowerCase()) ||
          item.ingredients.includes(value)
      )
    );
  };

  return (
    <div className="autocomplete flex flex-col text-black">
      <input
        type="text"
        className="outline-none bg-white rounded-xl px-2 py-1"
        onKeyUp={(e) => complete(e.target.value)}
      />
      {open && (
        <div className="bg-white absolute top-13 rounded-xl">
          {filterData.map((item) => {
            return (
              <div
                className="bg-white flex hover:bg-gray-200 hover:cursor-pointer"
                onClick={() => {
                    redirectElement(item);
                  setOpen(false);
                }}
              >
                <img src={item.image} className="size-12" />
                {item.name}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
