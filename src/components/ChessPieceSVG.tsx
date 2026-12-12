import React from 'react';
import { PieceColor, PieceSetId, PieceStyleMode, PieceType } from '../types/chess';
import { RealisticChessPieceSVG } from './RealisticChessPieceSVG';

interface ChessPieceSVGProps {
  type: PieceType;
  color: PieceColor;
  pieceSet: PieceSetId;
  pieceStyle?: PieceStyleMode;
  className?: string;
}

export const ChessPieceSVG: React.FC<ChessPieceSVGProps> = ({
  type,
  color,
  pieceSet,
  pieceStyle = 'illustrated',
  className = 'w-full h-full',
}) => {
  if (pieceStyle === 'realistic') {
    return (
      <RealisticChessPieceSVG
        type={type}
        color={color}
        pieceSet={pieceSet}
        className={className}
      />
    );
  }

  const isWhite = color === 'w';

  if (pieceSet === 'animals') {
    const body = isWhite ? '#FFFBF2' : '#4A3728';
    const shade = isWhite ? '#F3DEC0' : '#332419';
    const stroke = isWhite ? '#5C4028' : '#1A110B';
    const accent = isWhite ? '#F59E0B' : '#FBBF24';
    const cheek = isWhite ? '#FCA5A5' : '#D97706';
    const eye = isWhite ? '#291D14' : '#FFF7ED';

    return (
      <svg viewBox="0 0 64 64" className={`${className} drop-shadow-sm select-none`} aria-hidden="true">
        {/* Pedestal */}
        <ellipse cx="32" cy="56" rx="18" ry="4.5" fill={shade} stroke={stroke} strokeWidth="2" />
        <path d="M16 53 Q32 58 48 53 L45 48 Q32 51 19 48 Z" fill={body} stroke={stroke} strokeWidth="2" />

        {type === 'p' && (
          <g>
            {/* Pollito Explorador */}
            <circle cx="32" cy="36" r="13" fill={body} stroke={stroke} strokeWidth="2.2" />
            <path d="M22 41 Q32 45 42 41" fill="none" stroke={accent} strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="27" cy="33" r="2.2" fill={eye} />
            <circle cx="37" cy="33" r="2.2" fill={eye} />
            <polygon points="32,36 28.5,39.5 35.5,39.5" fill="#F97316" stroke={stroke} strokeWidth="1.2" strokeLinejoin="round" />
            <circle cx="23.5" cy="37" r="2.2" fill={cheek} opacity="0.7" />
            <circle cx="40.5" cy="37" r="2.2" fill={cheek} opacity="0.7" />
            {/* Little tuft */}
            <path d="M30 23 Q32 16 35 21 Q38 17 37 24" fill={accent} stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
          </g>
        )}

        {type === 'r' && (
          <g>
            {/* Tortuga Castillo */}
            <path d="M15 44 C15 30 49 30 49 44 Z" fill={isWhite ? '#86EFAC' : '#166534'} stroke={stroke} strokeWidth="2.2" />
            <path d="M23 36 L29 36 L32 39 L29 42 L23 42 L20 39 Z" fill={shade} opacity="0.45" />
            {/* Mini castle turret on top */}
            <rect x="24" y="18" width="16" height="14" rx="2" fill={body} stroke={stroke} strokeWidth="2.2" />
            <path d="M23 18 L23 13 L27 13 L27 16 L30 16 L30 13 L34 13 L34 16 L37 16 L37 13 L41 13 L41 18 Z" fill={accent} stroke={stroke} strokeWidth="1.8" strokeLinejoin="round" />
            {/* Friendly turtle head */}
            <circle cx="51" cy="40" r="6" fill={body} stroke={stroke} strokeWidth="2" />
            <circle cx="53" cy="39" r="1.4" fill={eye} />
          </g>
        )}

        {type === 'n' && (
          <g>
            {/* Ponny Saltarin */}
            <path d="M22 49 C20 38 22 25 31 18 L34 11 L39 16 C45 18 48 25 46 31 C44 34 39 34 36 33 C37 40 42 44 43 49 Z" fill={body} stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
            {/* Mane */}
            <path d="M22 26 Q16 28 19 34 Q15 38 21 43" fill="none" stroke={accent} strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="38" cy="23" r="2" fill={eye} />
            <circle cx="44" cy="28" r="1.3" fill={stroke} />
          </g>
        )}

        {type === 'b' && (
          <g>
            {/* Búho Sabio */}
            <ellipse cx="32" cy="37" rx="13" ry="14" fill={body} stroke={stroke} strokeWidth="2.2" />
            {/* Ear tufts */}
            <path d="M21 26 L18 19 L26 23" fill={shade} stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
            <path d="M43 26 L46 19 L38 23" fill={shade} stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
            {/* Big owl eyes */}
            <circle cx="27" cy="32" r="5" fill="#FFFFFF" stroke={stroke} strokeWidth="1.8" />
            <circle cx="37" cy="32" r="5" fill="#FFFFFF" stroke={stroke} strokeWidth="1.8" />
            <circle cx="27" cy="32" r="2.1" fill="#1E293B" />
            <circle cx="37" cy="32" r="2.1" fill="#1E293B" />
            <polygon points="32,35 29,39 35,39" fill={accent} stroke={stroke} strokeWidth="1.4" strokeLinejoin="round" />
            {/* Scholar cap */}
            <polygon points="32,12 20,18 32,23 44,18" fill={accent} stroke={stroke} strokeWidth="1.8" strokeLinejoin="round" />
          </g>
        )}

        {type === 'q' && (
          <g>
            {/* Leona Reina */}
            <path d="M19 49 L22 33 L42 33 L45 49 Z" fill={shade} stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
            <circle cx="32" cy="28" r="11" fill={body} stroke={stroke} strokeWidth="2.2" />
            <circle cx="22" cy="20" r="4" fill={body} stroke={stroke} strokeWidth="2" />
            <circle cx="42" cy="20" r="4" fill={body} stroke={stroke} strokeWidth="2" />
            <circle cx="28" cy="27" r="1.9" fill={eye} />
            <circle cx="36" cy="27" r="1.9" fill={eye} />
            <polygon points="32,30 29,33 35,33" fill={cheek} stroke={stroke} strokeWidth="1.2" />
            {/* Tiara */}
            <path d="M24 18 L27 11 L32 15 L37 11 L40 18 Z" fill={accent} stroke={stroke} strokeWidth="1.8" strokeLinejoin="round" />
            <circle cx="32" cy="10" r="2.2" fill="#EC4899" stroke={stroke} strokeWidth="1.2" />
          </g>
        )}

        {type === 'k' && (
          <g>
            {/* León Rey */}
            <circle cx="32" cy="32" r="16" fill={accent} stroke={stroke} strokeWidth="2.2" />
            <circle cx="32" cy="33" r="11" fill={body} stroke={stroke} strokeWidth="2" />
            <circle cx="28" cy="31" r="2" fill={eye} />
            <circle cx="36" cy="31" r="2" fill={eye} />
            <polygon points="32,34 29,37.5 35,37.5" fill={stroke} />
            <path d="M29 39 Q32 42 35 39" fill="none" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
            {/* Royal Crown */}
            <path d="M23 19 L25 10 L32 14 L39 10 L41 19 Z" fill="#FACC15" stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
            <line x1="32" y1="6" x2="32" y2="12" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
            <line x1="29" y1="9" x2="35" y2="9" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
          </g>
        )}
      </svg>
    );
  }

  if (pieceSet === 'forest') {
    const body = isWhite ? '#F4F9F4' : '#1E3A2F';
    const leaf = isWhite ? '#34D399' : '#10B981';
    const bark = isWhite ? '#E5D3B3' : '#3F2E21';
    const stroke = isWhite ? '#1E3A2F' : '#0B1914';
    const gold = '#FBBF24';
    const eye = isWhite ? '#1E293B' : '#ECFDF5';

    return (
      <svg viewBox="0 0 64 64" className={`${className} drop-shadow-sm select-none`} aria-hidden="true">
        <ellipse cx="32" cy="56" rx="18" ry="4.5" fill={bark} stroke={stroke} strokeWidth="2" />
        <path d="M17 53 L20 48 L44 48 L47 53 Z" fill={body} stroke={stroke} strokeWidth="2" strokeLinejoin="round" />

        {type === 'p' && (
          <g>
            {/* Duende Bellota */}
            <circle cx="32" cy="37" r="11" fill={body} stroke={stroke} strokeWidth="2.2" />
            <path d="M19 32 C19 20 45 20 45 32 Z" fill={bark} stroke={stroke} strokeWidth="2.2" />
            <path d="M32 21 Q36 13 41 15 Q37 21 32 21 Z" fill={leaf} stroke={stroke} strokeWidth="1.6" />
            <circle cx="28" cy="37" r="1.9" fill={eye} />
            <circle cx="36" cy="37" r="1.9" fill={eye} />
            <path d="M29 41 Q32 43.5 35 41" fill="none" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
          </g>
        )}

        {type === 'r' && (
          <g>
            {/* Torre Roble */}
            <path d="M23 48 L25 27 L39 27 L41 48 Z" fill={bark} stroke={stroke} strokeWidth="2.2" />
            <circle cx="24" cy="24" r="8" fill={leaf} stroke={stroke} strokeWidth="2" />
            <circle cx="40" cy="24" r="8" fill={leaf} stroke={stroke} strokeWidth="2" />
            <circle cx="32" cy="18" r="9" fill={leaf} stroke={stroke} strokeWidth="2" />
            <rect x="29" y="37" width="6" height="11" rx="3" fill={gold} stroke={stroke} strokeWidth="1.6" />
          </g>
        )}

        {type === 'n' && (
          <g>
            {/* Unicornio Veloz */}
            <path d="M22 49 C20 38 22 25 32 19 C38 17 47 22 46 30 C44 33 39 34 36 33 C37 40 42 44 43 49 Z" fill={body} stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
            {/* Spiral Horn */}
            <polygon points="34,19 42,7 38,21" fill={gold} stroke={stroke} strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M23 26 Q16 30 20 38" fill="none" stroke={leaf} strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="38" cy="24" r="1.9" fill={eye} />
          </g>
        )}

        {type === 'b' && (
          <g>
            {/* Zorro Mago */}
            <path d="M21 48 L25 31 L39 31 L43 48 Z" fill={isWhite ? '#FDBA74' : '#C2410C'} stroke={stroke} strokeWidth="2.2" />
            <polygon points="22,27 32,10 42,27" fill={leaf} stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
            <circle cx="32" cy="31" r="9" fill={isWhite ? '#FB923C' : '#EA580C'} stroke={stroke} strokeWidth="2" />
            <circle cx="28.5" cy="30" r="1.7" fill="#1E293B" />
            <circle cx="35.5" cy="30" r="1.7" fill="#1E293B" />
            <circle cx="32" cy="34" r="1.7" fill="#1E293B" />
          </g>
        )}

        {type === 'q' && (
          <g>
            {/* Hada Reina */}
            <ellipse cx="19" cy="33" rx="8" ry="5" transform="rotate(-25 19 33)" fill={leaf} opacity="0.85" stroke={stroke} strokeWidth="1.8" />
            <ellipse cx="45" cy="33" rx="8" ry="5" transform="rotate(25 45 33)" fill={leaf} opacity="0.85" stroke={stroke} strokeWidth="1.8" />
            <path d="M22 48 L27 30 L37 30 L42 48 Z" fill={body} stroke={stroke} strokeWidth="2.2" />
            <circle cx="32" cy="24" r="8" fill={body} stroke={stroke} strokeWidth="2" />
            <path d="M25 17 L28 11 L32 15 L36 11 L39 17 Z" fill={gold} stroke={stroke} strokeWidth="1.6" />
            <circle cx="29" cy="24" r="1.5" fill={eye} />
            <circle cx="35" cy="24" r="1.5" fill={eye} />
          </g>
        )}

        {type === 'k' && (
          <g>
            {/* Ciervo Rey */}
            <path d="M23 48 L26 32 L38 32 L41 48 Z" fill={bark} stroke={stroke} strokeWidth="2.2" />
            {/* Antlers */}
            <path d="M25 22 L17 12 M21 17 L16 18 M39 22 L47 12 M43 17 L48 18" fill="none" stroke={gold} strokeWidth="2.6" strokeLinecap="round" />
            <circle cx="32" cy="27" r="9.5" fill={body} stroke={stroke} strokeWidth="2.2" />
            <polygon points="27,18 32,11 37,18" fill={gold} stroke={stroke} strokeWidth="1.6" />
            <circle cx="28.5" cy="26" r="1.7" fill={eye} />
            <circle cx="35.5" cy="26" r="1.7" fill={eye} />
          </g>
        )}
      </svg>
    );
  }

  if (pieceSet === 'mario') {
    const baseFill = isWhite ? '#FFFDF7' : '#26263A';
    const baseShade = isWhite ? '#E2E8F0' : '#161624';
    const stroke = isWhite ? '#1E293B' : '#09090F';
    const primary = isWhite ? '#EF4444' : '#7C3AED';
    const secondary = isWhite ? '#2563EB' : '#334155';
    const skin = isWhite ? '#FDE68A' : '#CBD5E1';
    const gold = '#FACC15';

    return (
      <svg viewBox="0 0 64 64" className={`${className} drop-shadow-sm select-none`} aria-hidden="true">
        <ellipse cx="32" cy="56" rx="18" ry="4.5" fill={baseShade} stroke={stroke} strokeWidth="2" />
        <path d="M17 53 L20 48 L44 48 L47 53 Z" fill={baseFill} stroke={stroke} strokeWidth="2" strokeLinejoin="round" />

        {type === 'p' && (
          <g>
            {/* Champiñón Toad */}
            <rect x="24" y="34" width="16" height="14" rx="4" fill={baseFill} stroke={stroke} strokeWidth="2.2" />
            <circle cx="28" cy="40" r="1.7" fill={stroke} />
            <circle cx="36" cy="40" r="1.7" fill={stroke} />
            <path d="M15 35 C15 17 49 17 49 35 Z" fill={primary} stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
            <circle cx="32" cy="24" r="4.5" fill={baseFill} />
            <circle cx="22" cy="29" r="3" fill={baseFill} />
            <circle cx="42" cy="29" r="3" fill={baseFill} />
          </g>
        )}

        {type === 'r' && (
          <g>
            {/* Tubería + Bloque ? */}
            <rect x="21" y="29" width="22" height="19" fill={isWhite ? '#22C55E' : '#15803D'} stroke={stroke} strokeWidth="2.2" />
            <rect x="18" y="24" width="28" height="6" rx="1.5" fill={isWhite ? '#4ADE80' : '#16A34A'} stroke={stroke} strokeWidth="2.2" />
            <rect x="23" y="9" width="18" height="14" rx="2" fill={gold} stroke={stroke} strokeWidth="2.2" />
            <text x="32" y="20" textAnchor="middle" fontSize="12" fontWeight="900" fill={stroke}>?</text>
          </g>
        )}

        {type === 'n' && (
          <g>
            {/* Dino Yoshi */}
            <path d="M21 48 L24 31 L40 31 L42 48 Z" fill={isWhite ? '#22C55E' : '#0D9488'} stroke={stroke} strokeWidth="2.2" />
            <circle cx="35" cy="24" r="10" fill={isWhite ? '#4ADE80' : '#14B8A6'} stroke={stroke} strokeWidth="2.2" />
            <circle cx="44" cy="26" r="7" fill={isWhite ? '#4ADE80' : '#14B8A6'} stroke={stroke} strokeWidth="2.2" />
            <circle cx="25" cy="20" r="3" fill={primary} stroke={stroke} strokeWidth="1.5" />
            <circle cx="24" cy="26" r="3" fill={primary} stroke={stroke} strokeWidth="1.5" />
            <circle cx="35" cy="21" r="2.2" fill="#FFFFFF" stroke={stroke} strokeWidth="1.2" />
            <circle cx="35.5" cy="21" r="1.1" fill="#0F172A" />
          </g>
        )}

        {type === 'b' && (
          <g>
            {/* Mago Estrella */}
            <path d="M20 48 L25 29 L39 29 L44 48 Z" fill={secondary} stroke={stroke} strokeWidth="2.2" />
            <polygon points="21,29 32,9 43,29" fill={primary} stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
            <ellipse cx="32" cy="29" rx="14" ry="3.5" fill={primary} stroke={stroke} strokeWidth="2" />
            <polygon points="32,14 34,19 39,19 35,22 36.5,27 32,24 27.5,27 29,22 25,19 30,19" fill={gold} stroke={stroke} strokeWidth="1.2" />
          </g>
        )}

        {type === 'q' && (
          <g>
            {/* Princesa del Reino */}
            <path d="M18 48 L24 29 L40 29 L46 48 Z" fill={isWhite ? '#F472B6' : '#A21CAF'} stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
            <circle cx="32" cy="23" r="8.5" fill={skin} stroke={stroke} strokeWidth="2" />
            <path d="M24 22 Q32 13 40 22" fill={gold} stroke={stroke} strokeWidth="1.8" />
            <path d="M25 15 L28 9 L32 13 L36 9 L39 15 Z" fill={gold} stroke={stroke} strokeWidth="1.8" strokeLinejoin="round" />
            <circle cx="32" cy="36" r="3" fill={isWhite ? '#38BDF8' : '#F43F5E'} stroke={stroke} strokeWidth="1.2" />
          </g>
        )}

        {type === 'k' && (
          <g>
            {/* Súper Héroe M */}
            <rect x="22" y="31" width="20" height="17" rx="4" fill={secondary} stroke={stroke} strokeWidth="2.2" />
            <circle cx="27" cy="38" r="2" fill={gold} />
            <circle cx="37" cy="38" r="2" fill={gold} />
            <circle cx="32" cy="24" r="9" fill={skin} stroke={stroke} strokeWidth="2" />
            {/* Iconic mustache */}
            <path d="M26 27 Q32 25 38 27 Q35 31 32 29 Q29 31 26 27 Z" fill="#1E1B18" />
            {/* Iconic Cap */}
            <path d="M21 20 C21 10 43 10 43 20 Z" fill={primary} stroke={stroke} strokeWidth="2" />
            <rect x="21" y="18" width="24" height="4" rx="2" fill={primary} stroke={stroke} strokeWidth="1.8" />
            <circle cx="32" cy="14.5" r="4" fill="#FFFFFF" stroke={stroke} strokeWidth="1.2" />
            <text x="32" y="16.5" textAnchor="middle" fontSize="6.5" fontWeight="900" fill={primary}>
              {isWhite ? 'M' : 'W'}
            </text>
          </g>
        )}
      </svg>
    );
  }

  if (pieceSet === 'cars') {
    const baseFill = isWhite ? '#F8FAFC' : '#1E293B';
    const stroke = isWhite ? '#1E293B' : '#090D16';
    const paint = isWhite
      ? type === 'r' ? '#D97706' : type === 'b' ? '#38BDF8' : type === 'q' ? '#FACC15' : '#EF4444'
      : type === 'r' ? '#78350F' : type === 'b' ? '#1D4ED8' : type === 'q' ? '#9333EA' : '#334155';
    const glass = '#E0F2FE';
    const tire = '#0F172A';

    return (
      <svg viewBox="0 0 64 64" className={`${className} drop-shadow-sm select-none`} aria-hidden="true">
        <ellipse cx="32" cy="56" rx="19" ry="4" fill={baseFill} stroke={stroke} strokeWidth="2" />
        {/* Tires */}
        <circle cx="20" cy="48" r="6.5" fill={tire} stroke={baseFill} strokeWidth="1.8" />
        <circle cx="44" cy="48" r="6.5" fill={tire} stroke={baseFill} strokeWidth="1.8" />
        <circle cx="20" cy="48" r="2.5" fill="#94A3B8" />
        <circle cx="44" cy="48" r="2.5" fill="#94A3B8" />

        {type === 'p' && (
          <g>
            {/* Mini Kart Pit */}
            <rect x="15" y="32" width="34" height="14" rx="5" fill={paint} stroke={stroke} strokeWidth="2.2" />
            <rect x="21" y="24" width="22" height="10" rx="3" fill={glass} stroke={stroke} strokeWidth="2" />
            <circle cx="28" cy="29" r="2" fill="#0F172A" />
            <circle cx="36" cy="29" r="2" fill="#0F172A" />
          </g>
        )}

        {type === 'r' && (
          <g>
            {/* Grúa Mate */}
            <rect x="14" y="30" width="22" height="16" rx="3" fill={paint} stroke={stroke} strokeWidth="2.2" />
            <rect x="17" y="21" width="16" height="10" rx="2" fill={glass} stroke={stroke} strokeWidth="2" />
            <circle cx="22" cy="26" r="1.8" fill="#0F172A" />
            <circle cx="28" cy="26" r="1.8" fill="#0F172A" />
            {/* Crane boom */}
            <path d="M36 40 L48 18 L52 21 L41 44 Z" fill="#94A3B8" stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
            <path d="M50 22 L50 29 Q50 32 47 32" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
          </g>
        )}

        {type === 'n' && (
          <g>
            {/* Camioneta Rally */}
            <rect x="14" y="27" width="36" height="16" rx="4" fill={paint} stroke={stroke} strokeWidth="2.2" />
            <path d="M20 27 L25 18 L41 18 L45 27 Z" fill={glass} stroke={stroke} strokeWidth="2" />
            <circle cx="28" cy="22.5" r="2" fill="#0F172A" />
            <circle cx="37" cy="22.5" r="2" fill="#0F172A" />
            <path d="M12 24 L18 24 L16 29 Z" fill="#FACC15" stroke={stroke} strokeWidth="1.5" />
          </g>
        )}

        {type === 'b' && (
          <g>
            {/* Coupé Clásico */}
            <path d="M12 44 C12 31 20 27 32 27 C44 27 52 31 52 44 Z" fill={paint} stroke={stroke} strokeWidth="2.2" />
            <path d="M21 29 L25 20 L39 20 L43 29 Z" fill={glass} stroke={stroke} strokeWidth="2" />
            <circle cx="28" cy="24.5" r="1.8" fill="#0F172A" />
            <circle cx="36" cy="24.5" r="1.8" fill="#0F172A" />
            <rect x="22" y="36" width="20" height="4" rx="2" fill={baseFill} />
          </g>
        )}

        {type === 'q' && (
          <g>
            {/* Súper GT Campeona */}
            <path d="M11 44 L17 31 L47 31 L53 44 Z" fill={paint} stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M22 31 L26 21 L38 21 L42 31 Z" fill={glass} stroke={stroke} strokeWidth="2" />
            <circle cx="28.5" cy="26" r="1.9" fill="#0F172A" />
            <circle cx="35.5" cy="26" r="1.9" fill="#0F172A" />
            {/* Aero Tiara Spoiler */}
            <path d="M24 18 L28 12 L32 16 L36 12 L40 18 Z" fill="#F59E0B" stroke={stroke} strokeWidth="1.6" strokeLinejoin="round" />
          </g>
        )}

        {type === 'k' && (
          <g>
            {/* Bólido #95 */}
            <path d="M10 44 C12 31 20 28 32 28 C44 28 52 31 54 44 Z" fill={paint} stroke={stroke} strokeWidth="2.2" />
            <path d="M21 29 L25 20 L39 20 L43 29 Z" fill={glass} stroke={stroke} strokeWidth="2" />
            <circle cx="28" cy="24.5" r="2" fill="#0F172A" />
            <circle cx="36" cy="24.5" r="2" fill="#0F172A" />
            {/* Lightning Bolt */}
            <polygon points="24,39 34,33 32,37 41,34 31,41 33,37" fill="#FACC15" stroke={stroke} strokeWidth="1" />
            {/* Trophy Crown */}
            <path d="M26 16 L28 10 L32 13 L36 10 L38 16 Z" fill="#FACC15" stroke={stroke} strokeWidth="1.6" />
          </g>
        )}
      </svg>
    );
  }

  if (pieceSet === 'monster') {
    const baseFill = isWhite ? '#F8FAFC' : '#1E293B';
    const stroke = isWhite ? '#1E293B' : '#090D16';
    const paint = isWhite
      ? { p: '#FB923C', r: '#22C55E', n: '#06B6D4', b: '#A855F7', q: '#EC4899', k: '#EF4444' }[type]
      : { p: '#9A3412', r: '#166534', n: '#155E75', b: '#581C87', q: '#9D174D', k: '#334155' }[type];
    const trim = isWhite ? '#F8FAFC' : '#475569';
    const flame = isWhite ? '#FACC15' : '#F97316';
    const glass = '#E0F2FE';
    const small = type === 'p';
    const tireR = small ? 8.5 : 10.5;
    const tireY = 56 - tireR;
    const tireX = small ? [20, 44] : [17, 47];
    const bodyY = small ? 31 : 27;

    return (
      <svg viewBox="0 0 64 64" className={`${className} drop-shadow-sm select-none`} aria-hidden="true">
        <ellipse cx="32" cy="58" rx="22" ry="4" fill={baseFill} stroke={stroke} strokeWidth="2" />
        <g transform={type === 'n' ? 'rotate(-9 32 44)' : undefined}>
          {/* Suspension springs */}
          {tireX.map((x) => (
            <path
              key={`s${x}`}
              d={`M${x} ${tireY} L${x < 32 ? x + 3 : x - 3} ${bodyY + 12}`}
              stroke="#94A3B8"
              strokeWidth="2.6"
              strokeDasharray="2 1.2"
            />
          ))}
          {/* Big chunky tires with tread */}
          {tireX.map((x) => (
            <g key={`t${x}`}>
              <circle cx={x} cy={tireY} r={tireR} fill="#111827" stroke={stroke} strokeWidth="1.6" />
              <circle cx={x} cy={tireY} r={tireR - 1.8} fill="none" stroke="#4B5563" strokeWidth="2.4" strokeDasharray="2.2 2" />
              <circle cx={x} cy={tireY} r={tireR * 0.38} fill={trim} stroke={stroke} strokeWidth="1.2" />
            </g>
          ))}
          {/* Raised body */}
          <rect x="9" y={bodyY} width="46" height="13" rx="4" fill={paint} stroke={stroke} strokeWidth="2.2" />
          {/* Cab with windshield eyes */}
          <path
            d={`M18 ${bodyY} L22 ${bodyY - 11} L42 ${bodyY - 11} L46 ${bodyY} Z`}
            fill={glass}
            stroke={stroke}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="28" cy={bodyY - 5} r="3" fill="#FFFFFF" stroke={stroke} strokeWidth="1" />
          <circle cx="36" cy={bodyY - 5} r="3" fill="#FFFFFF" stroke={stroke} strokeWidth="1" />
          <circle cx="28.6" cy={bodyY - 4.6} r="1.5" fill="#0F172A" />
          <circle cx="36.6" cy={bodyY - 4.6} r="1.5" fill="#0F172A" />
          {/* Big friendly grin grille */}
          <path d={`M24 ${bodyY + 5} Q32 ${bodyY + 11} 40 ${bodyY + 5}`} fill="#FFFFFF" stroke={stroke} strokeWidth="1.4" />
          {/* Headlights */}
          <circle cx="13" cy={bodyY + 5} r="2" fill="#FEF08A" stroke={stroke} strokeWidth="1" />
          <circle cx="51" cy={bodyY + 5} r="2" fill="#FEF08A" stroke={stroke} strokeWidth="1" />

          {type === 'p' && (
            <g>
              {/* Mini Monstruo: mud splashes */}
              <circle cx="11" cy="52" r="1.6" fill="#92400E" />
              <circle cx="54" cy="50" r="1.3" fill="#92400E" />
              <circle cx="31" cy={bodyY - 14} r="2.2" fill={flame} stroke={stroke} strokeWidth="1" />
            </g>
          )}

          {type === 'r' && (
            <g>
              {/* Muralla: battlement roll cage */}
              <path
                d={`M19 ${bodyY - 11} L19 ${bodyY - 18} L24 ${bodyY - 18} L24 ${bodyY - 15} L29.5 ${bodyY - 15} L29.5 ${bodyY - 18} L34.5 ${bodyY - 18} L34.5 ${bodyY - 15} L40 ${bodyY - 15} L40 ${bodyY - 18} L45 ${bodyY - 18} L45 ${bodyY - 11} Z`}
                fill={trim}
                stroke={stroke}
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
            </g>
          )}

          {type === 'n' && (
            <g>
              {/* Saltarín: speed lines and exhaust puffs */}
              <path d="M2 26 L8 26 M1 31 L7 31 M3 36 L8 36" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
              <circle cx="57" cy={bodyY - 2} r="2.4" fill="#CBD5E1" stroke={stroke} strokeWidth="1" />
              <circle cx="60" cy={bodyY - 6} r="1.6" fill="#CBD5E1" stroke={stroke} strokeWidth="1" />
              <path d={`M24 ${bodyY - 11} L32 ${bodyY - 19} L40 ${bodyY - 11}`} fill="none" stroke={flame} strokeWidth="2.6" strokeLinejoin="round" />
            </g>
          )}

          {type === 'b' && (
            <g>
              {/* Trepador diagonal: slanted flame stripe + antenna */}
              <path d={`M12 ${bodyY + 11} L22 ${bodyY + 2} L20 ${bodyY + 7} L28 ${bodyY + 3}`} fill="none" stroke={flame} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              <line x1="32" y1={bodyY - 11} x2="32" y2={bodyY - 20} stroke={stroke} strokeWidth="1.8" />
              <circle cx="32" cy={bodyY - 21} r="2.6" fill={flame} stroke={stroke} strokeWidth="1.2" />
            </g>
          )}

          {type === 'q' && (
            <g>
              {/* Reina Turbo: tiara spoiler with star */}
              <path
                d={`M22 ${bodyY - 11} L24 ${bodyY - 19} L28 ${bodyY - 14} L32 ${bodyY - 21} L36 ${bodyY - 14} L40 ${bodyY - 19} L42 ${bodyY - 11} Z`}
                fill={flame}
                stroke={stroke}
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <circle cx="32" cy={bodyY - 21} r="1.8" fill="#FFFFFF" stroke={stroke} strokeWidth="1" />
            </g>
          )}

          {type === 'k' && (
            <g>
              {/* Rey Rugido: crown with cross + side flames */}
              <path
                d={`M23 ${bodyY - 11} L23 ${bodyY - 18} L27.5 ${bodyY - 15} L32 ${bodyY - 19} L36.5 ${bodyY - 15} L41 ${bodyY - 18} L41 ${bodyY - 11} Z`}
                fill={flame}
                stroke={stroke}
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path d={`M32 ${bodyY - 19} L32 ${bodyY - 26} M28.5 ${bodyY - 23} L35.5 ${bodyY - 23}`} stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
              <path d={`M11 ${bodyY + 10} Q15 ${bodyY + 2} 19 ${bodyY + 8} Q21 ${bodyY + 3} 23 ${bodyY + 9}`} fill="none" stroke={flame} strokeWidth="2" strokeLinecap="round" />
              <path d={`M53 ${bodyY + 10} Q49 ${bodyY + 2} 45 ${bodyY + 8} Q43 ${bodyY + 3} 41 ${bodyY + 9}`} fill="none" stroke={flame} strokeWidth="2" strokeLinecap="round" />
            </g>
          )}
        </g>
      </svg>
    );
  }

  if (pieceSet === 'pawpatrol') {
    const baseFill = isWhite ? '#FFFDF7' : '#1E293B';
    const fur = isWhite ? '#FDE68A' : '#64748B';
    const coat = isWhite ? '#EF4444' : '#3B82F6';
    const stroke = isWhite ? '#1E293B' : '#0F172A';
    const gold = '#FACC15';

    return (
      <svg viewBox="0 0 64 64" className={`${className} drop-shadow-sm select-none`} aria-hidden="true">
        <ellipse cx="32" cy="56" rx="18" ry="4.5" fill={isWhite ? '#E2E8F0' : '#0F172A'} stroke={stroke} strokeWidth="2" />
        <path d="M17 53 L20 48 L44 48 L47 53 Z" fill={baseFill} stroke={stroke} strokeWidth="2" />

        {type === 'p' && (
          <g>
            {/* Cachorro Aprendiz */}
            <ellipse cx="20" cy="34" rx="4.5" ry="9" fill={coat} stroke={stroke} strokeWidth="2" />
            <ellipse cx="44" cy="34" rx="4.5" ry="9" fill={coat} stroke={stroke} strokeWidth="2" />
            <circle cx="32" cy="34" r="12" fill={fur} stroke={stroke} strokeWidth="2.2" />
            <circle cx="27.5" cy="32" r="2" fill={stroke} />
            <circle cx="36.5" cy="32" r="2" fill={stroke} />
            <ellipse cx="32" cy="36.5" rx="3" ry="2" fill={stroke} />
            {/* Paw collar badge */}
            <path d="M22 44 Q32 48 42 44" fill="none" stroke={coat} strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="32" cy="46" r="3" fill={gold} stroke={stroke} strokeWidth="1.4" />
          </g>
        )}

        {type === 'r' && (
          <g>
            {/* Torre de Control */}
            <path d="M24 48 L27 25 L37 25 L40 48 Z" fill={baseFill} stroke={stroke} strokeWidth="2.2" />
            <rect x="18" y="19" width="28" height="7" rx="3" fill={coat} stroke={stroke} strokeWidth="2.2" />
            <polygon points="21,19 32,9 43,19" fill={isWhite ? '#38BDF8' : '#1D4ED8'} stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
            <circle cx="32" cy="35" r="4" fill={gold} stroke={stroke} strokeWidth="1.5" />
          </g>
        )}

        {type === 'n' && (
          <g>
            {/* Cachorro Policía */}
            <polygon points="18,32 23,20 27,30" fill={fur} stroke={stroke} strokeWidth="2" />
            <polygon points="46,32 41,20 37,30" fill={fur} stroke={stroke} strokeWidth="2" />
            <circle cx="32" cy="35" r="11.5" fill={fur} stroke={stroke} strokeWidth="2.2" />
            <path d="M21 27 L43 27 L40 19 L24 19 Z" fill={isWhite ? '#2563EB' : '#1E3A8A'} stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
            <circle cx="32" cy="23" r="2.8" fill={gold} stroke={stroke} strokeWidth="1.2" />
            <circle cx="28" cy="34" r="1.9" fill={stroke} />
            <circle cx="36" cy="34" r="1.9" fill={stroke} />
            <ellipse cx="32" cy="38.5" rx="2.8" ry="2" fill={stroke} />
          </g>
        )}

        {type === 'b' && (
          <g>
            {/* Cachorra Aviadora */}
            <ellipse cx="19" cy="36" rx="5" ry="10" fill={fur} stroke={stroke} strokeWidth="2" />
            <ellipse cx="45" cy="36" rx="5" ry="10" fill={fur} stroke={stroke} strokeWidth="2" />
            <circle cx="32" cy="35" r="11.5" fill={fur} stroke={stroke} strokeWidth="2.2" />
            {/* Aviator goggles */}
            <rect x="21" y="21" width="9" height="6" rx="3" fill={isWhite ? '#F472B6' : '#A855F7'} stroke={stroke} strokeWidth="1.8" />
            <rect x="34" y="21" width="9" height="6" rx="3" fill={isWhite ? '#F472B6' : '#A855F7'} stroke={stroke} strokeWidth="1.8" />
            <circle cx="28" cy="34" r="1.9" fill={stroke} />
            <circle cx="36" cy="34" r="1.9" fill={stroke} />
            <ellipse cx="32" cy="38.5" rx="2.6" ry="1.8" fill={stroke} />
          </g>
        )}

        {type === 'q' && (
          <g>
            {/* Cachorra Bombera */}
            <path d="M20 48 L24 34 L40 34 L44 48 Z" fill={coat} stroke={stroke} strokeWidth="2.2" />
            <circle cx="32" cy="29" r="10.5" fill={baseFill} stroke={stroke} strokeWidth="2.2" />
            <circle cx="27" cy="27" r="2" fill={stroke} />
            <circle cx="37" cy="32" r="2" fill={stroke} />
            {/* Fire/Rescue Helmet */}
            <path d="M19 23 C19 11 45 11 45 23 Z" fill={coat} stroke={stroke} strokeWidth="2.2" />
            <circle cx="32" cy="17" r="3.2" fill={gold} stroke={stroke} strokeWidth="1.4" />
          </g>
        )}

        {type === 'k' && (
          <g>
            {/* Líder de Rescate */}
            <path d="M20 48 L24 31 L40 31 L44 48 Z" fill={coat} stroke={stroke} strokeWidth="2.2" />
            <polygon points="32,35 28,41 32,45 36,41" fill={gold} stroke={stroke} strokeWidth="1.4" />
            <circle cx="32" cy="23" r="9.5" fill={isWhite ? '#FDE68A' : '#CBD5E1'} stroke={stroke} strokeWidth="2.2" />
            <path d="M22 20 L26 11 L32 15 L38 11 L42 20 Z" fill="#1E293B" stroke={stroke} strokeWidth="1.8" strokeLinejoin="round" />
            <circle cx="28.5" cy="24" r="1.7" fill={stroke} />
            <circle cx="35.5" cy="24" r="1.7" fill={stroke} />
          </g>
        )}
      </svg>
    );
  }

  if (pieceSet === 'grinch') {
    const baseFill = isWhite ? '#F8FAFC' : '#1E293B';
    const furGreen = isWhite ? '#84CC16' : '#3F6212';
    const red = isWhite ? '#EF4444' : '#991B1B';
    const stroke = isWhite ? '#1E293B' : '#090D16';
    const gold = '#FACC15';

    return (
      <svg viewBox="0 0 64 64" className={`${className} drop-shadow-sm select-none`} aria-hidden="true">
        <ellipse cx="32" cy="56" rx="18" ry="4.5" fill={isWhite ? '#CBD5E1' : '#090D16'} stroke={stroke} strokeWidth="2" />
        <path d="M17 53 L20 48 L44 48 L47 53 Z" fill={baseFill} stroke={stroke} strokeWidth="2" />

        {type === 'p' && (
          <g>
            {/* Regalito Quién */}
            <rect x="20" y="28" width="24" height="20" rx="3" fill={red} stroke={stroke} strokeWidth="2.2" />
            <rect x="30" y="28" width="4" height="20" fill={gold} />
            <rect x="20" y="36" width="24" height="4" fill={gold} />
            <circle cx="27" cy="24" r="4" fill="none" stroke={gold} strokeWidth="2.5" />
            <circle cx="37" cy="24" r="4" fill="none" stroke={gold} strokeWidth="2.5" />
          </g>
        )}

        {type === 'r' && (
          <g>
            {/* Chimenea Nevada */}
            <rect x="20" y="22" width="24" height="26" rx="2" fill={red} stroke={stroke} strokeWidth="2.2" />
            <path d="M17 22 C17 15 47 15 47 22 Q41 26 36 22 Q32 27 28 22 Q23 26 17 22 Z" fill="#FFFFFF" stroke={stroke} strokeWidth="2" />
            <circle cx="32" cy="35" r="5" fill="#16A34A" stroke={stroke} strokeWidth="1.8" />
            <circle cx="32" cy="35" r="2" fill={gold} />
          </g>
        )}

        {type === 'n' && (
          <g>
            {/* Perrito Max */}
            <path d="M22 48 L25 32 L39 32 L42 48 Z" fill={isWhite ? '#D97706' : '#78350F'} stroke={stroke} strokeWidth="2.2" />
            <circle cx="32" cy="28" r="10" fill={isWhite ? '#F59E0B' : '#92400E'} stroke={stroke} strokeWidth="2.2" />
            <ellipse cx="21" cy="30" rx="3.5" ry="7" fill={isWhite ? '#B45309' : '#451A03'} stroke={stroke} strokeWidth="1.8" />
            <ellipse cx="43" cy="30" rx="3.5" ry="7" fill={isWhite ? '#B45309' : '#451A03'} stroke={stroke} strokeWidth="1.8" />
            {/* Tied Antler */}
            <path d="M32 18 L32 8 M32 13 L27 9 M32 12 L37 9" fill="none" stroke={gold} strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="28.5" cy="27" r="1.8" fill={stroke} />
            <circle cx="35.5" cy="27" r="1.8" fill={stroke} />
            <circle cx="32" cy="31" r="2.2" fill={red} />
          </g>
        )}

        {type === 'b' && (
          <g>
            {/* Sabio Sombrero */}
            <path d="M22 48 L26 30 L38 30 L42 48 Z" fill={isWhite ? '#38BDF8' : '#1E40AF'} stroke={stroke} strokeWidth="2.2" />
            <ellipse cx="32" cy="29" rx="14" ry="3.5" fill={red} stroke={stroke} strokeWidth="2" />
            <path d="M23 28 L27 11 L40 13 L38 28 Z" fill={red} stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
            <rect x="24" y="23" width="15" height="4" fill={gold} />
          </g>
        )}

        {type === 'q' && (
          <g>
            {/* Cindy Festiva */}
            <path d="M19 48 L24 30 L40 30 L45 48 Z" fill={red} stroke={stroke} strokeWidth="2.2" />
            <circle cx="32" cy="25" r="8.5" fill={isWhite ? '#FDE68A' : '#CBD5E1'} stroke={stroke} strokeWidth="2" />
            <path d="M28 17 L32 8 L36 17 Z" fill={gold} stroke={stroke} strokeWidth="1.8" />
            <circle cx="32" cy="9" r="3" fill={red} stroke={stroke} strokeWidth="1.5" />
            <circle cx="29" cy="25" r="1.6" fill={stroke} />
            <circle cx="35" cy="25" r="1.6" fill={stroke} />
          </g>
        )}

        {type === 'k' && (
          <g>
            {/* Gruñón Verde */}
            <path d="M20 48 L24 32 L40 32 L44 48 Z" fill={furGreen} stroke={stroke} strokeWidth="2.2" />
            {/* Big growing heart */}
            <path d="M32 43 L27 38 A3 3 0 0 1 32 36 A3 3 0 0 1 37 38 Z" fill={red} stroke={stroke} strokeWidth="1.2" />
            <circle cx="32" cy="25" r="10.5" fill={furGreen} stroke={stroke} strokeWidth="2.2" />
            {/* Mischievous eyebrows & smile */}
            <path d="M25 22 L30 24 M39 22 L34 24" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
            <circle cx="28" cy="25" r="1.8" fill="#FACC15" stroke={stroke} strokeWidth="1" />
            <circle cx="36" cy="25" r="1.8" fill="#FACC15" stroke={stroke} strokeWidth="1" />
            <path d="M27 30 Q32 33 37 30" fill="none" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
            {/* Santa Hat */}
            <path d="M22 18 L32 8 L42 18 Z" fill={red} stroke={stroke} strokeWidth="2" />
            <rect x="20" y="16" width="24" height="4.5" rx="2" fill="#FFFFFF" stroke={stroke} strokeWidth="1.6" />
          </g>
        )}
      </svg>
    );
  }

  if (pieceSet === 'navidad') {
    const baseFill = isWhite ? '#FFFDF8' : '#1E293B';
    const ginger = isWhite ? '#D97706' : '#78350F';
    const pine = isWhite ? '#16A34A' : '#14532D';
    const red = isWhite ? '#DC2626' : '#7F1D1D';
    const snow = isWhite ? '#F8FAFC' : '#CBD5E1';
    const stroke = isWhite ? '#1E293B' : '#090D16';
    const gold = '#FACC15';

    return (
      <svg viewBox="0 0 64 64" className={`${className} drop-shadow-sm select-none`} aria-hidden="true">
        <ellipse cx="32" cy="56" rx="18" ry="4.5" fill={isWhite ? '#E2E8F0' : '#090D16'} stroke={stroke} strokeWidth="2" />
        <path d="M17 53 L20 48 L44 48 L47 53 Z" fill={baseFill} stroke={stroke} strokeWidth="2" />

        {type === 'p' && (
          <g>
            {/* Galletita de Jengibre */}
            <path d="M23 48 L24 37 L18 33 L21 29 L26 32 L38 32 L43 29 L46 33 L40 37 L41 48 Z" fill={ginger} stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
            <circle cx="32" cy="24" r="9" fill={ginger} stroke={stroke} strokeWidth="2.2" />
            <circle cx="29" cy="23" r="1.6" fill="#FFFFFF" />
            <circle cx="35" cy="23" r="1.6" fill="#FFFFFF" />
            <path d="M28.5 27 Q32 30 35.5 27" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="32" cy="36" r="1.8" fill={red} />
            <circle cx="32" cy="42" r="1.8" fill={pine} />
          </g>
        )}

        {type === 'r' && (
          <g>
            {/* Árbol de Navidad */}
            <rect x="28" y="42" width="8" height="6" fill={ginger} stroke={stroke} strokeWidth="1.8" />
            <polygon points="15,43 32,26 49,43" fill={pine} stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
            <polygon points="18,33 32,18 46,33" fill={pine} stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
            <polygon points="22,23 32,10 42,23" fill={pine} stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
            <circle cx="32" cy="9" r="3" fill={gold} stroke={stroke} strokeWidth="1.4" />
            <circle cx="27" cy="37" r="2.2" fill={red} />
            <circle cx="37" cy="36" r="2.2" fill={gold} />
            <circle cx="32" cy="26" r="2.2" fill="#38BDF8" />
          </g>
        )}

        {type === 'n' && (
          <g>
            {/* Reno Rodolfo */}
            <path d="M22 48 L25 32 L39 32 L42 48 Z" fill={ginger} stroke={stroke} strokeWidth="2.2" />
            <path d="M22 33 Q32 37 42 33" fill="none" stroke={red} strokeWidth="3.5" strokeLinecap="round" />
            <path d="M25 20 L17 10 M21 15 L16 16 M39 20 L47 10 M43 15 L48 16" fill="none" stroke={gold} strokeWidth="2.6" strokeLinecap="round" />
            <circle cx="32" cy="26" r="9.5" fill={ginger} stroke={stroke} strokeWidth="2.2" />
            <circle cx="28.5" cy="24.5" r="1.7" fill={stroke} />
            <circle cx="35.5" cy="24.5" r="1.7" fill={stroke} />
            <circle cx="32" cy="28.5" r="3" fill="#EF4444" stroke={stroke} strokeWidth="1.3" />
          </g>
        )}

        {type === 'b' && (
          <g>
            {/* Muñeco de Nieve */}
            <circle cx="32" cy="39" r="10.5" fill={snow} stroke={stroke} strokeWidth="2.2" />
            <circle cx="32" cy="25" r="8" fill={snow} stroke={stroke} strokeWidth="2.2" />
            <path d="M24 31 Q32 34 40 31" fill="none" stroke={red} strokeWidth="3.5" strokeLinecap="round" />
            <rect x="23" y="16" width="18" height="3" rx="1" fill="#0F172A" />
            <rect x="26" y="9" width="12" height="8" rx="1.5" fill="#0F172A" />
            <circle cx="29" cy="24" r="1.5" fill={stroke} />
            <circle cx="35" cy="24" r="1.5" fill={stroke} />
            <polygon points="32,25.5 39,27 32,28.5" fill="#F97316" />
          </g>
        )}

        {type === 'q' && (
          <g>
            {/* Mamá Noel */}
            <path d="M18 48 L23 30 L41 30 L46 48 Z" fill={red} stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M24 31 Q32 36 40 31" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="32" cy="24" r="8.5" fill={isWhite ? '#FDE68A' : '#E2E8F0'} stroke={stroke} strokeWidth="2" />
            <circle cx="32" cy="13" r="4.5" fill="#FFFFFF" stroke={stroke} strokeWidth="1.8" />
            <path d="M23 22 Q32 14 41 22" fill="#FFFFFF" stroke={stroke} strokeWidth="1.8" />
            <circle cx="29" cy="24" r="1.5" fill={stroke} />
            <circle cx="35" cy="24" r="1.5" fill={stroke} />
          </g>
        )}

        {type === 'k' && (
          <g>
            {/* Papá Noel */}
            <path d="M19 48 L22 30 L42 30 L45 48 Z" fill={red} stroke={stroke} strokeWidth="2.2" />
            <rect x="21" y="38" width="22" height="4" fill="#0F172A" />
            <rect x="29.5" y="37.5" width="5" height="5" rx="1" fill={gold} />
            <circle cx="32" cy="24" r="9" fill={isWhite ? '#FDE68A' : '#E2E8F0'} stroke={stroke} strokeWidth="2" />
            <path d="M23 25 C23 35 41 35 41 25 Z" fill="#FFFFFF" stroke={stroke} strokeWidth="1.8" />
            <circle cx="28.5" cy="22" r="1.6" fill={stroke} />
            <circle cx="35.5" cy="22" r="1.6" fill={stroke} />
            <path d="M22 18 L32 8 L42 18 Z" fill={red} stroke={stroke} strokeWidth="2" />
            <rect x="20" y="16" width="24" height="4" rx="2" fill="#FFFFFF" stroke={stroke} strokeWidth="1.6" />
            <circle cx="32" cy="8" r="2.8" fill="#FFFFFF" stroke={stroke} strokeWidth="1.4" />
          </g>
        )}
      </svg>
    );
  }

  if (pieceSet === 'modern') {
    const fill = isWhite ? '#FFFFFF' : '#1E293B';
    const accent = isWhite ? '#3B82F6' : '#F59E0B';
    const stroke = isWhite ? '#1E293B' : '#0F172A';
    const inner = isWhite ? '#1E293B' : '#F8FAFC';

    return (
      <svg viewBox="0 0 64 64" className={`${className} drop-shadow-sm select-none`} aria-hidden="true">
        <rect x="15" y="50" width="34" height="6" rx="3" fill={fill} stroke={stroke} strokeWidth="2.2" />
        {type === 'p' && (
          <g>
            <path d="M23 50 L28 30 L36 30 L41 50 Z" fill={fill} stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
            <circle cx="32" cy="22" r="8" fill={fill} stroke={stroke} strokeWidth="2.2" />
            <circle cx="32" cy="22" r="3" fill={accent} />
          </g>
        )}
        {type === 'r' && (
          <g>
            <rect x="21" y="23" width="22" height="27" rx="2" fill={fill} stroke={stroke} strokeWidth="2.2" />
            <path d="M18 23 L18 13 L24 13 L24 18 L29 18 L29 13 L35 13 L35 18 L40 18 L40 13 L46 13 L46 23 Z" fill={fill} stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
            <rect x="27" y="32" width="10" height="4" rx="1" fill={accent} />
          </g>
        )}
        {type === 'n' && (
          <g>
            <path d="M20 50 L23 27 L31 15 L44 21 L41 29 L33 28 L39 50 Z" fill={fill} stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
            <circle cx="33" cy="21" r="2.2" fill={accent} />
          </g>
        )}
        {type === 'b' && (
          <g>
            <path d="M21 50 L27 25 L32 14 L37 25 L43 50 Z" fill={fill} stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
            <circle cx="32" cy="11" r="3" fill={accent} stroke={stroke} strokeWidth="1.8" />
            <line x1="28" y1="24" x2="36" y2="31" stroke={inner} strokeWidth="2.4" strokeLinecap="round" />
          </g>
        )}
        {type === 'q' && (
          <g>
            <path d="M18 50 L22 25 L32 32 L42 25 L46 50 Z" fill={fill} stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M19 23 L24 13 L32 20 L40 13 L45 23 Z" fill={fill} stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
            <circle cx="32" cy="11" r="2.8" fill={accent} stroke={stroke} strokeWidth="1.6" />
          </g>
        )}
        {type === 'k' && (
          <g>
            <path d="M19 50 L22 26 L42 26 L45 50 Z" fill={fill} stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
            <rect x="25" y="18" width="14" height="8" rx="2" fill={accent} stroke={stroke} strokeWidth="2" />
            <line x1="32" y1="7" x2="32" y2="18" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" />
            <line x1="27" y1="12" x2="37" y2="12" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" />
          </g>
        )}
      </svg>
    );
  }

  // Default: Staunton Classic (Standard Club Tournament Style)
  const fill = isWhite ? '#FDF8EE' : '#2C221E';
  const stroke = isWhite ? '#291D14' : '#0F0A08';
  const detail = isWhite ? '#291D14' : '#F3DEC0';

  return (
    <svg viewBox="0 0 45 45" className={`${className} drop-shadow-sm select-none`} aria-hidden="true">
      {type === 'p' && (
        <path
          d="M 22.5,9 C 19.5,9 17.5,11.5 17.5,14.5 C 17.5,16.8 18.8,18.7 20.5,19.7 C 17.5,21.4 15.5,24.7 15.5,28.5 C 15.5,31.2 16.5,33.5 18,35 L 12.5,39.5 L 32.5,39.5 L 27,35 C 28.5,33.5 29.5,31.2 29.5,28.5 C 29.5,24.7 27.5,21.4 24.5,19.7 C 26.2,18.7 27.5,16.8 27.5,14.5 C 27.5,11.5 25.5,9 22.5,9 z"
          fill={fill}
          stroke={stroke}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      )}
      {type === 'r' && (
        <g fill={fill} stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 9,39 L 36,39 L 36,36 L 9,36 L 9,39 z" />
          <path d="M 12,36 L 12,32 L 33,32 L 33,36 L 12,36 z" />
          <path d="M 11,14 L 11,9 L 15,9 L 15,11 L 20,11 L 20,9 L 25,9 L 25,11 L 30,11 L 30,9 L 34,9 L 34,14" />
          <path d="M 34,14 L 31,17 L 14,17 L 11,14" />
          <path d="M 31,17 L 31,29.5 L 14,29.5 L 14,17" />
          <path d="M 31,29.5 L 32.5,32 L 12.5,32 L 14,29.5" />
          <path d="M 11,14 L 34,14" fill="none" stroke={detail} strokeWidth="1" />
        </g>
      )}
      {type === 'n' && (
        <g fill={fill} stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 22,10 C 32.5,11 38.5,18 38,39 L 15,39 C 15,30 25,32.5 23,18" />
          <path d="M 24,18 C 24.38,20.91 18.45,25.37 16,27 C 13,29 13.18,31.34 11,31 C 9.958,30.06 12.41,27.96 11,28 C 10,28 11.19,29.23 10,30 C 9,30 5.997,31 6,26 C 6,24 12,14 12,14 C 12,14 13.89,12.1 14,10.5 C 13.27,9.506 13.5,8.5 13.5,7.5 C 14.5,6.5 16.5,10 16.5,10 L 18.5,10 C 18.5,10 19.28,8.008 21,7 C 22,7 22,10 22,10" />
          <circle cx="15" cy="15.5" r="1.1" fill={detail} stroke="none" />
          <path d="M 32,16.5 C 34,21 35,28 34.5,36" fill="none" stroke={detail} strokeWidth="1.1" />
        </g>
      )}
      {type === 'b' && (
        <g fill={fill} stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 9,36 C 12.39,35.03 19.11,36.43 22.5,34 C 25.89,36.43 32.61,35.03 36,36 C 36,36 37.65,36.54 39,38 C 38.32,38.97 37.35,38.99 36,38.5 C 32.61,37.53 25.89,38.96 22.5,37.5 C 19.11,38.96 12.39,37.53 9,38.5 C 7.646,38.99 6.677,38.97 6,38 C 7.354,36.06 9,36 9,36 z" />
          <path d="M 15,32 C 17.5,34.5 27.5,34.5 30,32 C 30.5,30.5 30,30 30,30 C 30,27.5 27.5,26 27.5,26 C 33,24.5 33.5,14.5 22.5,10.5 C 11.5,14.5 12,24.5 17.5,26 C 17.5,26 15,27.5 15,30 C 15,30 14.5,30.5 15,32 z" />
          <circle cx="22.5" cy="8" r="2.5" />
          <path d="M 17.5,26 L 27.5,26 M 15,30 L 30,30 M 22.5,15.5 L 22.5,20.5 M 20,18 L 25,18" fill="none" stroke={detail} strokeWidth="1.3" />
        </g>
      )}
      {type === 'q' && (
        <g fill={fill} stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="6" cy="12" r="2.2" />
          <circle cx="14" cy="9" r="2.2" />
          <circle cx="22.5" cy="8" r="2.2" />
          <circle cx="31" cy="9" r="2.2" />
          <circle cx="39" cy="12" r="2.2" />
          <path d="M 9,26 C 17.5,24.5 30,24.5 36,26 L 38.5,13.5 L 31,25 L 30.7,10.9 L 25.5,24.5 L 22.5,10 L 19.5,24.5 L 14.3,10.9 L 14,25 L 6.5,13.5 L 9,26 z" />
          <path d="M 9,26 C 9,28 10.5,28 11.5,30 C 12.5,31.5 12.5,31 12,33.5 C 10.5,34.5 10.5,36 10.5,36 C 9,37.5 11,38.5 11,38.5 C 17.5,39.5 27.5,39.5 34,38.5 C 34,38.5 35.5,37.5 34,36 C 34,36 34.5,34.5 33,33.5 C 32.5,31 32.5,31.5 33.5,30 C 34.5,28 36,28 36,26 C 27.5,24.5 17.5,24.5 9,26 z" />
          <path d="M 11.5,30 C 15,29 30,29 33.5,30 M 12,33.5 C 18,32.5 27,32.5 33,33.5" fill="none" stroke={detail} strokeWidth="1.1" />
        </g>
      )}
      {type === 'k' && (
        <g fill={fill} stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 22.5,11.63 L 22.5,6" fill="none" strokeWidth="2" />
          <path d="M 20,8 L 25,8" fill="none" strokeWidth="2" />
          <path d="M 22.5,25 C 22.5,25 27,17.5 25.5,14.5 C 25.5,14.5 24.5,12 22.5,12 C 20.5,12 19.5,14.5 19.5,14.5 C 18,17.5 22.5,25 22.5,25" />
          <path d="M 11.5,37 C 17,40.5 27,40.5 32.5,37 L 32.5,30 C 32.5,30 41.5,25.5 38.5,19.5 C 34.5,13 25,16 22.5,23.5 L 22.5,27 L 22.5,23.5 C 19,16 9.5,13 6.5,19.5 C 3.5,25.5 11.5,29.5 11.5,29.5 L 11.5,37 z" />
          <path d="M 11.5,30 C 17,27 27,27 32.5,30 M 11.5,33.5 C 17,30.5 27,30.5 32.5,33.5 M 11.5,37 C 17,34 27,34 32.5,37" fill="none" stroke={detail} strokeWidth="1.1" />
        </g>
      )}
    </svg>
  );
};
