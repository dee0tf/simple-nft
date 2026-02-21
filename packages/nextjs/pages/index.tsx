import Head from "next/head";
import Image from "next/image";
import { MintButton } from "../components/MintButton";
import type { NextPage } from "next";

const Home: NextPage = () => {
  return (
    <>
      <Head>
        <title>Cyber Dog NFT | SpeedRunEthereum</title>
        <meta name="description" content="Mint your legendary Cyber Dog NFT on Sepolia testnet" />
      </Head>

      {/* Animated Grid Background */}
      <div className="cyber-grid-bg" />
      <div className="scan-line" />

      <div className="min-h-screen flex items-center justify-center py-12 px-4">
        <div className="cyber-container w-full">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-6xl md:text-8xl font-bold mb-4 gradient-text">CYBER DOG NFT</h1>
            <p className="text-xl md:text-2xl mb-2" style={{ color: "#00D9FF" }}>
              SpeedRunEthereum Challenge 0
            </p>
            <p className="text-lg opacity-75" style={{ color: "#00FF88" }}>
              Mint Your Legendary Vaporwave NFT
            </p>
          </div>

          {/* Main Content Grid */}
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            {/* NFT Preview Card */}
            <div className="nft-card">
              <div className="relative aspect-square rounded-lg overflow-hidden mb-6 neon-border">
                <Image src="/nft-assets/cyber-dog.png" alt="Cyber Dog NFT" fill className="object-cover" priority />
              </div>
              <h2 className="text-2xl font-bold mb-2 neon-glow" style={{ color: "#00D9FF" }}>
                Cyber Dog Collection
              </h2>
              <p className="text-gray-300 mb-4">
                A legendary vaporwave-styled NFT featuring a cyber dog in a neon digital realm. Each mint creates a
                unique piece of blockchain art.
              </p>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="p-3 rounded-lg" style={{ background: "rgba(0, 217, 255, 0.1)" }}>
                  <p className="opacity-75">Network</p>
                  <p className="font-bold" style={{ color: "#00D9FF" }}>
                    Sepolia
                  </p>
                </div>
                <div className="p-3 rounded-lg" style={{ background: "rgba(217, 70, 239, 0.1)" }}>
                  <p className="opacity-75">Type</p>
                  <p className="font-bold" style={{ color: "#D946EF" }}>
                    ERC-721
                  </p>
                </div>
                <div className="p-3 rounded-lg" style={{ background: "rgba(255, 215, 0, 0.1)" }}>
                  <p className="opacity-75">Rarity</p>
                  <p className="font-bold" style={{ color: "#FFD700" }}>
                    Legendary
                  </p>
                </div>
                <div className="p-3 rounded-lg" style={{ background: "rgba(0, 255, 136, 0.1)" }}>
                  <p className="opacity-75">Theme</p>
                  <p className="font-bold" style={{ color: "#00FF88" }}>
                    Vaporwave
                  </p>
                </div>
              </div>
            </div>

            {/* Mint Section */}
            <div className="nft-card text-center">
              <h2 className="text-4xl font-bold mb-6 gradient-text">MINT YOUR NFT</h2>
              <p className="text-lg mb-8 text-gray-300">
                Connect your wallet and mint your own Cyber Dog NFT on the Sepolia testnet. Each NFT is stored on IPFS
                with permanent metadata.
              </p>

              <div className="mb-8">
                <MintButton />
              </div>

              <div className="space-y-4 text-left">
                <div className="flex items-start gap-3">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: "linear-gradient(135deg, #00D9FF, #D946EF)" }}
                  >
                    <span className="text-white font-bold">1</span>
                  </div>
                  <div>
                    <h3 className="font-bold mb-1" style={{ color: "#00D9FF" }}>
                      Connect Wallet
                    </h3>
                    <p className="text-sm text-gray-400">Connect MetaMask to Sepolia network</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: "linear-gradient(135deg, #D946EF, #FFD700)" }}
                  >
                    <span className="text-white font-bold">2</span>
                  </div>
                  <div>
                    <h3 className="font-bold mb-1" style={{ color: "#D946EF" }}>
                      Click Mint
                    </h3>
                    <p className="text-sm text-gray-400">Approve the transaction in your wallet</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: "linear-gradient(135deg, #FFD700, #00FF88)" }}
                  >
                    <span className="text-white font-bold">3</span>
                  </div>
                  <div>
                    <h3 className="font-bold mb-1" style={{ color: "#FFD700" }}>
                      Own Your NFT
                    </h3>
                    <p className="text-sm text-gray-400">Your Cyber Dog is now yours forever!</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Features Section */}
          <div className="mt-20 grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="text-center p-6 rounded-lg" style={{ background: "rgba(26, 26, 46, 0.6)" }}>
              <div className="text-4xl mb-4">🔒</div>
              <h3 className="text-xl font-bold mb-2" style={{ color: "#00D9FF" }}>
                Blockchain Secured
              </h3>
              <p className="text-gray-400 text-sm">Stored permanently on Ethereum blockchain with IPFS metadata</p>
            </div>

            <div className="text-center p-6 rounded-lg" style={{ background: "rgba(26, 26, 46, 0.6)" }}>
              <div className="text-4xl mb-4">✨</div>
              <h3 className="text-xl font-bold mb-2" style={{ color: "#D946EF" }}>
                Unique Artwork
              </h3>
              <p className="text-gray-400 text-sm">Vaporwave-styled cyber dog with neon aesthetics and retro vibes</p>
            </div>

            <div className="text-center p-6 rounded-lg" style={{ background: "rgba(26, 26, 46, 0.6)" }}>
              <div className="text-4xl mb-4">🚀</div>
              <h3 className="text-xl font-bold mb-2" style={{ color: "#FFD700" }}>
                Free to Mint
              </h3>
              <p className="text-gray-400 text-sm">Only pay gas fees on Sepolia testnet - get free ETH from faucets</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
