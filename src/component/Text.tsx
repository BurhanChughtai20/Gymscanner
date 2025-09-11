// src/components/Text/Text.tsx

import React from 'react';
import type { TextProps } from '../component/text/types';
import type { TextTag } from "../component/text/types";
const Text: React.FC<TextProps> = ({ 
  as: Tag = 'p', 
  children, 
  className = '', 
  size 
}) => {
  const getSizeClass = (tag: TextTag, size?: string) => {
    if (size) {
      switch (size) {
        case 'sm':
          return 'text-sm';
        case 'md':
          return 'text-base';
        case 'lg':
          return 'text-lg';
        case 'xl':
          return 'text-xl';
        default:
          return 'text-base';
      }
    };
    switch (tag) {
      case 'h1':
        return 'text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight text-center mb-4 ';
      case 'h2':
        return 'text-2xl md:text-3xl font-bold tracking-tight text-white';
      case 'h3':
        return 'text-xl md:text-3xl font-semibold text-white';
      case 'h4':
        return 'text-xl md:text-2xl font-semibold text-white';
      case 'h5':
        return 'text-lg md:text-xl font-medium text-white';
      case 'h6':
        return 'text-base font-normal text-white';
      case 'p':
        return 'text-sm leading-relaxed mt-2 text-white';
      case 'span':
        return 'text-2xl text-gray-400';
      case 'small':
        return 'text-xs text-gray-500';
      case 'strong':
        return 'font-bold';
      default:
        return '';
    }
  };

  const combinedClasses = `${getSizeClass(Tag, size)} ${className}`;

  return (
    <Tag className={combinedClasses}>
      {children}
    </Tag>
  );
};

export default Text;