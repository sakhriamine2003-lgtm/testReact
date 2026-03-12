const name = ["amine sakhri", "xxxx", "ali", "youssef"];

export default function List() {
  return (
    <div className="flex justify-center mx-auto">
      <ul className="bg-white shadow-lg rounded-xl p-6 w-80">
        {name.map((item) => (
          <li
          
            key={item}
            onClick={() => alert(item)}
            className="cursor-pointer p-3 mb-2 bg-gray-100 rounded-lg hover:bg-blue-500 hover:text-white transition"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
