function wrapInArray<T>(item: T): T[] {
  return [item];
}

function pair<A, B>(a: A, b: B): [A, B] {
  return [a, b];
}

interface Box<T> {
  content: T;
}

interface ApiPromise<T> {
  status: number;
  data: T;
}

export const generics = () => {
  wrapInArray<string>("masala");
  wrapInArray<number>(12);
  wrapInArray<{ name: string }>({ name: "string" });
  // console.log(wrapInArray<string>("masala"));
  // console.log(wrapInArray<number>(12));
  // console.log(wrapInArray<{ name: string }>({ name: "string" }));

  pair<string, number>("masala", 12);
  pair<string, { name: string }>("masala", { name: "string" });
  // console.log(pair<string, number>("masala", 12));
  // console.log(pair<string, { name: string }>("masala", { name: "string" }));

  const box: Box<number> = { content: 10 };

  const res: ApiPromise<{ flavour: string }> = {
    status: 200,
    data: {
      flavour: "demo",
    },
  };
  // console.log("generics");
};
