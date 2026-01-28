import { useEffect, useState } from "react";
import { TabsComponent } from "./components/TabsComponent";

export interface Item {
  id: string;
  author: string;
  width: number;
  height: number;
  url: string;
  download_url: string;
}

function App() {
  const [data, setData] = useState<Item[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const response = await fetch("https://picsum.photos/v2/list", {
          method: "GET",
          signal,
        });
        const data = await response.json();
        setData(data.slice(-4));
      } catch (error) {
        if (error instanceof Error && error.name !== "AbortError") {
          console.log(error);
        }
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
    return () => {
      controller.abort();
    };
  }, []);

  return (
    <main className="main-content" role="main">
      <section className="tabs-section" aria-labelledby="tabs-heading">
        <h2 className="tabs-heading" id="tabs-heading">
          Tabs Section
        </h2>
        {isLoading ? "Loading..." : <TabsComponent data={data} />}
      </section>
    </main>
  );
}

export default App;
