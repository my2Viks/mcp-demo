import Link from 'next/link'
import { StarIcon, ScaleIcon, ShieldExclamationIcon } from '@heroicons/react/20/solid'
import RiskBadge from './RiskBadge'

// Technology icon mapping
const getTechIcon = (tech: string) => {
  const normalizedTech = tech.toLowerCase()
  
  // TypeScript
  if (normalizedTech.includes('typescript')) {
    return (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none">
        <rect width="24" height="24" fill="#3178C6"/>
        <path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="white"/>
      </svg>
    )
  }
  
  // JavaScript / Node.js
  if (normalizedTech.includes('javascript') || normalizedTech.includes('node')) {
    return (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none">
        <rect width="24" height="24" fill="#F7DF1E"/>
        <path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z" fill="#323330"/>
      </svg>
    )
  }
  
  // Python
  if (normalizedTech.includes('python')) {
    return (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none">
        <defs>
          <linearGradient id="python-gradient-1" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#387EB8"/>
            <stop offset="100%" stopColor="#366994"/>
          </linearGradient>
          <linearGradient id="python-gradient-2" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFE873"/>
            <stop offset="100%" stopColor="#FFD43B"/>
          </linearGradient>
        </defs>
        <path d="M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09z" fill="url(#python-gradient-1)"/>
        <path d="M21.09 6.145l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z" fill="url(#python-gradient-2)"/>
      </svg>
    )
  }
  
  // Go
  if (normalizedTech.includes('go') || normalizedTech === 'go') {
    return (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="#00ADD8">
        <path d="M1.811 10.231c-.047 0-.058-.023-.035-.059l.246-.315c.023-.035.081-.058.128-.058h4.172c.046 0 .058.035.035.07l-.199.303c-.023.036-.082.07-.117.07zM.047 11.306c-.047 0-.059-.023-.035-.058l.245-.316c.023-.035.082-.058.129-.058h5.328c.047 0 .07.035.058.07l-.093.28c-.012.047-.058.07-.105.07zm2.828 1.075c-.047 0-.059-.035-.035-.07l.163-.292c.023-.035.07-.07.117-.07h2.337c.047 0 .07.035.07.082l-.023.28c0 .047-.047.082-.082.082zm12.129-2.36c-.736.187-1.239.327-1.963.514-.176.046-.187.058-.34-.117-.174-.199-.303-.327-.548-.444-.737-.362-1.45-.257-2.115.175-.795.514-1.204 1.274-1.192 2.22.011.935.654 1.706 1.577 1.835.795.105 1.46-.175 1.987-.77.105-.13.198-.27.315-.434H10.47c-.245 0-.304-.152-.222-.35.152-.362.432-.97.596-1.274a.315.315 0 0 1 .292-.187h4.253c-.023.316-.023.631-.07.947a4.983 4.983 0 0 1-.958 2.29c-.841 1.11-1.94 1.8-3.33 1.986-1.145.152-2.209-.07-3.143-.77-.865-.655-1.356-1.52-1.484-2.595-.152-1.274.222-2.419.993-3.424.83-1.086 1.928-1.776 3.272-2.02 1.098-.198 2.15-.07 3.096.571.62.41 1.063.97 1.356 1.648.07.105.023.164-.117.2m3.868 6.461c-1.064-.024-2.034-.328-2.852-1.029a3.665 3.665 0 0 1-1.262-2.255c-.21-1.32.152-2.489.947-3.529.853-1.122 1.881-1.706 3.272-1.95 1.192-.21 2.314-.095 3.33.595.923.63 1.496 1.484 1.648 2.605.198 1.578-.257 2.863-1.344 3.962-.771.783-1.718 1.273-2.805 1.495-.315.06-.63.07-.934.106zm2.78-4.72c-.011-.153-.011-.27-.034-.387-.21-1.157-1.274-1.81-2.384-1.554-1.087.245-1.788.935-2.045 2.033-.21.912.234 1.835 1.075 2.21.643.28 1.285.244 1.905-.07.923-.48 1.425-1.228 1.484-2.233z"/>
      </svg>
    )
  }
  
  // Java
  if (normalizedTech.includes('java')) {
    return (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="#007396">
        <path d="M8.851 18.56s-.917.534.653.714c1.902.218 2.874.187 4.969-.211 0 0 .552.346 1.321.646-4.699 2.013-10.633-.118-6.943-1.149M8.276 15.933s-1.028.761.542.924c2.032.209 3.636.227 6.413-.308 0 0 .384.389.987.602-5.679 1.661-12.007.13-7.942-1.218M13.116 11.475c1.158 1.333-.304 2.533-.304 2.533s2.939-1.518 1.589-3.418c-1.261-1.772-2.228-2.652 3.007-5.688 0-.001-8.216 2.051-4.292 6.573M19.33 20.504s.679.559-.747.991c-2.712.822-11.288 1.069-13.669.033-.856-.373.75-.89 1.254-.998.527-.114.828-.093.828-.093-.953-.671-6.156 1.317-2.643 1.887 9.58 1.553 17.462-.7 14.977-1.82M9.292 13.21s-4.362 1.036-1.544 1.412c1.189.159 3.561.123 5.77-.062 1.806-.152 3.618-.477 3.618-.477s-.637.272-1.098.587c-4.429 1.165-12.986.623-10.522-.568 2.082-1.006 3.776-.892 3.776-.892M17.116 17.584c4.503-2.34 2.421-4.589.968-4.285-.355.074-.515.138-.515.138s.132-.207.385-.297c2.875-1.011 5.086 2.981-.928 4.562 0-.001.07-.062.09-.118M14.401 0s2.494 2.494-2.365 6.33c-3.896 3.077-.888 4.832-.001 6.836-2.274-2.053-3.943-3.858-2.824-5.539 1.644-2.469 6.197-3.665 5.19-7.627M9.734 23.924c4.322.277 10.959-.153 11.116-2.198 0 0-.302.775-3.572 1.391-3.688.694-8.239.613-10.937.168 0-.001.553.457 3.393.639"/>
      </svg>
    )
  }
  
  // Ruby
  if (normalizedTech.includes('ruby')) {
    return (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="#CC342D">
        <path d="M20.156.083c3.033.525 3.893 2.598 3.829 4.77L24 4.822 22.635 22.71 4.89 23.926h.016C3.433 23.864.15 23.729 0 19.139l1.645-3 2.819 6.586.503 1.172 2.805-9.144-.03.007.016-.03 9.255 2.956-1.396-5.431-.99-3.9 8.82-.569-.615-.51L16.5 2.114 20.159.073l-.003.01zM0 19.089zM5.13 5.073c3.561-3.533 8.157-5.621 9.922-3.84 1.762 1.777-.105 6.105-3.673 9.636-3.563 3.532-8.103 5.734-9.864 3.957-1.766-1.777.045-6.217 3.612-9.75l.003-.003z"/>
      </svg>
    )
  }
  
  // Docker
  if (normalizedTech.includes('docker')) {
    return (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="#2496ED">
        <path d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.185.185.186m-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.185H8.1a.185.185 0 00-.185.185v1.887c0 .102.083.185.185.186m-2.964 0h2.119a.186.186 0 00.185-.186V6.29a.185.185 0 00-.185-.185H5.136a.186.186 0 00-.186.185v1.887c0 .102.084.185.186.186m5.893 2.715h2.118a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.184-.186h-2.12a.186.186 0 00-.186.186v1.887c0 .102.084.185.186.185m-2.92 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.082.185.185.185M23.763 9.89c-.065-.051-.672-.51-1.954-.51-.338 0-.676.03-1.01.087-.239-1.676-.988-2.614-2.358-2.955l-.484-.127-.127.484a4.759 4.759 0 00-.332 2.481c.052.387.156.739.298 1.056-.146.088-.31.17-.477.246-.576.242-1.197.36-1.819.36H.751l-.25 1.3c-.25 1.299-.262 2.621-.015 3.917.285 1.46.944 2.627 1.964 3.478 1.156.967 2.803 1.456 4.894 1.456 3.076 0 5.625-.893 7.582-2.655 1.955-1.759 3.189-4.132 3.672-7.058 1.047-.039 1.934-.456 2.437-1.149l.179-.24-.19-.23-.003-.005z"/>
      </svg>
    )
  }
  
  // MongoDB
  if (normalizedTech.includes('mongo')) {
    return (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="#47A248">
        <path d="M17.193 9.555c-1.264-5.58-4.252-7.414-4.573-8.115-.28-.394-.53-.954-.735-1.44-.036.495-.055.685-.523 1.184-.723.566-4.438 3.682-4.74 10.02-.282 5.912 4.27 9.435 4.888 9.884l.07.05A73.49 73.49 0 0111.91 24h.481c.114-1.032.284-2.056.51-3.07.417-.296 4.604-3.254 4.291-11.375zM12 18.033c-.37-.493-1.562-2.2-1.68-4.515-.123-2.412.6-4.312 1.68-5.553 1.08 1.241 1.803 3.141 1.68 5.553-.118 2.315-1.31 4.022-1.68 4.515z"/>
      </svg>
    )
  }
  
  // PostgreSQL / MySQL / Redis / Elasticsearch
  if (normalizedTech.includes('postgres') || normalizedTech.includes('mysql') || normalizedTech.includes('redis') || normalizedTech.includes('elastic')) {
    const color = normalizedTech.includes('postgres') ? '#336791' :
                  normalizedTech.includes('mysql') ? '#4479A1' :
                  normalizedTech.includes('redis') ? '#DC382D' : '#005571'
    return (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill={color}>
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 7v10M9 12h6" stroke="white" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    )
  }
  
  // Kubernetes
  if (normalizedTech.includes('kubernetes')) {
    return (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="#326CE5">
        <path d="M10.204 14.35l.007.01-.999 2.413a5.171 5.171 0 0 1-2.075-2.597l2.578-.437.004.005a.44.44 0 0 1 .485.606zm-.833-2.129a.44.44 0 0 0 .173-.756l.002-.011-1.916-1.77a5.18 5.18 0 0 0-1.043 2.2l2.493.635.007-.002a.44.44 0 0 0 .284-.296zm-3.527 1.188a5.18 5.18 0 0 1 1.039-2.203l1.925 1.768a.44.44 0 0 1-.167.751l-.001.011-2.503.634a5.166 5.166 0 0 1-.293-.961zm8.471-1.853a.44.44 0 0 0-.699-.337l-.01-.005-1.773 1.918a5.182 5.182 0 0 1 2.199 1.039l.632-2.493.006-.007a.44.44 0 0 0-.355-.115zm-2.047.489a.44.44 0 0 1-.761.173l-.012-.001-1.772-1.916a5.182 5.182 0 0 0-2.2 1.043l.634 2.493.003.007a.44.44 0 0 1 .293.292l-.001.007.635 2.493a5.182 5.182 0 0 0 2.203-1.039l-1.768-1.925a.44.44 0 0 1 .173-.761l.011-.001 1.918-1.773a5.18 5.18 0 0 0-1.039-2.199l-2.493.632-.007.006a.44.44 0 0 0-.115-.355l.001-.011a5.18 5.18 0 0 1 2.203 1.039l1.768-1.925a.44.44 0 0 1 .761.173l.001.012 1.772 1.916a5.182 5.182 0 0 0 2.2-1.043l-.634-2.493-.003-.007a.44.44 0 0 1-.293-.292l.001-.007-.635-2.493a5.182 5.182 0 0 0-2.203 1.039l1.768 1.925a.44.44 0 0 1-.173.761l-.011.001-1.918 1.773a5.18 5.18 0 0 0 1.039 2.199l2.493-.632.007-.006a.44.44 0 0 0 .115.355l-.001.011zm.173 3.123a.44.44 0 0 1-.761-.173l-.001-.012-1.772-1.916a5.182 5.182 0 0 0-2.2 1.043l.634 2.493.003.007a.44.44 0 0 1 .293.292l-.001.007.635 2.493a5.182 5.182 0 0 0 2.203-1.039l-1.768-1.925a.44.44 0 0 1 .173-.761l.011-.001 1.918-1.773a5.18 5.18 0 0 0-1.039-2.199l-2.493.632-.007.006a.44.44 0 0 0-.115-.355l.001-.011zm-8.98-.172a.44.44 0 0 1 .355.115l-.001.011a5.18 5.18 0 0 0 2.199-1.039l-1.925-1.768a.44.44 0 0 1 .173-.761l.012-.001 1.916-1.772a5.182 5.182 0 0 0-1.043-2.2l-2.493.634-.007.003a.44.44 0 0 0-.292-.284l-.007.001-2.493-.635a5.182 5.182 0 0 0 1.039 2.203l1.925 1.768a.44.44 0 0 1-.173.761l-.012.001-1.916 1.772a5.182 5.182 0 0 0 1.043 2.2l2.493-.634z"/>
      </svg>
    )
  }
  
  // GraphQL
  if (normalizedTech.includes('graphql')) {
    return (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="#E10098">
        <path d="M12.002 0a2.138 2.138 0 100 4.277 2.138 2.138 0 100-4.277zm8.54 4.931a2.138 2.138 0 100 4.277 2.138 2.138 0 100-4.277zm0 9.862a2.138 2.138 0 100 4.277 2.138 2.138 0 100-4.277zm-8.54 4.931a2.138 2.138 0 100 4.276 2.138 2.138 0 100-4.276zm-8.542-4.93a2.138 2.138 0 100 4.276 2.138 2.138 0 100-4.277zm0-9.863a2.138 2.138 0 100 4.277 2.138 2.138 0 100-4.277zm8.542-3.378L2.953 6.777v10.448l9.049 5.224 9.047-5.224V6.777zm0 1.601l7.66 13.27H4.34zm-1.387.371L3.97 15.037V7.363zm2.774 0l6.646 3.838v7.674zM5.355 17.44h13.293l-6.646 3.836z"/>
      </svg>
    )
  }
  
  // Default/Generic icon
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    </svg>
  )
}

interface McpServerCardProps {
  server: {
    id: string
    name: string
    githubUrl: string
    stars: number
    isVerified: boolean
    verifiedBy?: string
    lastScannedAt: string
    risk: string
    license: string
    vulnerabilities: {
      critical: number
      high: number
      medium: number
      low: number
      total: number
    }
    description: string
    categories: string[]
    technologies: string[]
  }
}

export default function McpServerCard({ server }: McpServerCardProps) {
  return (
    <Link
      href={`/server/${server.id}`}
      className="group relative isolate flex flex-col overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-gray-900/5 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 dark:bg-gray-800 dark:ring-white/10"
    >
      {/* Gradient overlay for high-risk servers */}
      {server.risk === 'high' && (
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-red-500 via-orange-500 to-red-500"></div>
      )}
      
      {/* Card Content */}
      <div className="flex-1 px-6 py-6">
        {/* Header: Name + Verified Badge + Risk */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-semibold text-gray-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400 truncate">
                {server.name}
              </h3>
              {server.isVerified && (
                <div className="relative group/verified cursor-pointer" title="Official">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-blue-600 dark:text-blue-400">
                    <path fillRule="evenodd" d="M8.603 3.799A4.49 4.49 0 0112 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 013.498 1.307 4.491 4.491 0 011.307 3.497A4.49 4.49 0 0121.75 12a4.49 4.49 0 01-1.549 3.397 4.491 4.491 0 01-1.307 3.497 4.491 4.491 0 01-3.497 1.307A4.49 4.49 0 0112 21.75a4.49 4.49 0 01-3.397-1.549 4.49 4.49 0 01-3.498-1.306 4.491 4.491 0 01-1.307-3.498A4.49 4.49 0 012.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 011.307-3.497 4.49 4.49 0 013.497-1.307zm7.007 6.387a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
                  </svg>
                  {/* Tooltip */}
                  <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 px-2 py-1 text-xs font-medium text-white bg-gray-900 rounded opacity-0 group-hover/verified:opacity-100 pointer-events-none whitespace-nowrap dark:bg-gray-700 transition-opacity z-10">
                    Official
                  </span>
                </div>
              )}
            </div>
            {/* Author name and tech icons row */}
            <div className="mt-0.5 flex items-center gap-2 flex-wrap">
              {(() => {
                // Extract author from verifiedBy or GitHub URL
                let author = server.verifiedBy;
                if (!author && server.githubUrl) {
                  // Extract username from GitHub URL (e.g., https://github.com/username/repo)
                  const match = server.githubUrl.match(/github\.com\/([^\/]+)/);
                  if (match && match[1]) {
                    author = `@${match[1]}`;
                  }
                }
                
                return author ? (
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    by {author}
                  </p>
                ) : null;
              })()}
              {/* Technology icons with tooltips */}
              {server.technologies && server.technologies.length > 0 && (
                <div className="flex items-center gap-1">
                  {server.technologies.slice(0, 4).map((tech) => (
                    <div
                      key={tech}
                      className="relative group/tech cursor-pointer"
                      title={tech}
                    >
                      {getTechIcon(tech)}
                      {/* Tooltip */}
                      <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 px-2 py-1 text-xs font-medium text-white bg-gray-900 rounded opacity-0 group-hover/tech:opacity-100 pointer-events-none whitespace-nowrap dark:bg-gray-700 transition-opacity z-10">
                        {tech}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="flex-shrink-0">
            <RiskBadge risk={server.risk} size="sm" />
          </div>
        </div>

        {/* Description - Most Important */}
        <p className="mt-4 text-sm text-gray-600 leading-relaxed dark:text-gray-400">
          {server.description}
        </p>

        {/* Categories */}
        {server.categories && server.categories.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {server.categories.slice(0, 3).map((category, idx) => {
              const colors = [
                'bg-indigo-50 text-indigo-700 ring-indigo-600/20 dark:bg-indigo-500/10 dark:text-indigo-400 dark:ring-indigo-500/20',
                'bg-purple-50 text-purple-700 ring-purple-600/20 dark:bg-purple-500/10 dark:text-purple-400 dark:ring-purple-500/20',
                'bg-blue-50 text-blue-700 ring-blue-600/20 dark:bg-blue-500/10 dark:text-blue-400 dark:ring-blue-500/20'
              ]
              return (
                <span
                  key={category}
                  className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${colors[idx % 3]}`}
                >
                  {category}
                </span>
              )
            })}
          </div>
        )}

        {/* Key Metrics Bar */}
        <div className="mt-6 grid grid-cols-3 gap-4 rounded-xl bg-gradient-to-br from-gray-50 to-gray-100/50 p-4 dark:from-gray-900/50 dark:to-gray-800/50">
          {/* Popularity */}
          <div>
            <div className="flex items-center justify-center gap-1.5">
              <StarIcon className="h-5 w-5 text-yellow-500 dark:text-yellow-400 flex-shrink-0" />
              <span className="text-lg font-bold text-gray-900 dark:text-white">
                {server.stars >= 1000 ? `${(server.stars / 1000).toFixed(1)}k` : server.stars}
              </span>
            </div>
            <div className="mt-1 text-xs font-medium text-gray-600 dark:text-gray-400 text-center">Stars</div>
          </div>

          {/* Vulnerabilities */}
          <div>
            <div className="flex items-center justify-center gap-1.5">
              <ShieldExclamationIcon className={`h-5 w-5 flex-shrink-0 ${
                server.vulnerabilities.total > 0 
                  ? 'text-orange-500 dark:text-orange-400' 
                  : 'text-green-500 dark:text-green-400'
              }`} />
              <span className="text-lg font-bold text-gray-900 dark:text-white">
                {server.vulnerabilities.total}
              </span>
            </div>
            <div className="mt-1 text-xs font-medium text-gray-600 dark:text-gray-400 text-center">
              Vulns
            </div>
          </div>

          {/* License */}
          <div>
            <div className="flex items-center justify-center gap-1.5">
              <ScaleIcon className="h-5 w-5 text-indigo-500 dark:text-indigo-400 flex-shrink-0" />
              <span className="text-sm font-bold text-gray-900 dark:text-white truncate">
                {server.license}
              </span>
            </div>
            <div className="mt-1 text-xs font-medium text-gray-600 dark:text-gray-400 text-center">License</div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-gray-100 px-6 py-3 text-xs font-medium text-gray-500 dark:border-gray-700/50 dark:text-gray-400">
        Last scanned {server.lastScannedAt}
      </div>
    </Link>
  )
}
