import { Article } from './types';

export const INITIAL_ARTICLES: Article[] = [
  {
    id: 'proof-of-history',
    title: 'Proof of History (PoH)',
    excerpt: 'The clock before consensus. How Solana solves the time problem in distributed systems to achieve sub-second finality.',
    category: 'Fundamental',
    readTime: '5 min',
    imageGradient: 'from-purple-600 to-blue-600',
    content: `# Proof of History: A Clock for Blockchain

Proof of History (PoH) is often confused with a consensus mechanism, but it is actually a cryptographic clock that precedes consensus. It enables Solana to create a historical record that proves that an event has occurred at a specific moment in time.

## The Problem with Time
In distributed systems, agreeing on time is notoriously difficult. Nodes in a network can't simply trust a timestamp from another node.

## The Solana Solution
PoH uses a high-frequency Verifiable Delay Function (VDF). It requires a specific number of sequential steps to evaluate, but produces a unique output that can be efficiently and publicly verified.

### Key Benefits:
*   **Reduced Latency**: Nodes don't need to wait for others to confirm time.
*   **High Throughput**: Allows for block generation to be streamed.
*   **Ordering**: Provides a cryptographic guarantee of the order of events.`
  },
  {
    id: 'tower-bft',
    title: 'Tower BFT',
    excerpt: 'Solana’s custom implementation of PBFT that leverages Proof of History to reduce messaging overhead and latency.',
    category: 'Technology',
    readTime: '7 min',
    imageGradient: 'from-green-500 to-emerald-700'
  },
  {
    id: 'sealevel',
    title: 'Sealevel Parallel Runtime',
    excerpt: 'The world’s first parallel smart contract runtime. Processing tens of thousands of contracts simultaneously.',
    category: 'Technology',
    readTime: '6 min',
    imageGradient: 'from-orange-500 to-red-500'
  },
  {
    id: 'gulf-stream',
    title: 'Gulf Stream',
    excerpt: 'Pushing transaction caching to the edge. How Solana manages the mempool without a mempool.',
    category: 'Technology',
    readTime: '4 min',
    imageGradient: 'from-blue-400 to-cyan-300'
  },
  {
    id: 'solana-vs-eth',
    title: 'Solana vs. Ethereum',
    excerpt: 'A deep dive into the architectural differences: Monolithic vs. Modular, State management, and Consensus.',
    category: 'Ecosystem',
    readTime: '8 min',
    imageGradient: 'from-slate-700 to-slate-900'
  },
  {
    id: 'turbine',
    title: 'Turbine Block Propagation',
    excerpt: 'Breaking blocks into tiny packets to stream data across the network efficiently using UDP.',
    category: 'Technology',
    readTime: '5 min',
    imageGradient: 'from-pink-500 to-rose-500'
  }
];