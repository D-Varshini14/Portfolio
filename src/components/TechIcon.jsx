import {
  BarChart3,
  BrainCircuit,
  Cloud,
  Code2,
  Database,
  FileSpreadsheet,
  GitBranch,
  Layers,
  Radio,
  Server,
  Sparkles,
  Terminal,
} from 'lucide-react';

export default function TechIcon({ name, className = 'w-5 h-5' }) {
  switch (name) {
    case 'python':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8l.01 1.85h3.88v.56H6.57S4 5.92 4 9.7c0 3.78 2.25 3.65 2.25 3.65h1.34v-1.75s-.07-2.25 2.21-2.25h3.82s2.14.03 2.14-2.07V3.85S16.08 2 11.9 2Zm-2.12 1.07a.69.69 0 1 1 0 1.38.69.69 0 0 1 0-1.38Z"
            fill="currentColor"
            fillOpacity="0.9"
          />
          <path
            d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8l-.01-1.85h-3.88v-.56h5.42S20 18.08 20 14.3c0-3.78-2.25-3.65-2.25-3.65h-1.34v1.75s.07 2.25-2.21 2.25h-3.82s-2.14-.03-2.14 2.07v3.43S7.92 22 12.1 22Zm2.12-1.07a.69.69 0 1 1 0-1.38.69.69 0 0 1 0 1.38Z"
            fill="#5EEAD4"
          />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#60A5FA" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="currentColor" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(60 12 12)"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(120 12 12)"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M10.5 11v5.1c0 1.2-.65 1.9-1.75 1.9-.75 0-1.3-.32-1.65-.85M14 16.9c.38.65 1.05 1.1 2 1.1 1.15 0 1.9-.62 1.9-1.56 0-.96-.62-1.34-1.78-1.8l-.62-.25c-.9-.36-1.35-.74-1.35-1.5 0-.8.65-1.39 1.6-1.39.72 0 1.25.28 1.63.84"
            stroke="#5EEAD4"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'html':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M8 8h8l-.3 2.5H10l.2 2.2h5.2l-.4 4-3 .9-3-.9-.2-1.8" stroke="#5EEAD4" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'css':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M8 8h8l-.4 4.2H9.5M15.4 12.2l-.3 4-3.1.9-3.1-.9" stroke="#60A5FA" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'php':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="12" rx="9.5" ry="5.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M7.5 14v-4h1.7c.7 0 1.1.4 1.1 1s-.4 1-1.1 1H7.5M11.8 14V9.2m0 2.3h1.6c.5 0 .8.3.8.8V14M15.8 14v-4h1.7c.7 0 1.1.4 1.1 1s-.4 1-1.1 1h-1.7" stroke="#5EEAD4" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'node':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.5 20.2 7.2v9.6L12 21.5l-8.2-4.7V7.2L12 2.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M9.5 14.5v-5l5 5v-5" stroke="#5EEAD4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'express':
      return <Server className={className} />;
    case 'socket':
      return <Radio className={className} />;
    case 'mongodb':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 3c2.8 3.2 4.5 6.4 4.5 9.8 0 3.3-1.8 5.6-4.5 7.4-2.7-1.8-4.5-4.1-4.5-7.4C7.5 9.4 9.2 6.2 12 3Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M12 7v14" stroke="#5EEAD4" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'mysql':
      return <Database className={className} />;
    case 'git':
      return <GitBranch className={className} />;
    case 'vscode':
      return <Code2 className={className} />;
    case 'cloud':
      return <Cloud className={className} />;
    case 'spark':
      return <Sparkles className={className} />;
    case 'ml':
      return <BrainCircuit className={className} />;
    case 'data':
      return <Layers className={className} />;
    case 'chart':
      return <BarChart3 className={className} />;
    case 'office':
      return <FileSpreadsheet className={className} />;
    default:
      return <Terminal className={className} />;
  }
}
