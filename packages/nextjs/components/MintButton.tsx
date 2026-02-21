import { useAccount } from "wagmi";
import { useScaffoldContractWrite } from "~~/hooks/scaffold-eth";

export const MintButton = () => {
  const { address } = useAccount();

  const { writeAsync, isLoading, isMining } = useScaffoldContractWrite({
    contractName: "YourCollectible",
    functionName: "mintItem",
    args: [address, "QmUpUyK38QgT9thz1rmaEynxM6YYF6DoJcvThbTQAXhpsp"],
  });

  return (
    <button
      className="cyber-button"
      onClick={() => writeAsync()}
      disabled={isLoading || isMining}
      style={{
        width: "100%",
        maxWidth: "300px",
        margin: "0 auto",
      }}
    >
      {isLoading || isMining ? "MINTING..." : "MINT NFT"}
    </button>
  );
};
