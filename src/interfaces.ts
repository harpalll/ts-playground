interface Chai {
  flavour: string;
  price: number;
  milk?: boolean;
}

const masalaChai: Chai = {
  flavour: "masalaChai",
  price: 30,
};

interface Shop {
  id: number;
  readonly shopName: string;
}

interface DiscountCalculator {
  (price: number): number;
}

interface TeaMachine {
  start(): void;
  stop(): void;
}

// index signatures
interface ChaiRatings {
  [flavour: string]: number;
}

interface User {
  name: string;
}

interface User {
  age: number;
}

interface A {
  a: string;
}

interface B {
  b: string;
}

interface C extends A, B {}

export const interfaces = () => {
  const demoShop: Shop = {
    id: 1,
    shopName: "Demo",
  };

  const apply50: DiscountCalculator = (price) => price * 0.5;

  const machine: TeaMachine = {
    start: () => {},
    stop: function (): void {
      throw new Error("Function not implemented.");
    },
  };

  const chaiRatings: ChaiRatings = {
    masalaChai: 0.7,
    gingerTea: 0.8,
  };

  const demoUser: User = {
    name: "demo",
    age: 20,
  };
  console.log("generics");
};
