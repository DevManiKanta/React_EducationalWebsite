import {
  Box,
  Grid,
  Typography,
  Select,
  InputLabel,
  MenuItem,
  Button,
  Modal,
  TextField,
  Paper,
} from "@mui/material";
import React, { useState } from "react";
import { styling } from "./HeaderStyle";
import NotificationsIcon from "@mui/icons-material/Notifications";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import AddBoxIcon from "@mui/icons-material/AddBox";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import WalletIcon from "@mui/icons-material/Wallet";
import ShoppingBasketIcon from "@mui/icons-material/ShoppingBasket";
import LunchDiningIcon from "@mui/icons-material/LunchDining";
import SubscriptionsIcon from "@mui/icons-material/Subscriptions";
import MobileScreenShareIcon from "@mui/icons-material/MobileScreenShare";
import ElectricBoltIcon from "@mui/icons-material/ElectricBolt";
import ThumbUpAltIcon from "@mui/icons-material/ThumbUpAlt";
import { LineChart } from "@mui/x-charts/LineChart";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { useNavigate, Link, useLocation } from "react-router-dom";

// import { Line } from "react-chartjs-2";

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
  inputValues: {
    id: number;
    name: string;
    Amount: string;
  };
  RemovedinputValues: {
    id: number;
    name: string;
    Amount: string;
  };
  Newtransaction: {
    id: number;
    Amount: string;
    purpose: string;
    MinBlc: number;
    totalBlc: number;
    Time: string;
    Removedbalance: number;
  }[];
  blc: number;
  RemovedData: {
    purpose: string;
    totalblc: number;
    Removedbalance: number;
    Time: string;
  }[];
  chartData: number[];
  xLabels: string[];
}
const Header = () => {
  const [chartData, setChartData] = useState([1200, 400, 300, 500, 300]);
  const [open, setOpen] = useState(false);
  const [blc, setBlc] = useState<IState["blc"]>(1000);
  const [RemoveBlc, setRemoveBlc] = useState(false);
  const [see, setSee] = useState(false);
  const [AddTransaction, setAddtransaction] = useState<IState["transaction"]>([
    {
      id: 0,
      Amount: "",
      purpose: "",
      MinBlc: 5000,
      totalBlc: 1000,
      Time: new Date().toLocaleTimeString(),
      Removedbalance: 0,
    },
  ]);
  const [DelTransaction, setDelTransaction] = useState<
    IState["Newtransaction"]
  >([
    {
      id: 0,
      Amount: "",
      purpose: "",
      MinBlc: 5000,
      totalBlc: 1000,
      Time: new Date().toLocaleTimeString(),
      Removedbalance: 0,
    },
  ]);

  const [input, setInput] = useState<IState["inputValues"]>({
    id: 0,
    name: "",
    Amount: "",
  });
  const [Removeinput, setRemoveInput] = useState<IState["RemovedinputValues"]>({
    id: 0,
    name: "",
    Amount: "",
  });

  const today = new Date().toLocaleTimeString();

  const Income = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };
  const selldata = () => {
    setSee(true);
  };
  const handle = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target as HTMLInputElement;
    setInput({ ...input, [name]: value });
    console.log(input);
  };
  const AddMoney = () => {
    const latestdata = [
      ...AddTransaction,
      {
        Amount: Number(input.Amount),
        purpose: input.name,
        totalBlc: AddTransaction[0].totalBlc + Number(input.Amount),
        Time: new Date().toLocaleTimeString(),
      },
    ];

    console.log(latestdata);

    toast.success(" payment successfully Deposited !", {
      position: toast.POSITION.TOP_CENTER,
    });
    // @ts-ignore
    setAddtransaction(latestdata);

    setBlc(blc + Number(input.Amount));
    setOpen(false);
  };

  const changeRemovedValues = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target as HTMLInputElement;
    setRemoveInput({ ...Removeinput, [name]: value });
    console.log(Removeinput);
  };

  const RemoveMoney = () => {
    setRemoveBlc(true);
  };
  const RemoveClose = () => {
    setRemoveBlc(false);
  };

  const RemoveMoneyfromWallet = () => {
    const RemovedData = [
      ...DelTransaction,
      {
        purpose: Removeinput.name,
        totalblc: DelTransaction[0].totalBlc - Number(Removeinput.Amount),
        Removedbalance: Number(Removeinput.Amount),
        Time: new Date().toLocaleTimeString(),
      },
    ];

    console.log(RemovedData);

    if (Number(Removeinput.Amount) > AddTransaction[0].totalBlc) {
      toast.error(" You dont have enough balance to make this payment !", {
        position: toast.POSITION.TOP_CENTER,
      });
      setRemoveBlc(false);
    } else {
      // @ts-ignore
      setDelTransaction(RemovedData);
      setBlc(blc - Number(Removeinput.Amount));
      setRemoveBlc(false);
      toast.success(" payment successfully Transfered !", {
        position: toast.POSITION.TOP_CENTER,
      });

      setChartData([...chartData, Number(Removeinput.Amount)]);
    }
  };

  //  const navigate=useNavigate()

  //  const move=()=>{

  //       // navigate("Transfer",{state:{data:AddTransaction}})
  //     // <Link to="Transfer" state={{data:AddTransaction}}>
  //     // </Link>

  //  }



  return (
    <>
      <Box sx={styling.parent}>
        <Box sx={styling.ExpenseTrackBox}>
          <Typography sx={styling.ExpenseTracFont}>
            Expense Tracking App
          </Typography>
        </Box>
        <Box sx={styling.HeadSection}>
          <Box sx={styling.myImgBox}>
            <Box
              sx={styling.myImg}
              component={"img"}
              src="https://img.freepik.com/premium-photo/portrait-successful-confident-elegant-indian-arabian-young-businessman-suit-holding-open-laptop-his-hand-stand-near-desktop-his-modern-office-looking-camera-smiling_754108-631.jpg?size=626&ext=jpg&uid=R123517481&ga=GA1.1.837726888.1696844779&semt=sph"
            />
          </Box>
          <Box sx={styling.OctBox}>
            <Box>
              <KeyboardArrowDownIcon sx={styling.Icon} />
            </Box>
            <Box>
              <Typography>October</Typography>
            </Box>
          </Box>
          <Box>
            <NotificationsIcon sx={styling.Icon} />
          </Box>
        </Box>
        <Box sx={styling.secondSection}>
          <Typography sx={styling.ActBlc}>Account Balance</Typography>
          <Typography sx={styling.NumberFont}>{blc}</Typography>
        </Box>
        <Box sx={styling.BtnContainer}>
          <Box sx={styling.IncomeMainCont} onClick={Income}>
            <Box sx={styling.IconBox}>
              <ArrowDownwardIcon />
              <WalletIcon />
            </Box>
            <Box sx={styling.contBox}>
              <Typography>Income</Typography>
              <Typography sx={styling.Amount}>₹{Number(input.Amount)}</Typography>
            </Box>
          </Box>
          <Box sx={styling.OutComeMainCont}>
            <Box sx={styling.outIconBox}>
              <ArrowUpwardIcon />
              <WalletIcon />
            </Box>
            <Box sx={styling.contBox} onClick={RemoveMoney}>
              <Typography>Expenses</Typography>
              <Typography sx={styling.Amount}>₹{Number(Removeinput.Amount)}</Typography>
            </Box>
          </Box>
        </Box>
        <ToastContainer />

        {open && (
          <Box>
            <Modal
              open={open}
              onClose={handleClose}
              aria-labelledby="modal-modal-title"
              aria-describedby="modal-modal-description"
            >
              <Box sx={styling.ModelBox}>
                <Box sx={styling.ModelExpenseTrackBox}>
                  <Typography sx={styling.ModelExpenseTracFont}>
                    Deposit Details
                  </Typography>
                </Box>
                <Box sx={styling.InputBox}>
                  <TextField
                    placeholder="Rupees"
                    type="number"
                    name="Amount"
                    value={input.Amount}
                    onChange={handle}
                    sx={styling.inputfield}
                  />
                  <TextField
                    placeholder="Purpose"
                    type="text"
                    name="name"
                    value={input.name}
                    onChange={handle}
                    sx={styling.inputfield}
                  />
                  <Button
                    sx={styling.AddMoney}
                    onClick={AddMoney}
                    startIcon={<ThumbUpAltIcon sx={styling.ThumbIcon} />}
                  >
                    Add Money
                  </Button>
                </Box>
              </Box>
            </Modal>
          </Box>
        )}
        {RemoveBlc && (
          <Box>
            <Modal
              open={RemoveBlc}
              onClose={RemoveClose}
              aria-labelledby="modal-modal-title"
              aria-describedby="modal-modal-description"
            >
              <Box sx={styling.ModelBox}>
                <Box sx={styling.ModelExpenseTrackBox}>
                  <Typography sx={styling.ModelExpenseTracFont}>
                    Expenses Details
                  </Typography>
                </Box>
                <Box sx={styling.InputBox}>
                  <TextField
                    placeholder="Rupees"
                    type="number"
                    name="Amount"
                    value={Removeinput.Amount}
                    onChange={changeRemovedValues}
                    sx={styling.inputfield}
                  />
                  <TextField
                    placeholder="Purpose"
                    type="text"
                    name="name"
                    value={Removeinput.name}
                    onChange={changeRemovedValues}
                    sx={styling.inputfield}
                  />
                  <Button sx={styling.AddMoney} onClick={RemoveMoneyfromWallet}>
                    Remove Money
                  </Button>
                </Box>
              </Box>
            </Modal>
          </Box>
        )}

        <Box>
          <Typography sx={styling.SpendText}>Spend Frequency</Typography>
          <Box sx={styling.chartBox}>
            <LineChart
              sx={{
                type: "line",
                stroke: "purple",
                strokeWidth: "1",

                "& .MuiLineElement-root": {
                  strokeDasharray: "100 100",
                  strokeWidth: 1,
                },
                "& .MuiAreaElement-series-Germany": {
                  fill: "url('#myGradient')",
                },
              }}
              //  xAxis={[{ scaleType: 'point', xLabels }]}
              xAxis={[{ data: ["1", 2, 3, 4, 5, 6, 7] }]}
              yAxis={[{ data: [""] }]}
              series={[
                {
                  data: chartData,
                  area: true,
                },
              ]}
              width={800}
              height={500}
            />
          </Box>
        </Box>
        {/* <Box sx={{display:"flex"}}>
            <Typography>Today</Typography>
            <Typography>Week</Typography>
            <Typography>Month</Typography>
            <Typography>Year</Typography>
         </Box> */}
        <Box sx={styling.container3}>
          <Box>
            <Typography sx={styling.SpendText}>Recent Transaction</Typography>
          </Box>
          <Box>
            <Button sx={styling.Btn} onClick={selldata}>
              See All
            </Button>
          </Box>
        </Box>
        <Box sx={{ opacity: see ? 1 : 0 }}>
          <Box sx={styling.ExpensesContainer}>
            <Box sx={styling.iconBox}>
              <ShoppingBasketIcon sx={styling.ShopIcon} />
            </Box>
            <Box>
              <Typography sx={styling.expenseFont1}>Shopping</Typography>
              <Typography>By Some Groceries</Typography>
            </Box>
            <Box>
              <Typography sx={styling.expenseFont}>-₹1200</Typography>

              <Typography>{today}</Typography>
            </Box>
          </Box>
          <Box sx={styling.ExpensesContainer}>
            <Box sx={styling.subscribeIconBox}>
              <SubscriptionsIcon sx={styling.Subscription} />
            </Box>
            <Box>
              <Typography sx={styling.expenseFont1}>Subscription</Typography>
              <Typography>Disney+Annual</Typography>
            </Box>
            <Box>
              <Typography sx={styling.expenseFont}>-₹400</Typography>

              <Typography>{today}</Typography>
            </Box>
          </Box>
          <Box sx={styling.ExpensesContainer}>
            <Box sx={styling.lunchIconBox}>
              <LunchDiningIcon sx={styling.LunchDiningIcon} />
            </Box>
            <Box>
              <Typography sx={styling.expenseFont1}>Food</Typography>
              <Typography>By Some raman</Typography>
            </Box>
            <Box>
              <Typography sx={styling.expenseFont}>-₹300</Typography>

              <Typography>{today}</Typography>
            </Box>
          </Box>
          <Box sx={styling.ExpensesContainer}>
            <Box sx={styling.iconBox}>
              <ElectricBoltIcon sx={styling.current} />
            </Box>
            <Box>
              <Typography sx={styling.expenseFont1}>Current Bill</Typography>
              <Typography>Current Bill</Typography>
            </Box>
            <Box>
              <Typography sx={styling.expenseFont}>-₹500</Typography>

              <Typography>{today}</Typography>
            </Box>
          </Box>
          <Box sx={styling.ExpensesContainer}>
            <Box sx={styling.lunchIconBox}>
              <MobileScreenShareIcon sx={styling.LunchDiningIcon} />
            </Box>
            <Box>
              <Typography sx={styling.expenseFont1}>Phone Bill</Typography>
              <Typography>Reacharge</Typography>
            </Box>
            <Box>
              <Typography sx={styling.expenseFont}>-₹300</Typography>

              <Typography>{today}</Typography>
            </Box>
          </Box>

          {AddTransaction.map((item, i) => {
            return (
              <Box key={i}>
                {item.Amount === "" ? (
                  ""
                ) : (
                  <Box sx={styling.ExpensesContainerMap}>
                    <Box sx={styling.lunchIconBoxMap}>
                      <MobileScreenShareIcon sx={styling.LunchDiningIcon} />
                    </Box>

                    <Box>
                      <Typography sx={styling.expenseFont1}>
                        {item.purpose}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography sx={styling.expensemapFont}>
                        +{item.Amount}
                      </Typography>
                      <Typography>{item.Time}</Typography>
                    </Box>
                  </Box>
                )}
              </Box>
            );
          })}

          <Box>
            {DelTransaction.map((item, i) => {
              return (
                <Box key={i}>
                  {item.purpose === "" ? (
                    ""
                  ) : (
                    <Box sx={styling.ExpensesContainerMap}>
                      <Box sx={styling.lunchIconBoxMap}>
                        <MobileScreenShareIcon sx={styling.LunchDiningIcon} />
                      </Box>

                      <Box>
                        <Typography sx={styling.expenseFont1}>
                          {item.purpose}
                        </Typography>
                      </Box>
                      <Box>
                        <Typography sx={styling.expensemapFontRemoved}>
                          -{item.Removedbalance}
                        </Typography>
                        <Typography sx={{ paddingTop: "30px" }}>
                          {item.Time}
                        </Typography>
                      </Box>
                    </Box>
                  )}
                </Box>
              );
            })}
          </Box>
        </Box>

        <Box
          sx={{
            textAlign: "center",
            marginLeft: "75%",
            color: "rgb(127,61,255)",
          }}
          // onClick={move}
        >
          <Typography>
            <Link to="Transfer" state={{ data: AddTransaction }}>
              ...see more
            </Link>
          </Typography>
        </Box>
      </Box>
      {/* <TransferCompo data={AddTransaction} /> */}
    </>
  );
};

export default Header;
