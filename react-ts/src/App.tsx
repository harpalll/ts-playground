import "./App.css";
import { Card } from "./components/Card";
import { ChaiCard } from "./components/ChaiCard";
import { ChaiList } from "./components/ChaiList";
import { Counter } from "./components/Counter";
import { OrderForm } from "./components/OrderForm";
import { useFetch } from "./hooks/useFetch";
import type { Chai } from "./types/types";

const menu: Chai[] = [
  {
    id: 1,
    name: "masala chai",
    price: 20,
  },
  {
    id: 2,
    name: "ginger chai",
    price: 40,
  },
];

function App() {
  const { state } = useFetch({
    url: "https://jsonplaceholder.typicode.com/todos/1",
  });

  return (
    <>
      {/*{state.loading && <p>Loading..</p>}
      {state.data && <p>{JSON.stringify(state.data)}</p>}
      {state.error && <p>{JSON.stringify(state.error)}</p>}*/}
      <ChaiCard name="Chai aur Code" price={8000} isSpecial={true} />
      <Counter />
      <ChaiList items={menu} />
      <OrderForm
        onSubmit={(order) => {
          console.log(`${order.name} ${order.cups}`);
        }}
      />

      <Card title="Demo Card" footer={<button>Order Now</button>} />
    </>
  );
}

export default App;
