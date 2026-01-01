import { main } from "./functionsInTs";
import { generics } from "./generics";
import { interfaces } from "./interfaces";
import { oop } from "./OOP";
import { webReq } from "./webReq";

function greet(name: string): string {
  return `Hello, ${name}`;
}

// console.log(greet("demo"));

let subs: number | string = 10;
let apiRequestStatus: "pending" | "success" | "error" = "pending";
apiRequestStatus = "success";

// type narrowing
type Demo = {
  name: String;
  age: number;
};

const getChai = (kind: string | number | Demo) => {
  if (typeof kind === "string") return `making ${kind} chai...`;
  if (typeof kind === "number") return `Chai order: ${kind}`;
  return JSON.stringify(kind);
};

const d: Demo = {
  name: "d",
  age: 12,
};

// console.log(getChai(d));

// guards
class KulhadChai {
  serve() {
    return `Serving KulhadChai`;
  }
}

class CuttingChai {
  serve() {
    return `Serving CuttingChai`;
  }
}

const serveChai = (chai: KulhadChai | CuttingChai) => {
  if (chai instanceof KulhadChai)
    console.log(`getting KulhadChai: ${chai.serve()}`);
  else {
    console.log(`getting CuttingChai: ${chai.serve()}`);
  }
};

// serveChai(new KulhadChai());
// serveChai(new CuttingChai());

type ChaiOrder = {
  type: string;
  sugar: number;
};

const isChaiOrder = (obj: any): obj is ChaiOrder => {
  return (
    typeof obj === "object" &&
    obj !== null &&
    typeof obj.type === "string" &&
    typeof obj.sugar === "number"
  );
};

const serverChaiOrder = (item: ChaiOrder | string) => {
  if (isChaiOrder(item))
    return `Serving ${item.type} chai, with ${item.sugar} sugar.`;
  return `Serving Custom Chai: ${item}`;
};

// console.log(serverChaiOrder("malai marke"));

const chaiOrder: ChaiOrder = {
  type: "masala chai",
  sugar: 3,
};
// console.log(serverChaiOrder(chaiOrder));

type MasalaChai = {
  type: "Masala Chai";
  spiceLevel: number;
};

type GingerChai = {
  type: "Ginger Chai";
  amountOfGinger: number;
};

type ElaichiChai = {
  type: "Elaichi Chai";
  aroma: number;
};

type Chai = MasalaChai | GingerChai | ElaichiChai;

const serveDiffChais = (chai: Chai) => {
  switch (chai.type) {
    case "Masala Chai":
      return `Masala Chai`;
      break;

    case "Elaichi Chai":
      return `Elaichi Chai`;
      break;

    case "Ginger Chai":
      return `Ginger Chai`;
      break;
  }
};

const chai: MasalaChai = {
  type: "Masala Chai",
  spiceLevel: 1,
};

// console.log(serveDiffChais(chai));

const brew = (chai: Chai) => {
  if ("spiceLevel" in chai) return "Masala Chai";
  return "GingerChai";
};

// console.log(brew(chai));

// type assertion | forceful annotation of types
let response: any = "42";
let lengthOfString: number = (response as string).length;

type Book = {
  name: string;
};

let bookFromDb = '{"name":"demo book", "age": 2}';
let bookFromLocalStorage = JSON.parse(bookFromDb) as Book;

// console.log(bookFromLocalStorage.name);

// let inputElement = document.getElementById("username") as HTMLInputElement;

let value: any;

value = "some value";
value = [1, 2, 3];
value = 2.445;
// value.toUpperCase(); // works cause :any

let newValue: unknown;

newValue = "some newValue";
newValue = [1, 2, 3];
newValue = 2.445;
// newValue.toUpperCase(); // doesn't works cause :unknow
typeof newValue === "string" ? newValue.toUpperCase() : null; // guards

try {
  // some network call
  throw new Error("user defined error");
} catch (error) {
  if (error instanceof Error) console.log(error.message);
  else console.log(error);
}

const data: unknown = "d";
const strData: string = data as string;

type Role = "admin" | "user";

const redirectBasedOnRole = (role: Role): void => {
  if (role === "admin") {
    console.log("redirecting to admin dashboard");
    return;
  }
  if (role === "user") {
    console.log("redirecting to user dashboard");
    return;
  }

  role;
};

function neverReturn(): never {
  while (true) {}
}

// types and interfaces
type ChaiOrderInt = {
  type: string;
  sugar: number;
  strong: boolean;
};

const makeChai = (order: ChaiOrderInt) => console.log(order);
const serveIntChai = (order: ChaiOrderInt) => console.log(order);

type ChaiReceipe = {
  water: number;
  milk: number;
};

class MasalaChaiInt implements ChaiReceipe {
  water: number;
  milk: number;

  constructor(water: number, milk: number) {
    this.milk = milk;
    this.water = water;
  }
}
type CupSizeT = {
  size: "small" | "medium";
};

interface CupSize {
  size: CupSizeT;
}

class ChaiInt implements CupSize {
  size: CupSizeT;
  constructor(size: CupSizeT) {
    this.size = size;
  }
}

// Inter Section
type BaseChai = {
  teaLeaves: number;
};

type Extra = {
  masala: number;
};

type MasalaChaiIS = BaseChai & Extra;

const tea: MasalaChaiIS = {
  masala: 12,
  teaLeaves: 1,
};

// optional props
type User = {
  name: string;
  bio?: string;
};

const user1: User = {
  name: "demo",
};

const user2: User = {
  name: "demo",
  bio: "demo bio",
};

// read only
type Config = {
  readonly appName: string;
  version: number;
};

const cfg: Config = {
  appName: "DemoAPP",
  version: 1.2,
};
// cfg.appName = 2;

// object declaration
let teaO: {
  name: string;
  price: number;
  isHot: boolean;
};

teaO = {
  name: "demo",
  price: 20,
  isHot: true,
};

// aliased objects
type Tea = {
  name: string;
  price: number;
  ingredients: string[];
};

const adrakChai: Tea = {
  name: "Adrak Chai",
  price: 25,
  ingredients: ["ginger", "tea leaves"],
};

// duck typing
type Cup = {
  size: string;
};

let smallCup: Cup = { size: "200ml" };
const largeCup = { size: "500ml", material: "steel" };
smallCup = largeCup;

type Brew = { brewTime: number };
const coffee = {
  brewTime: 5,
  beans: "Arabica",
};
const chaiBrew: Brew = coffee;

type Item = {
  name: string;
  quantity: number;
};

type Address = {
  street: string;
  pin: number;
};

type Order = {
  id: string;
  items: Item[];
  address: Address;
};

type ChaiO = {
  name: string;
  price: number;
  isHot: boolean;
};

const updateChai = (updates: Partial<ChaiO>) => {
  console.log(updates);
};

// updateChai({ name: "Hello" });
// updateChai({ price: 2 });
// updateChai({});

type ChaiOrderO = {
  name?: string;
  quantity?: number;
};

const placeOrder = (order: Required<ChaiOrderO>) => {
  console.log();
};

placeOrder({ name: "Masala Chai", quantity: 2 });

type ChaiPick = {
  name: string;
  price: number;
  isHot: boolean;
  ingredients: string[];
};

type BasicChaiInfo = Pick<ChaiPick, "name" | "price">; // we can pick not optional

const chaiInfo: BasicChaiInfo = {
  name: "hello",
  price: 2,
};

type ChaiSecret = {
  name: string;
  price: number;
  isHot: boolean;
  secretIngredients: string[];
};

type PublicChai = Omit<ChaiSecret, "secretIngredients">; // removes from the type

// FUNCTIONS
// main();

// OOP
// oop();

// Interface
// interfaces();

// Generics
// generics();

// Type definations and Axios in TS
webReq();
