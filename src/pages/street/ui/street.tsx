import { useRef, useState } from "react";
import House from "@/shared/ui/House/House";

type HouseItem = {
  id: number;
  address: string;
  floors: string;
  status: string;
  flatsPerFloor: string;
  number: number;
  isDeleted: boolean;
  isActive: boolean;
};

const Street = () => {
  const colors = ["#f87171", "#4ade80", "#60a5fa", "#facc15", "#c084fc"];

  const addresses = [
    "Ростов-на-Дону, ул. Ленина, 15",
    "Ростов-на-Дону, пр. Гагарина, 22",
    "Ростов-на-Дону, ул. Пушкинская, 7",
    "Ростов-на-Дону, ул. Садовая, 10",
    "Ростов-на-Дону, ул. Чехова, 18",
    "Ростов-на-Дону, пр. Будённовский, 56",
  ];

  const statuses = ["Сдан", "Строится", "Проектируется"];
  const floorsList = ["5", "9", "12", "16", "20", "25"];
  const flatsPerFloorList = ["2", "3", "4", "5", "6", "8"];

  const [houses, setHouses] = useState<HouseItem[]>([
    {
      id: 1,
      address: "Ростов-на-Дону, ул. Ленина, 15",
      floors: "9",
      status: "Сдан",
      flatsPerFloor: "4",
      number: 1,
      isDeleted: false,
      isActive: true,
    },
    {
      id: 2,
      address: "Ростов-на-Дону, пр. Гагарина, 22",
      floors: "12",
      status: "Строится",
      flatsPerFloor: "6",
      number: 2,
      isDeleted: false,
      isActive: true,
    },
    {
      id: 3,
      address: "Ростов-на-Дону, ул. Пушкинская, 7",
      floors: "16",
      status: "Сдан",
      flatsPerFloor: "5",
      number: 3,
      isDeleted: false,
      isActive: true,
    },
  ]);

  const houseRefs = useRef<(HTMLDivElement | null)[]>([]);

  const getRandomItem = (arr: string[]) => arr[Math.floor(Math.random() * arr.length)];

  const addRandomHouse = () => {
    const newId = Date.now();

    const newHouse: HouseItem = {
      id: newId,
      address: getRandomItem(addresses),
      floors: getRandomItem(floorsList),
      status: getRandomItem(statuses),
      flatsPerFloor: getRandomItem(flatsPerFloorList),
      number: houses.length + 1,
      isDeleted: false,
      isActive: true,
    };

    setHouses((prev) => [...prev, newHouse]);
  };

  const deleteHouse = (id: number) => {
    setHouses((prev) =>
      prev.map((house) =>
        house.id === id ? { ...house, isDeleted: true, isActive: false } : house,
      ),
    );
  };

  const restoreHouse = (id: number) => {
    setHouses((prev) =>
      prev.map((house) =>
        house.id === id ? { ...house, isDeleted: false, isActive: true } : house,
      ),
    );
  };

  const changeRandomHouseColor = () => {
    if (houses.length === 0) return;

    const randomHouseIndex = Math.floor(Math.random() * houses.length);
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    const element = houseRefs.current[randomHouseIndex];
    if (element) {
      element.style.backgroundColor = randomColor;
    }
  };

  return (
    <div className="mx-auto max-w-7xl">
      <h1 className="mb-6 text-center text-3xl font-bold text-slate-800">Список домов</h1>

      <div className="mb-8 flex flex-wrap justify-center gap-4">
        <button
          onClick={addRandomHouse}
          className="rounded-lg bg-emerald-700 px-5 py-2 text-white transition hover:bg-emerald-800"
        >
          Добавить случайный дом
        </button>

        <button
          onClick={changeRandomHouseColor}
          className="rounded-lg bg-blue-700 px-5 py-2 text-white transition hover:bg-blue-800"
        >
          Изменить цвет случайного дома
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {houses.map((house, index) => (
          <div
            key={house.id}
            className="space-y-3"
          >
            <House
              ref={(el) => {
                houseRefs.current[index] = el;
              }}
              address={house.address}
              floors={house.floors}
              status={house.status}
              flatsPerFloor={house.flatsPerFloor}
              number={house.number}
              isDeleted={house.isDeleted}
              isActive={house.isActive}
            />

            {house.isDeleted || !house.isActive ? (
              <button
                onClick={() => restoreHouse(house.id)}
                className="w-full rounded-lg bg-amber-600 px-4 py-2 text-white transition hover:bg-amber-700"
              >
                Восстановить
              </button>
            ) : (
              <button
                onClick={() => deleteHouse(house.id)}
                className="w-full rounded-lg bg-red-600 px-4 py-2 text-white transition hover:bg-red-700"
              >
                Удалить
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Street;
