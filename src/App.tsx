

import './App.css'
import {BrowserRouter, Routes} from "react-router";
import Header from "./app/header/Header.tsx";

function App() {

  return (
      // TODO: design on app structure, does router contain footer and header? probs not
      <>
        <Header/>
        <BrowserRouter>
            <Routes>

            </Routes>
        </BrowserRouter>
      </>
  )
}

export default App
