const cryptoQuiz =  [
    {
      id: 101,
      question: "What is the name of the first cryptocurrency ever created?",
      options: ["Ethereum", "Litecoin", "Bitcoin", "Dogecoin"],
      correctAnswer: "Bitcoin"
    },
    {
      id: 102,
      question: "Who is credited with creating Bitcoin?",
      options: ["Vitalik Buterin", "Charlie Lee", "Satoshi Nakamoto", "Elon Musk"],
      correctAnswer: "Satoshi Nakamoto"
    },
    {
      id: 103,
      question: "What technology underlies most cryptocurrencies?",
      options: ["Artificial Intelligence", "Blockchain", "Cloud Computing", "Big Data"],
      correctAnswer: "Blockchain"
    },
    {
      id: 104,
      question: "What is the smallest unit of Bitcoin called?",
      options: ["Gwei", "Shatoshi", "Satoshi", "Finney"],
      correctAnswer: "Satoshi"
    },
    {
      id: 105,
      question: "What is Ethereum primarily known for?",
      options: ["Smart contracts", "Privacy transactions", "Fast payments", "Centralized finance"],
      correctAnswer: "Smart contracts"
    },
    {
      id: 106,
      question: "What is a private key in crypto?",
      options: [
        "A secret code that controls your funds",
        "A public blockchain address",
        "A method for mining",
        "A type of digital wallet"
      ],
      correctAnswer: "A secret code that controls your funds"
    },
    {
      id: 107,
      question: "Which consensus mechanism does Bitcoin use?",
      options: [
        "Proof of Stake (PoS)",
        "Delegated Proof of Stake (DPoS)",
        "Proof of Work (PoW)",
        "Proof of Authority (PoA)"
      ],
      correctAnswer: "Proof of Work (PoW)"
    },
    {
      id: 108,
      question: "What is the purpose of a crypto wallet?",
      options: [
        "To store physical cryptocurrency",
        "To trade stocks",
        "To securely store and manage private and public keys",
        "To mine Bitcoin"
      ],
      correctAnswer: "To securely store and manage private and public keys"
    },
    {
      id: 109,
      question: "What is the maximum supply of Bitcoin?",
      options: ["1 million", "21 million", "50 million", "Unlimited"],
      correctAnswer: "21 million"
    },
    {
      id: 110,
      question: "What is an NFT?",
      options: [
        "A type of smart contract",
        "A cryptocurrency",
        "A unique digital asset stored on the blockchain",
        "A private key"
      ],
      correctAnswer: "A unique digital asset stored on the blockchain"
    }
  ];

const bitcoinQuiz = [
    {
      id: 201,
      question: "What is the primary purpose of cryptocurrency?",
      options: [
        "To replace cash entirely",
        "To be used only for illegal activities",
        "To provide decentralized digital transactions",
        "To eliminate traditional banking"
      ],
      correctAnswer: "To provide decentralized digital transactions"
    },
    {
      id: 202,
      question: "Which of the following is NOT a cryptocurrency?",
      options: ["Bitcoin", "PayPal", "Ethereum", "Cardano"],
      correctAnswer: "PayPal"
    },
    {
      id: 203,
      question: "What makes blockchain technology secure?",
      options: [
        "It is stored on a single central server",
        "It uses decentralized and cryptographic verification",
        "It is managed by governments",
        "It has a single point of failure"
      ],
      correctAnswer: "It uses decentralized and cryptographic verification"
    },
    {
      id: 204,
      question: "What does “HODL” mean in the crypto world?",
      options: [
        "A new type of digital currency",
        "Holding onto cryptocurrency instead of selling it",
        "A mining technique",
        "A scammer’s tactic"
      ],
      correctAnswer: "Holding onto cryptocurrency instead of selling it"
    },
    {
      id: 205,
      question: "What is a smart contract?",
      options: [
        "A self-executing contract stored on a blockchain",
        "A legally binding paper contract",
        "A digital wallet",
        "A trading algorithm"
      ],
      correctAnswer: "A self-executing contract stored on a blockchain"
    },
    {
      id: 206,
      question: "What is the function of a crypto miner?",
      options: [
        "To create new fiat currency",
        "To validate and add transactions to the blockchain",
        "To hack the blockchain",
        "To delete old transactions"
      ],
      correctAnswer: "To validate and add transactions to the blockchain"
    },
    {
      id: 207,
      question: "Which of these is a well-known decentralized finance (DeFi) platform?",
      options: ["Visa", "Uniswap", "Western Union", "Ripple"],
      correctAnswer: "Uniswap"
    },
    {
      id: 208,
      question: "What is the purpose of a cryptocurrency whitepaper?",
      options: [
        "To explain the purpose and technology behind a crypto project",
        "To list all cryptocurrency holders",
        "To prove ownership of a crypto asset",
        "To track blockchain transactions"
      ],
      correctAnswer: "To explain the purpose and technology behind a crypto project"
    },
    {
      id: 209,
      question: "Which type of crypto wallet is considered the most secure?",
      options: ["Exchange wallet", "Mobile wallet", "Online wallet", "Hardware wallet"],
      correctAnswer: "Hardware wallet"
    },
    {
      id: 210,
      question: "What is the key benefit of using a decentralized exchange (DEX) over a centralized exchange (CEX)?",
      options: [
        "Users retain full control over their private keys",
        "It is owned by a single company",
        "It offers lower transaction fees",
        "It guarantees no risk of fraud"
      ],
      correctAnswer: "Users retain full control over their private keys"
    }
  ];

const ethereumQuiz = [
    {
      id: 301,
      question: "Who is the creator of Ethereum?",
      options: ["Satoshi Nakamoto", "Vitalik Buterin", "Changpeng Zhao", "Charles Hoskinson"],
      correctAnswer: "Vitalik Buterin"
    },
    {
      id: 302,
      question: "What year was Ethereum launched?",
      options: ["2009", "2013", "2015", "2017"],
      correctAnswer: "2015"
    },
    {
      id: 303,
      question: "What is the primary purpose of Ethereum?",
      options: [
        "A decentralized social media platform",
        "A blockchain for smart contracts and decentralized applications (dApps)",
        "A centralized payment system",
        "A privacy-focused cryptocurrency"
      ],
      correctAnswer: "A blockchain for smart contracts and decentralized applications (dApps)"
    },
    {
      id: 304,
      question: "What is the native cryptocurrency of Ethereum?",
      options: ["Bitcoin (BTC)", "Ether (ETH)", "Litecoin (LTC)", "Ripple (XRP)"],
      correctAnswer: "Ether (ETH)"
    },
    {
      id: 305,
      question: "What is a smart contract?",
      options: [
        "A legally binding digital document",
        "A method for mining cryptocurrencies",
        "A self-executing program on the blockchain",
        "A secure way to send money"
      ],
      correctAnswer: "A self-executing program on the blockchain"
    },
    {
      id: 306,
      question: "What is Ethereum 2.0 designed to improve?",
      options: [
        "Higher transaction fees",
        "Scalability, security, and energy efficiency",
        "Increased centralization",
        "Slower transaction processing"
      ],
      correctAnswer: "Scalability, security, and energy efficiency"
    },
    {
      id: 307,
      question: "What consensus mechanism did Ethereum switch to in 2022?",
      options: [
        "Proof of Work (PoW)",
        "Delegated Proof of Stake (DPoS)",
        "Proof of Stake (PoS)",
        "Byzantine Fault Tolerance (BFT)"
      ],
      correctAnswer: "Proof of Stake (PoS)"
    },
    {
      id: 308,
      question: "What is the Ethereum Virtual Machine (EVM)?",
      options: [
        "A tool for mining Ethereum",
        "A type of crypto exchange",
        "A decentralized computing platform for executing smart contracts",
        "A storage system for crypto wallets"
      ],
      correctAnswer: "A decentralized computing platform for executing smart contracts"
    },
    {
      id: 309,
      question: "What is gas in Ethereum?",
      options: [
        "A fuel used for Ethereum mining",
        "A stablecoin on the Ethereum network",
        "A fee required to process transactions and execute smart contracts",
        "A government tax on Ethereum transactions"
      ],
      correctAnswer: "A fee required to process transactions and execute smart contracts"
    },
    {
      id: 310,
      question: "What are ERC-20 tokens?",
      options: [
        "A type of physical Ethereum coin",
        "A standard for fungible tokens on Ethereum",
        "A special type of Bitcoin token",
        "A private blockchain feature"
      ],
      correctAnswer: "A standard for fungible tokens on Ethereum"
    }
  ];

const economyQuiz = [
    {
      id: 401,
      question: "What is the basic definition of economics?",
      options: [
        "The study of money and banking",
        "The science of stock markets",
        "The study of how societies allocate scarce resources",
        "The study of business profits"
      ],
      correctAnswer: "The study of how societies allocate scarce resources"
    },
    {
      id: 402,
      question: "What is GDP (Gross Domestic Product)?",
      options: [
        "The total amount of money in a country",
        "The total value of goods and services produced in a country",
        "The national debt of a country",
        "The total amount of exported goods"
      ],
      correctAnswer: "The total value of goods and services produced in a country"
    },
    {
      id: 403,
      question: "What is inflation?",
      options: [
        "A general increase in prices over time",
        "A decrease in employment rates",
        "An increase in the value of money",
        "A reduction in production of goods"
      ],
      correctAnswer: "A general increase in prices over time"
    },
    {
      id: 404,
      question: "What is the main tool used by central banks to control inflation?",
      options: [
        "Printing more money",
        "Adjusting interest rates",
        "Increasing government spending",
        "Selling government bonds"
      ],
      correctAnswer: "Adjusting interest rates"
    },
    {
      id: 405,
      question: "What is the difference between microeconomics and macroeconomics?",
      options: [
        "Microeconomics studies large economies, while macroeconomics studies small businesses",
        "Microeconomics focuses on developing countries, while macroeconomics focuses on developed nations",
        "Microeconomics looks at individual consumers and businesses, while macroeconomics studies entire economies",
        "They are the same field of study"
      ],
      correctAnswer: "Microeconomics looks at individual consumers and businesses, while macroeconomics studies entire economies"
    },
    {
      id: 406,
      question: "What happens during a recession?",
      options: [
        "Economic growth speeds up",
        "The economy shrinks for two or more consecutive quarters",
        "Prices of goods fall permanently",
        "Stock markets reach all-time highs"
      ],
      correctAnswer: "The economy shrinks for two or more consecutive quarters"
    },
    {
      id: 407,
      question: "What is a free market economy?",
      options: [
        "An economy where prices are determined by supply and demand with little government intervention",
        "An economy fully controlled by the government",
        "An economy where businesses are owned by the state",
        "A market where only essential goods are sold"
      ],
      correctAnswer: "An economy where prices are determined by supply and demand with little government intervention"
    },
    {
      id: 408,
      question: "What is the law of supply and demand?",
      options: [
        "Prices are determined by the relationship between the availability of goods (supply) and consumer desire (demand)",
        "Governments set all prices to stabilize the market",
        "Demand increases when prices rise",
        "Supply remains constant regardless of demand"
      ],
      correctAnswer: "Prices are determined by the relationship between the availability of goods (supply) and consumer desire (demand)"
    },
    {
      id: 409,
      question: "What is fiscal policy?",
      options: [
        "Government policies on taxation and spending to influence the economy",
        "The study of financial planning",
        "The central bank’s control over interest rates",
        "A company’s strategy to increase profits"
      ],
      correctAnswer: "Government policies on taxation and spending to influence the economy"
    },
    {
      id: 410,
      question: "What is the purpose of a central bank?",
      options: [
        "To lend money to private banks only",
        "To regulate the monetary system and stabilize the economy",
        "To control all stock market transactions",
        "To provide loans to businesses"
      ],
      correctAnswer: "To regulate the monetary system and stabilize the economy"
    }
  ];

export { cryptoQuiz, bitcoinQuiz, ethereumQuiz, economyQuiz };
