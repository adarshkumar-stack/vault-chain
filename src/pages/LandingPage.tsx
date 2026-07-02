
import { useWallet } from "@solana/wallet-adapter-react";
import {
  WalletConnectButton,
  WalletDisconnectButton,
  WalletMultiButton,
} from "@solana/wallet-adapter-react-ui";
import { useState } from "react";
import { TokenForm } from "../components/Form";

function LandingPage() {
  const { connected } = useWallet();
  const [tokenform, useTokenForm] = useState(false)

  return (
    <div className="flex-col justify-center items-center">
      <div className="h-screen w-screen p-4 bg-radial-[at_50%_100%] from-[#0e004e] via-[#000000] to-black">

        <div>
          <div className="px-4 py-2 flex justify-between items-start">
            <span className="text-2xl font-bold bg-linear-to-tl from-red-700 via-neutral-100 to-purple-700 text-transparent bg-clip-text">
              Vault Chain
            </span>
            <div className="flex items-center gap-3">
              <WalletMultiButton />
              {connected? <WalletDisconnectButton/> : null}
            </div>
          </div>
        </div>
        <div className="w-full flex mt-8">
          <div className="py-20 pl-10 basis-1/2 tracking-tight">
            <div className="text-8xl bg-linear-to-br from-neutral-400 via-neutral-500 to-neutral-800 text-transparent bg-clip-text leading-19">
              Manage all of your <span className="text-orange-800">tokens</span>
            </div>
            <div className="mt-4 opacity-70 text-3xl text-neutral-600">
              All at the same place
            </div>
          </div>
          <div className="flex flex-1 justify-between items-center p-20 pr-30">
            <button
              className="m-2 rounded-2xl p-[1px] bg-linear-to-br from-purple-500 via-gray-800 to-red-500 transition-all delay-75 cursor-pointer hover:-translate-y-0.5 ease-in"
              
            >
              <span className="flex justify-center items-center py-3 px-7 rounded-2xl bg-black">
                <span className="mr-1 bg-linear-to-r from-red-500 to-purple-500 text-transparent bg-clip-text">
                  New Token
                </span>
              </span>
            </button>

            <button
              className="m-2 rounded-2xl p-[1px] bg-linear-to-br from-red-500 via-gray-800 to-purple-500 transition-all delay-75 cursor-pointer hover:-translate-y-0.5 ease-in"
              
            >
              <span className="flex justify-center items-center py-3 px-8 rounded-2xl bg-black text-white">
                <span className="mr-1 bg-linear-to-r from-purple-500 to-red-500 text-transparent bg-clip-text">
                  My Token
                </span>
              </span>
            </button>
          </div>
        </div>
      </div>
      
    </div>
  );
}

export default LandingPage;
