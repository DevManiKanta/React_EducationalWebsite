import React from "react";
import { Box } from "@mui/material";
import Header from "./Header";
import TransferCompo from "./TransferCompo";
import { BrowserRouter, Routes, Route } from "react-router-dom";

interface IState {
  transaction: {
    id: number;
    Amount: string;
    purpose: string;
    MinBlc: number;
    totalBlc: number;
    Time: string;
    Removedbalance: number;
  }[];
}
function App() {

  return (
    <Box className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Header />} />

          <Route path="Transfer" element={<TransferCompo/>} />
        </Routes>
      </BrowserRouter>
    </Box>
  );
}

export default App;
