const {ethers} = require("ethers");
const provider = new ethers.JsonRpcProvider("https://eth-sepolia.g.alchemy.com/v2/4WaBMKHAiQqcNep7fhAk_UohTynogOdg");

const contractAddress = "0x3a00b527333b2430cd112a6bacac130b75e00c3f";
const contractABI = [
	{
		"inputs": [],
		"name": "sendEthContract",
		"outputs": [],
		"stateMutability": "payable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "_user",
				"type": "address"
			}
		],
		"name": "sendEthUser",
		"outputs": [],
		"stateMutability": "payable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_num",
				"type": "uint256"
			}
		],
		"name": "setValue",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "_address",
				"type": "address"
			}
		],
		"name": "accountBalance",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "contractBalance",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "getValue",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "name",
		"outputs": [
			{
				"internalType": "string",
				"name": "",
				"type": "string"
			}
		],
		"stateMutability": "view",
		"type": "function"
	}
];


const contractInteraction = async () => {
    const contract = new ethers.Contract(contractAddress, contractABI, provider);

    const ContractName = await contract.name();
    console.log("Contract Name: ", ContractName);

    const contractValue = await contract.getValue();
    console.log("Contract Value: ", contractValue.toString());

    const contractBal = await contract.contractBalance();
    console.log("Contract Balance: ", ethers.formatEther(contractBal));

    const accountBal = await contract.accountBalance("0x1437945A7555662920F8B6172194b833cBa08d1A");
    console.log("Account Balance: ", ethers.formatEther(accountBal));
};

contractInteraction();