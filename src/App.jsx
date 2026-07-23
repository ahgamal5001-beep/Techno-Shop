import Btmheader from "./components/header/BtmHeader";
import Topheader from "./components/header/TopHeader";
import Home from "./page/home/Home";





function App() {
  return (
    <>
      <header>
        <Topheader />
        <Btmheader />
      </header>

      <Home />
    </>
  );
}

export default App;
