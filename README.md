# Water Intake Tracker

A fully homomorphic encryption (FHE) powered water intake tracking dApp built with Next.js, Hardhat, and Zama's fhEVM.

## Features

- **Privacy-First**: Uses fully homomorphic encryption to keep your water intake data private
- **Decentralized**: Runs on Ethereum-compatible blockchains
- **User-Friendly**: Modern React interface with real-time updates
- **Secure**: Cryptographic guarantees ensure data privacy

## Architecture

### Smart Contract
- **Solidity**: Core contract logic with FHE operations
- **fhEVM**: Zama's fully homomorphic encryption virtual machine
- **Hardhat**: Development and testing framework

### Frontend
- **Next.js**: React framework with TypeScript
- **RainbowKit**: Wallet connection interface
- **Tailwind CSS**: Utility-first styling
- **Wagmi**: Ethereum interaction hooks

## Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd pro11
```

2. Install dependencies
```bash
npm install
```

3. Start Hardhat local network
```bash
npx hardhat node
```

4. Deploy contracts (in another terminal)
```bash
npx hardhat deploy --network localhost
```

5. Start the frontend
```bash
cd frontend
npm run dev
```

## Development

### Running Tests
```bash
npm test
```

### Building for Production
```bash
cd frontend
npm run build
```

## Project Structure

```
├── contracts/          # Solidity smart contracts
├── frontend/           # Next.js application
├── test/              # Contract tests
├── tasks/             # Hardhat tasks
├── types/             # TypeScript type definitions
└── hardhat.config.ts  # Hardhat configuration
```

## Contributing

This project follows conventional commit standards. Please ensure all commits follow the format:

```
feat(scope): description
fix(scope): description
docs(scope): description
```

## License

BSD-3-Clause-Clear
