import {InputBox} from './componenet/Input';
import {useCurrencyInfo} from './hooks/currencyInfo';


import { useState } from 'react';

function App() {
  
  const [amount,setAmount]=useState(0);
  const [from,setFrom]=useState("usd");
  const [to,setTo]=useState("inr");
  const [convertedAmount,setConvertedAmount]=useState(0);

  const currencyInfo=useCurrencyInfo(from);

const options=  Object.keys(currencyInfo);

const swap=()=>{
  setFrom(to);
  setTo(from);
  setConvertedAmount(amount);
  setAmount(convertedAmount);
}

const convert=()=>{
  setConvertedAmount(amount*currencyInfo[to])
}
  return (
    <>
<div className='w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat'
style={{backgroundImage:`url('https://img.freepik.com/free-vector/global-digital-money-transfer-techno-concept-background-design_1017-52486.jpg?t=st=1760032238~exp=1760035838~hmac=d1ee248e877e20c61141e32615b69737b733be68e8b960f69ab535abad4c364a&w=1480')`}}
>
<form onSubmit={(e)=>{
  e.preventDefault();
  convert()
}}>
  <div className='w-full mb-1'>
    <InputBox label="From"
amount={amount}
currencyOption={options}
onCurrencyChange={(currency)=>setAmount(currency)}
selectCurrency={from}
onAmountChange={(amount)=>setAmount(amount)}
/>
  </div>
  <div className='relative w-full h-0.5'>
    <button type='button' className='absolute left-1/2
    -translate-x-1/2
    -translate-y-1/2 border-2
    border-white rounded-md
    bg-blue-600 text-white px-2 py-0.5'
    onClick={swap}>
    Swap
    </button>
  </div>
  <div className='w-full mt-1 mb-4'>
    <InputBox label="To"
    
    amount={convertedAmount}
currencyOption={options}
onCurrencyChange={(currency)=>setTo(currency)}
selectCurrency={from}
amountDisable/> 
  </div>
  <button type='submit' className='w-full bg-blue-600 text-white px-4 py-3 rounded-lg'>
    Convert {from.toUpperCase()} to {to.toUpperCase()}
  </button>
</form>
</div>
    </>
  )
}

export default App
