// class Chai {
//   flavour: string;
//   price: number;

//   constructor(flavour: string, price: number) {
//     this.flavour = flavour;
//     this.price = price;
//   }
// }
class Chai {
  public flavour: string = "masalaChai";
  private secretIngredients: string = "Cardamom";

  reveal() {
    return this.secretIngredients;
  }
}

class Shop {
  protected shopName: string = "Chai Corner";
}

class Branch extends Shop {
  getName() {
    return this.shopName;
  }
}

class Wallet {
  #balance = 100;

  getBalance = () => this.#balance;
}

class Cup {
  public readonly capacity: number = 250;

  constructor(capacity: number) {
    this.capacity = capacity;
  }
}

// controlled gates (getters, setters)
class ModernChai {
  private _sugar = 2;

  get sugar() {
    console.log(`returing sugar: ${this._sugar}`);
    return this._sugar;
  }

  set sugar(sugar: number) {
    if (sugar > 5) throw new Error("too sweet !!");
    this._sugar = sugar;
  }
}

// static
class EkChai {
  static shopName = "chai code cafe";

  constructor(public flavour: string) {}
}

// abstract classes
abstract class Drink {
  abstract make(): void;
}

class MyChai extends Drink {
  make(): void {
    throw new Error("Method not implemented.");
  }
}

// composition
class Heater {
  heat() {}
}

class ChaiMaker {
  constructor(private heater: Heater) {}

  make() {
    this.heater.heat();
  }
}

export const oop = () => {
  // const masalaChai = new Chai("masalaChai", 20);
  // new Branch().getName();
  // const chai = new ModernChai();
  // chai.sugar = 2;
  // console.log(`Sugar: ${chai.sugar}`);
  // console.log(`${EkChai.shopName}`);
};
