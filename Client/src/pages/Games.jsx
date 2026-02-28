import React from "react";
import { ExternalLink, Code2, Database, Globe, Server, Settings as SettingsIcon, Brain, Shield, PenTool, Cpu } from "lucide-react";

const gamesData = [
  {
    category: "C++",
    skill: "Problem Solving",
    platform: "Codewars",
    description: "Solve kata-style challenges using C++",
    icon: Code2,
    link: "https://www.codewars.com/"
  },
  {
    category: "C++",
    skill: "Data Structures",
    platform: "Codingame",
    description: "Learn DSA through competitive game scenarios",
    icon: Code2,
    link: "https://www.codingame.com/"
  },
  {
    category: "C++",
    skill: "Competitive Programming",
    platform: "HackerEarth",
    description: "Practice C++ via challenges & contests",
    icon: Code2,
    link: "https://www.hackerearth.com/"
  },
  {
    category: "Python",
    skill: "Logic & IQ Building",
    platform: "CheckiO",
    description: "Python puzzles that improve logical thinking",
    icon: Cpu,
    link: "https://py.checkio.org/"
  },
  {
    category: "Python",
    skill: "Algorithmic Thinking",
    platform: "Codingame",
    description: "AI bots & logic-based Python games",
    icon: Cpu,
    link: "https://www.codingame.com/"
  },
  {
    category: "Python",
    skill: "Syntax & Speed",
    platform: "CodeCombat",
    description: "RPG-style Python learning",
    icon: Cpu,
    link: "https://codecombat.com/"
  },
  {
    category: "Java",
    skill: "Core Java",
    platform: "Codingame",
    description: "Java challenges in real-time simulations",
    icon: Database,
    link: "https://www.codingame.com/"
  },
  {
    category: "Java",
    skill: "OOP",
    platform: "Codewars",
    description: "OOP-focused Java kata",
    icon: Database,
    link: "https://www.codewars.com/"
  },
  {
    category: "Java",
    skill: "Logic Building",
    platform: "HackerRank",
    description: "Java tracks with progressive difficulty",
    icon: Database,
    link: "https://www.hackerrank.com/domains/java"
  },
  {
    category: "SQL",
    skill: "Advanced Queries",
    platform: "HackerRank SQL",
    description: "Hands-on SQL challenges",
    icon: Database,
    link: "https://www.hackerrank.com/domains/sql"
  },
  {
    category: "Frontend",
    skill: "HTML & CSS Basics",
    platform: "Flexbox Froggy",
    description: "Learn Flexbox through a game",
    icon: Globe,
    link: "https://flexboxfroggy.com/"
  },
  {
    category: "Frontend",
    skill: "CSS Grid",
    platform: "Grid Garden",
    description: "Master CSS Grid visually",
    icon: Globe,
    link: "https://cssgridgarden.com/"
  },
  {
    category: "Frontend",
    skill: "JavaScript Logic",
    platform: "CodeCombat JS",
    description: "Game-based JavaScript learning",
    icon: Globe,
    link: "https://codecombat.com/"
  },
  {
    category: "Frontend",
    skill: "DOM Manipulation",
    platform: "JS Challenger",
    description: "Interactive JS mini-games",
    icon: Globe,
    link: "https://www.jschallenger.com/"
  },
  {
    category: "Frontend",
    skill: "React Basics",
    platform: "Scrimba",
    description: "Interactive React coding playground",
    icon: Globe,
    link: "https://scrimba.com/learn/learnreact"
  },
  {
    category: "Backend",
    skill: "Node.js Fundamentals",
    platform: "Nodeschool",
    description: "Self-guided Node.js workshops",
    icon: Server,
    link: "https://nodeschool.io/"
  },
  {
    category: "Backend",
    skill: "API Development",
    platform: "Postman Academy",
    description: "Learn APIs via hands-on tasks",
    icon: Server,
    link: "https://academy.postman.com/"
  },
  {
    category: "Backend",
    skill: "Backend Logic",
    platform: "Codingame",
    description: "Server-side logic puzzles",
    icon: Server,
    link: "https://www.codingame.com/"
  },
  {
    category: "DevOps",
    skill: "Git Control",
    platform: "Learn Git Branching",
    description: "Visual Git learning game",
    icon: SettingsIcon,
    link: "https://learngitbranching.js.org/"
  },
  {
    category: "DevOps",
    skill: "CI/CD Basics",
    platform: "Katacoda",
    description: "Interactive DevOps scenarios",
    icon: SettingsIcon,
    link: "https://www.katacoda.com/"
  },
  {
    category: "AWS",
    skill: "Cloud Fundamentals",
    platform: "AWS Cloud Quest",
    description: "RPG-style AWS learning",
    icon: Globe,
    link: "https://aws.amazon.com/training/digital/aws-cloud-quest/"
  },
  {
    category: "AWS",
    skill: "EC2 & Networking",
    platform: "AWS Skill Builder",
    description: "Hands-on AWS labs",
    icon: Globe,
    link: "https://explore.skillbuilder.aws/"
  },
  {
    category: "AWS",
    skill: "Serverless",
    platform: "AWS Lambda Labs",
    description: "Learn Lambda through labs",
    icon: Globe,
    link: "https://aws.amazon.com/lambda/resources/workshops-and-labs/"
  },
  {
    category: "Problem Solving",
    skill: "Logical Reasoning",
    platform: "Project Euler",
    description: "Math + logic coding problems",
    icon: Brain,
    link: "https://projecteuler.net/"
  },
  {
    category: "Problem Solving",
    skill: "Competitive Thinking",
    platform: "Codeforces",
    description: "Algorithmic battles",
    icon: Brain,
    link: "https://codeforces.com/"
  },
  {
    category: "AI / ML",
    skill: "ML Logic",
    platform: "Teachable Machine",
    description: "Train models visually",
    icon: Brain,
    link: "https://teachablemachine.withgoogle.com/"
  },
  {
    category: "Cybersecurity",
    skill: "Security Basics",
    platform: "OverTheWire",
    description: "Wargames for security",
    icon: Shield,
    link: "https://overthewire.org/wargames/"
  },
  {
    category: "System Design",
    skill: "Architecture Thinking",
    platform: "Excalidraw",
    description: "Visual system design practice",
    icon: PenTool,
    link: "https://excalidraw.com/"
  }
];

const Games = () => {
  return (
    <div className="m-3 2xl:m-6">
      <div className="flex justify-between items-center mb-3 2xl:mb-6">
        <div>
          <h1 className="text-2xl font-bold">Programming Games</h1>
          <p className="text-gray-400 text-sm">Enhance your skills through interactive challenges and gamified learning.</p>
        </div>
      </div>

      <div className="bg-primary border border-[var(--border)] rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[var(--hover-red)]/10 border-b border-[var(--border)]">
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Category</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Skill / Platform</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Description</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {gamesData.map((game, index) => (
                <tr key={index} className="hover:bg-[var(--hover-red)]/5 transition-colors group">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <game.icon className="size-4 text-[var(--btn)]" />
                      <span className="font-semibold text-gray-200">{game.category}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex flex-col">
                      <span className="font-bold text-gray-100">{game.skill}</span>
                      <span className="text-xs text-gray-500">{game.platform}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-gray-400">{game.description}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <a
                      href={game.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center p-2 rounded-lg bg-[var(--hover-red)] text-gray-300 hover:bg-[var(--btn)] hover:text-white transition-all"
                    >
                      <ExternalLink className="size-4" />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Games;
