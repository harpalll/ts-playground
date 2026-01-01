// FUNCTIONS
const makeChai = (type: string, cups: number) => {
  console.log(`making ${cups} cups of ${type} chai`);
};

const getChaiPrice = (): number => {
  return 25;
};

const makeOrder = (order: string): string | null => {
  if (!order) return null;
  return order;
};

const logChai = (order: string): void => {
  console.log(`chai: ${order}`);
};

const orderChai = (order?: string): void => {
  console.log(`chai: ${order}`);
};

const orderChai2 = (order: string = "something"): void => {
  console.log(`chai: ${order}`);
};

const makeChaiO = (order: {
  type: string;
  sugar: number;
  size: "small" | "large";
}) => {};

// ARRAYS ENUMS TUPLES
const colors: string[] = [];

type Chai = {
  name: string;
  price: number;
};
const menu: Chai[] = [
  {
    name: "masala",
    price: 10,
  },
];

const cities: readonly string[] = ["Rajkot", "Delhi"];
const table: number[][] = [
  [1, 2, 3],
  [4, 5, 6],
];

let chaiTuple: [string, number];
chaiTuple = ["masala", 20];

let userInfo: [string, number, boolean?];
userInfo = ["demo", 100];
userInfo = ["demo", 100, true];

const location: readonly [number, number] = [29.9, 87.2];
const chaiItems: [name: string, price: number] = ["masala", 20];

enum CupSize {
  SMALL,
  MEDIUM,
  LARGE,
}

const size = CupSize.LARGE;
enum Status {
  PENDING = 100,
  SERVED, // 101
  CANCELLED, // 102
}

enum ChaiType {
  MASALA = "masala",
  GINGER = "ginger",
}

const makeChaiE = (type: ChaiType) => {
  console.log(type);
};

makeChaiE(ChaiType.MASALA);

enum RandomEnum {
  ID = 1,
  NAME = "Chai",
}

const enum Sugars {
  LOW = 1,
  MEDIUM = 2,
  HIGH = 3,
}
export const main = () => {
  // makeChai("masala", 4);
};
