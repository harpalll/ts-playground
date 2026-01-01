import type { Chai } from "../types/types";
import { ChaiCard } from "./ChaiCard";

interface ChaiListProps {
  items: Chai[];
}

export const ChaiList = ({ items }: ChaiListProps) => {
  return (
    <>
      {items.map((chai) => (
        <ChaiCard
          key={chai.id}
          isSpecial={chai.price > 30}
          name={chai.name}
          price={chai.price}
        />
      ))}
    </>
  );
};
