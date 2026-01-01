export const ChaiCard = ({
  name,
  price,
  isSpecial,
}: {
  name: string;
  price: number;
  isSpecial: boolean;
}) => {
  return (
    <>
      <div>
        <h1>
          {name} {isSpecial && "⭐"}
        </h1>
        <p>{price}</p>
      </div>
    </>
  );
};
