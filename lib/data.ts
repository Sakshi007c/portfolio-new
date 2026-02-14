import { IProject } from '@/types';

export const GENERAL_INFO = {
    email: 'er.sakshichopra@gmail.com',


    
};

export const SOCIAL_LINKS = [
    { name: 'github', url: 'https://github.com/Sakshi007c' },
    { name: 'linkedin', url: 'https://www.linkedin.com/in/sakshi007c/' },
    { name: 'leetcode', url: 'https://leetcode.com/u/sakshichopra_/' },
   
];

export const MY_STACK = {
    programming: [
        {
            name: 'C++',
            icon: '/logo/c++.png',
        },
        {
            name: 'C',
            icon: '/logo/c.png',
        },
        {
            name: 'JavaScript',
            icon: '/logo/js.png',
        },
    ],

    web: [
        {
            name: 'HTML5',
            icon: '/logo/html.png',
        },
        {
            name: 'CSS3',
            icon: '/logo/css.png',
        },
    ],

    database: [
        {
            name: 'MySQL',
            icon: '/logo/mysql.svg',
        },
        {
            name: 'PostgreSQL',
            icon: '/logo/postgreSQL.png',
        },
    ],

    coreConcepts: [
        { name: 'Data Structures & Algorithms' },
        { name: 'Object-Oriented Programming' },
        { name: 'Database Management Systems' },
        { name: 'Operating Systems' },
        { name: 'Computer Networks' },
        { name: 'Software Engineering' },
    ],

    tools: [
        {
            name: 'Git',
            icon: '/logo/git.png',
        },
        {
            name: 'GitHub',
            icon: '/logo/github.png',
        },
    
    ],
};


export const PROJECTS: IProject[] = [
   {
    title: 'Coinnect',
    slug: 'coinnect-ico-dapp',
    liveUrl: '', // add if deployed (e.g., testnet link or GitHub)
    year: 2025,
    description: `
      Coinnect is a decentralized ICO (Initial Coin Offering) application designed to enable secure and transparent blockchain-based fundraising. <br/><br/>

      Key Features:<br/>
      <ul>
        <li>🔐 Secure Fundraising: Built using ERC-20 token standards for reliable token distribution</li>
        <li>📜 Smart Contract Governance: Automated and transparent management using Solidity contracts</li>
        <li>💰 Token Transactions: Seamless token buying and transfer mechanisms</li>
        <li>🔗 Wallet Integration: Connected user wallets for smooth blockchain interaction</li>
        <li>📊 Real-Time Updates: Live tracking of funds raised to maintain transparency</li>
      </ul><br/>

      Technical Highlights:
      <ul>
        <li>Developed and deployed smart contracts using Solidity</li>
        <li>Integrated frontend with blockchain using JavaScript</li>
        <li>Implemented ERC-20 compliant token structure</li>
        <li>Designed responsive UI using HTML and CSS</li>
        <li>Ensured secure transaction validation and state management</li>
      </ul>
    `,
    role: `
      Blockchain & Frontend Developer <br/>
      Led the end-to-end development process:
      <ul>
        <li>🧠 Smart Contracts: Designed and implemented ERC-20 based token logic</li>
        <li>🔐 Security: Ensured transparent and secure fundraising mechanisms</li>
        <li>🎨 Frontend: Built responsive user interface using HTML, CSS, and JavaScript</li>
        <li>🔗 Web3 Integration: Connected smart contracts with frontend for real-time interaction</li>
        <li>📈 Optimization: Streamlined token transactions for efficient performance</li>
      </ul>
    `,
    techStack: [
        'Solidity',
        'JavaScript',
        'HTML',
        'CSS',
        'ERC-20',
        'Web3',
    ],
    thumbnail: '/projects/thumbnail/coinnect.webp',
    longThumbnail: '/projects/long/coinnect.webp',
    images: [
        '/projects/images/coinnect-1.png',
        '/projects/images/coinnect-2.png',
    ],
},

   
];

export const MY_EXPERIENCE = [
    {
        title: 'Technical Co-Lead',
        company: 'Microsoft Student Chapter - BV',
        duration: 'September 2024 - Present',
    },
    
];
