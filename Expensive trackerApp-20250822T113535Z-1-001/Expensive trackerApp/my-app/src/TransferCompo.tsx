import { Box, Typography } from '@mui/material';
import React from 'react';
import { useLocation } from 'react-router-dom';
import { styling } from './HeaderStyle';
import NotificationsIcon from '@mui/icons-material/Notifications';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import AddBoxIcon from '@mui/icons-material/AddBox';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import WalletIcon from '@mui/icons-material/Wallet';
import ShoppingBasketIcon from '@mui/icons-material/ShoppingBasket';
import LunchDiningIcon from '@mui/icons-material/LunchDining';
import SubscriptionsIcon from '@mui/icons-material/Subscriptions';
import MobileScreenShareIcon from '@mui/icons-material/MobileScreenShare';
import ElectricBoltIcon from '@mui/icons-material/ElectricBolt';
import ThumbUpAltIcon from '@mui/icons-material/ThumbUpAlt';
import {Link} from 'react-router-dom'


 
 interface IState{
       data:{
        id: number;
        Amount: string;
        purpose: string;
        MinBlc: number;
        totalBlc: number;
        Time: string;
        Removedbalance: number;

       }[]
       

 }

const TransferCompo = () => {
  const today= new Date().toLocaleTimeString()
 
   const {state}=useLocation()
   const {data}=state
   console.log( data , "lwff")
  return (
    <Box>
      <Box sx={styling.ExpenseTrackBox}>
        <Typography sx={styling.ExpenseTracFont} >All transaction Details</Typography>
        </Box>

        <Box >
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
              <Typography sx={styling.expenseFont}>-₹1500</Typography>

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
              <Typography sx={styling.expenseFont}>-₹1300</Typography>

              <Typography>{today}</Typography>
            </Box>
          </Box>
        </Box>
        <Box >
          <Box sx={styling.ExpensesContainer}>
            <Box sx={styling.iconBox}>
              <ShoppingBasketIcon sx={styling.ShopIcon} />
            </Box>
            <Box>
              <Typography sx={styling.expenseFont1}>Shopping</Typography>
              <Typography>By Some Groceries</Typography>
            </Box>
            <Box>
              <Typography sx={styling.expenseFont}>-₹1500</Typography>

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
              <Typography sx={styling.expenseFont}>-₹700</Typography>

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
              <Typography sx={styling.expenseFont}>-₹900</Typography>

              <Typography>{today}</Typography>
            </Box>
          </Box>
         
         
        </Box>

        {data.map((item:any, i:number) => {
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

<Box
          sx={{
            textAlign: "center",
            marginLeft: "75%",
            color: "rgb(127,61,255)",
          }}
          
        >
          <Typography>
          <Link to="/"  >
         Back to main page
        </Link>
            
            </Typography>
        </Box>
         
    </Box>
  )
}

export default TransferCompo