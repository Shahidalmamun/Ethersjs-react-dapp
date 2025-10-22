const {ethers} = require("ethers");

const provider = new ethers.JsonRpcProvider("https://eth-sepolia.g.alchemy.com/v2/4WaBMKHAiQqcNep7fhAk_UohTynogOdg");

const queryBlock = async () => {
    const blockNumber = await provider.getBlockNumber();
    console.log("current block number: ", blockNumber);

    const balance = await provider.getBalance("0x1437945A7555662920F8B6172194b833cBa08d1A");
    console.log("account balance: ", ethers.formatEther(balance));
}

queryBlock();