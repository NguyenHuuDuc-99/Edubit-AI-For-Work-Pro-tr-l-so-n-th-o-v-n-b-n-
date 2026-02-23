import React from 'react';

interface MarkdownRendererProps {
  content: string;
}

const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
  // A very basic markdown parser to handle Bold (**text**), Headers (###), and Lists (-).
  // For production, a library like react-markdown is recommended, but this avoids dependencies.

  const lines = content.split('\n');

  return (
    <div className="text-slate-800 leading-relaxed space-y-3">
      {lines.map((line, index) => {
        // Headers
        if (line.startsWith('### ')) {
          return <h3 key={index} className="text-lg font-bold text-slate-900 mt-4 mb-2">{parseBold(line.replace('### ', ''))}</h3>;
        }
        if (line.startsWith('## ')) {
          return <h2 key={index} className="text-xl font-bold text-slate-900 mt-5 mb-3 border-b pb-1">{parseBold(line.replace('## ', ''))}</h2>;
        }
        if (line.startsWith('# ')) {
          return <h1 key={index} className="text-2xl font-bold text-slate-900 mt-6 mb-4">{parseBold(line.replace('# ', ''))}</h1>;
        }

        // Horizontal Rule
        if (line.trim() === '---') {
          return <hr key={index} className="my-6 border-slate-200" />;
        }

        // Bullet points
        if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
           const cleanLine = line.trim().substring(2);
           return (
             <div key={index} className="flex items-start ml-4">
               <span className="mr-2 text-slate-500">•</span>
               <span>{parseBold(cleanLine)}</span>
             </div>
           );
        }

        // Empty lines
        if (line.trim() === '') {
          return <div key={index} className="h-2"></div>;
        }

        // Normal text
        return <p key={index} className="whitespace-pre-wrap">{parseBold(line)}</p>;
      })}
    </div>
  );
};

// Helper to parse **bold** text
const parseBold = (text: string) => {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="font-semibold text-slate-900">{part.slice(2, -2)}</strong>;
    }
    return part;
  });
};

export default MarkdownRenderer;
