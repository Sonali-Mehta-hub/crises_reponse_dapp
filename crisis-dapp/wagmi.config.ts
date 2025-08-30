import { createConfig, http } from "wagmi";
import { mainnet, sepolia } from "wagmi/chains";
import { injected, metaMask, walletConnect } from 'wagmi/connectors';
import { ganache } from "./lib/chains";

// Create the chains array with proper typing
export const chains = [ganache, sepolia, mainnet] as const;

export const config = createConfig({
  chains,connectors: [
    injected(),
    metaMask(),
    walletConnect({
      projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || '64600b8e1f5a57ce5f6b80d55fafbb08',
    }),
  ],
  transports: {
    [ganache.id]: http("http://127.0.0.1:7545"),
    [sepolia.id]: http(),
    [mainnet.id]: http(),
  },
});
declare module 'wagmi' {
  interface Register {
    config: typeof config
  }
}