import { useEffect, useMemo, useState } from "react";

const initData = [
  { id: 1, name: "John" },
  { id: 2, name: "James" },
  { id: 3, name: "Sarah" },
  { id: 4, name: "Joe" },
  { id: 5, name: "Adam" },
  { id: 6, name: "Mary" },
  { id: 7, name: "sam" },
];

const cleanStr = (str: string) => str.trim().toLowerCase();

function App() {
  const [searchInput, setSearchInput] = useState("");
  const [debouncedInput, setDebouncedInput] = useState(searchInput);

  const filteredData = useMemo(() => {
    return initData.filter((i) =>
      cleanStr(i.name).includes(cleanStr(debouncedInput))
    );
  }, [debouncedInput]);

  useEffect(()=>{
    let timer = setTimeout(()=>{
      setDebouncedInput(searchInput)
    },300)
    return (() => {
      clearTimeout(timer)
    })
  },[searchInput])

  return (
    <div className="m-2">
      <div>
        <input
          placeholder="Search name"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          className="border border-gray-400 rounded-lg p-2 text-sm"
        />
      </div>
      <div className="mt-4 text-sm">
        {filteredData?.length > 0 ? (
          <div className=" flex flex-col gap-2">
            {filteredData.map((i) => (
              <div key={i.id} className="capitalize">
                {i.name}
              </div>
            ))}
          </div>
        ) : (
          <div>No data found</div>
        )}
      </div>
    </div>
  );
}

export default App;
