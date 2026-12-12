import React, { useId } from 'react';
import { PieceColor, PieceSetId, PieceType } from '../types/chess';

interface RealisticSVGProps {
  type: PieceType;
  color: PieceColor;
  pieceSet: PieceSetId;
  className?: string;
}

/**
 * Versión Realista en 2D (80x80):
 * Miniaturas coleccionables con iluminación volumétrica de estudio, brillos
 * especulares, ojos con iris y reflejo, y disfraces detallados de cada ficha
 * de ajedrez sin ocultar los rasgos icónicos de cada personaje.
 */
export const RealisticChessPieceSVG: React.FC<RealisticSVGProps> = ({
  type,
  color,
  pieceSet,
  className = 'w-full h-full',
}) => {
  const rawId = useId();
  const uid = `real-${pieceSet}-${type}-${color}-${rawId.replace(/[^a-zA-Z0-9]/g, '')}`;
  const isW = color === 'w';

  // Studio palette tuned for dramatic volumetric shading & crisp white/black team clarity
  const pedLight = isW ? '#FFFDF9' : '#475569';
  const pedMid = isW ? '#E6D9C2' : '#1E293B';
  const pedDark = isW ? '#9E8C72' : '#090D16';
  const outline = isW ? 'rgba(42,30,20,0.65)' : 'rgba(5,7,11,0.85)';
  const capeMain = isW ? '#DC2626' : '#7C3AED';
  const capeShade = isW ? '#7F1D1D' : '#3B0764';
  const stoneLight = isW ? '#F1F5F9' : '#94A3B8';
  const stoneDark = isW ? '#94A3B8' : '#334155';

  const renderEye = (cx: number, cy: number, r = 2.6, iris = '#1D4ED8') => (
    <g>
      <ellipse cx={cx} cy={cy} rx={r} ry={r * 1.18} fill="#FFFFFF" stroke={outline} strokeWidth="0.7" />
      <circle cx={cx + 0.2} cy={cy + 0.2} r={r * 0.62} fill={iris} />
      <circle cx={cx + 0.2} cy={cy + 0.2} r={r * 0.34} fill="#0F172A" />
      <circle cx={cx - r * 0.25} cy={cy - r * 0.32} r={r * 0.24} fill="#FFFFFF" />
    </g>
  );

  const renderPedestal = () => (
    <g>
      {/* Ambient contact shadow */}
      <ellipse cx="40" cy="73.5" rx="25" ry="4.5" fill="rgba(15,23,42,0.34)" />
      {/* Sculpted plinth lower disc */}
      <ellipse cx="40" cy="71" rx="23.5" ry="4.6" fill={`url(#${uid}-ped)`} stroke={outline} strokeWidth="1" />
      {/* Beveled waist */}
      <path
        d="M19 69.5 Q40 74.5 61 69.5 L57.5 63 Q40 66.5 22.5 63 Z"
        fill={`url(#${uid}-ped)`}
        stroke={outline}
        strokeWidth="1"
        strokeLinejoin="round"
      />
      {/* Specular gleam on plinth */}
      <path d="M24 67 Q33 69.2 42 68.8" fill="none" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="1.2" strokeLinecap="round" />
      {/* Hammered brass/gold collector collar */}
      <ellipse cx="40" cy="63" rx="18" ry="3.2" fill={`url(#${uid}-gold)`} stroke={outline} strokeWidth="0.9" />
    </g>
  );

  const renderSquireAccessories = () => (
    <g>
      {/* Round strapped shield on left */}
      <g>
        <circle cx="15" cy="50" r="8.8" fill={`url(#${uid}-wood)`} stroke={`url(#${uid}-steel)`} strokeWidth="2.5" />
        <circle cx="15" cy="50" r="6" fill="none" stroke={`url(#${uid}-gold)`} strokeWidth="0.9" opacity="0.8" />
        <circle cx="15" cy="50" r="2.6" fill={`url(#${uid}-gold)`} stroke={outline} strokeWidth="0.7" />
      </g>
      {/* Upright steel spear with pennant on right */}
      <g>
        <line x1="65" y1="16" x2="65" y2="63" stroke={`url(#${uid}-wood)`} strokeWidth="2.5" strokeLinecap="round" />
        <polygon points="65,8 61.5,17 68.5,17" fill={`url(#${uid}-steel)`} stroke={outline} strokeWidth="0.8" />
        <polygon points="65,17 57,21 65,25.5" fill={`url(#${uid}-cape)`} stroke={outline} strokeWidth="0.7" />
      </g>
    </g>
  );

  const renderSquireCrest = (y = 14) => (
    <g>
      <path d={`M31 ${y + 6} C32 ${y - 2} 48 ${y - 2} 49 ${y + 6} Z`} fill={`url(#${uid}-steel)`} stroke={outline} strokeWidth="0.9" />
      <path d={`M40 ${y} Q47 ${y - 7} 54 ${y - 2}`} fill="none" stroke={capeMain} strokeWidth="3.2" strokeLinecap="round" />
      <path d={`M40 ${y} Q46 ${y - 5} 52 ${y - 2}`} fill="none" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1" strokeLinecap="round" />
    </g>
  );

  const renderCastleFlanks = (crownY = 12) => (
    <g>
      {/* Flanking castle battlements behind/beside character without covering face */}
      <path
        d="M15 63 L15 35 L18 35 L18 38 L22 38 L22 35 L25 35 L25 63 Z"
        fill={`url(#${uid}-stone)`}
        stroke={outline}
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
      <path
        d="M55 63 L55 35 L58 35 L58 38 L62 38 L62 35 L65 35 L65 63 Z"
        fill={`url(#${uid}-stone)`}
        stroke={outline}
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
      {/* Top stone crenellations crown */}
      <path
        d={`M23 ${crownY + 7} L23 ${crownY} L29 ${crownY} L29 ${crownY + 4} L37 ${crownY + 4} L37 ${crownY} L43 ${crownY} L43 ${crownY + 4} L51 ${crownY + 4} L51 ${crownY} L57 ${crownY} L57 ${crownY + 7} Z`}
        fill={`url(#${uid}-stone)`}
        stroke={outline}
        strokeWidth="1"
        strokeLinejoin="round"
      />
      {/* Small arched fortress gate neatly anchored on pedestal front */}
      <path
        d="M34.5 64 L34.5 55.5 A5.5 5.5 0 0 1 45.5 55.5 L45.5 64 Z"
        fill={`url(#${uid}-wood)`}
        stroke={`url(#${uid}-stone)`}
        strokeWidth="1.5"
      />
      <line x1="40" y1="50.5" x2="40" y2="64" stroke={outline} strokeWidth="0.8" />
    </g>
  );

  const renderKnightBarding = () => (
    <g>
      {/* Draped tournament caparison */}
      <path
        d="M19 46 Q40 53 61 46 L58.5 62.5 Q40 65 21.5 62.5 Z"
        fill={`url(#${uid}-cape)`}
        stroke={`url(#${uid}-gold)`}
        strokeWidth="1.6"
      />
      {/* Heraldic kite shield on left flank */}
      <path
        d="M12 41 L25 41 L25 53 Q18.5 60 12 53 Z"
        fill={`url(#${uid}-steel)`}
        stroke={outline}
        strokeWidth="1"
      />
      <path d="M18.5 43.5 V54 M14.5 47.5 H22.5" stroke={capeMain} strokeWidth="2" strokeLinecap="round" />
      {/* Tilted jousting lance */}
      <line x1="68" y1="12" x2="61" y2="62" stroke={`url(#${uid}-gold)`} strokeWidth="2.6" strokeLinecap="round" />
      <polygon points="68,12 63.5,19 70.5,20" fill={`url(#${uid}-steel)`} stroke={outline} strokeWidth="0.8" />
    </g>
  );

  const renderBishopCapeAndCrozier = () => (
    <g>
      <path
        d="M21 40 C15 47 15 60 19 63 L61 63 C65 60 65 47 59 40 Z"
        fill={`url(#${uid}-cape)`}
        stroke={outline}
        strokeWidth="1"
      />
      <path d="M32 42 L29 62 M48 42 L51 62" stroke={`url(#${uid}-gold)`} strokeWidth="3" strokeLinecap="round" />
      {/* Curved golden bishop crozier */}
      <path
        d="M66 63 L66 20 C66 13.5 58 13.5 58 19.5 C58 23 61.5 23.5 62.5 21.5"
        fill="none"
        stroke={`url(#${uid}-gold)`}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </g>
  );

  const renderBishopMiter = (yTop = 4) => (
    <g>
      <path
        d={`M28 ${yTop + 21} C27 ${yTop + 10} 34 ${yTop + 3} 40 ${yTop} C46 ${yTop + 3} 53 ${yTop + 10} 52 ${yTop + 21} Z`}
        fill={`url(#${uid}-cape)`}
        stroke={outline}
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <rect x="27" y={yTop + 19} width="26" height="4" rx="1.8" fill={`url(#${uid}-gold)`} stroke={outline} strokeWidth="0.9" />
      {/* Iconic chess bishop diagonal notch */}
      <line x1="36" y1={yTop + 7} x2="45" y2={yTop + 15} stroke="#FEF08A" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="40" cy={yTop} r="2.6" fill={`url(#${uid}-gold)`} stroke={outline} strokeWidth="0.8" />
    </g>
  );

  const renderQueenCapeAndScepter = () => (
    <g>
      <path
        d="M20 39 C12 46 11 59 16 63 L64 63 C69 59 68 46 60 39 Z"
        fill={`url(#${uid}-cape)`}
        stroke={`url(#${uid}-gold)`}
        strokeWidth="1.2"
      />
      {/* Jeweled Queen Scepter */}
      <line x1="67" y1="25" x2="67" y2="63" stroke={`url(#${uid}-gold)`} strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="67" cy="22" r="4" fill={`url(#${uid}-gold)`} stroke={outline} strokeWidth="0.9" />
      <circle cx="67" cy="22" r="1.8" fill="#38BDF8" />
    </g>
  );

  const renderQueenCrown = (yBase = 20) => (
    <g>
      <path
        d={`M27 ${yBase} L24 ${yBase - 10} L32 ${yBase - 4} L36 ${yBase - 13} L40 ${yBase - 4} L44 ${yBase - 13} L48 ${yBase - 4} L56 ${yBase - 10} L53 ${yBase} Z`}
        fill={`url(#${uid}-gold)`}
        stroke={outline}
        strokeWidth="1"
        strokeLinejoin="round"
      />
      {[
        [24, yBase - 10.5],
        [36, yBase - 13.5],
        [44, yBase - 13.5],
        [56, yBase - 10.5],
      ].map(([cx, cy], idx) => (
        <circle key={idx} cx={cx} cy={cy} r="2" fill="#FFFDF9" stroke={outline} strokeWidth="0.7" />
      ))}
      <circle cx="40" cy={yBase - 2} r="2" fill="#EC4899" stroke={outline} strokeWidth="0.6" />
    </g>
  );

  const renderKingMantleAndScepter = () => (
    <g>
      {/* Royal velvet mantle + spotted white ermine fur collar */}
      <path
        d="M19 37 C11 45 10 59 15 63 L65 63 C70 59 69 45 61 37 Z"
        fill={`url(#${uid}-cape)`}
        stroke={outline}
        strokeWidth="1"
      />
      <path d="M18 39 Q40 46 62 39 L60 45 Q40 51 20 45 Z" fill="#FFFDF9" stroke={outline} strokeWidth="0.9" />
      {[24, 32, 40, 48, 56].map((x, idx) => (
        <circle key={idx} cx={x} cy={idx % 2 === 0 ? 43 : 45.2} r="1.1" fill="#0F172A" />
      ))}
      {/* King Orb Scepter */}
      <line x1="67" y1="24" x2="67" y2="63" stroke={`url(#${uid}-gold)`} strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="67" cy="21" r="4.2" fill={`url(#${uid}-gold)`} stroke={outline} strokeWidth="0.9" />
      <line x1="67" y1="12" x2="67" y2="18.5" stroke={outline} strokeWidth="2.2" strokeLinecap="round" />
      <line x1="63.8" y1="15" x2="70.2" y2="15" stroke={outline} strokeWidth="2.2" strokeLinecap="round" />
      <line x1="67" y1="12" x2="67" y2="18.5" stroke="#FACC15" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="63.8" y1="15" x2="70.2" y2="15" stroke="#FACC15" strokeWidth="1.2" strokeLinecap="round" />
    </g>
  );

  const renderKingCrown = (yTop = 7) => (
    <g>
      <path
        d={`M29 ${yTop + 10} L30 ${yTop + 3} L36 ${yTop + 6} L40 ${yTop + 2} L44 ${yTop + 6} L50 ${yTop + 3} L51 ${yTop + 10} Z`}
        fill={`url(#${uid}-gold)`}
        stroke={outline}
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <rect x="29" y={yTop + 9} width="22" height="3.2" rx="1.2" fill={`url(#${uid}-gold)`} stroke={outline} strokeWidth="0.9" />
      {/* 3D Cross atop Crown */}
      <line x1="40" y1={yTop - 5.5} x2="40" y2={yTop + 2.5} stroke={outline} strokeWidth="3.6" strokeLinecap="round" />
      <line x1="35.5" y1={yTop - 2} x2="44.5" y2={yTop - 2} stroke={outline} strokeWidth="3.6" strokeLinecap="round" />
      <line x1="40" y1={yTop - 5.5} x2="40" y2={yTop + 2.5} stroke="#FACC15" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="35.5" y1={yTop - 2} x2="44.5" y2={yTop - 2} stroke="#FACC15" strokeWidth="1.8" strokeLinecap="round" />
    </g>
  );

  const sharedDefs = (
    <defs>
      <filter id={`${uid}-shadow`} x="-15%" y="-15%" width="130%" height="135%">
        <feDropShadow dx="0" dy="2.5" stdDeviation="1.8" floodColor="#0F172A" floodOpacity="0.32" />
      </filter>
      <linearGradient id={`${uid}-ped`} x1="0" y1="0" x2="1" y2="0.4">
        <stop offset="0%" stopColor={pedDark} />
        <stop offset="32%" stopColor={pedLight} />
        <stop offset="65%" stopColor={pedMid} />
        <stop offset="100%" stopColor={pedDark} />
      </linearGradient>
      <radialGradient id={`${uid}-gold`} cx="32%" cy="25%" r="75%">
        <stop offset="0%" stopColor="#FEF9C3" />
        <stop offset="38%" stopColor="#F59E0B" />
        <stop offset="100%" stopColor="#78350F" />
      </radialGradient>
      <linearGradient id={`${uid}-steel`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="40%" stopColor="#CBD5E1" />
        <stop offset="100%" stopColor="#334155" />
      </linearGradient>
      <linearGradient id={`${uid}-cape`} x1="0" y1="0" x2="0.8" y2="1">
        <stop offset="0%" stopColor={capeMain} />
        <stop offset="100%" stopColor={capeShade} />
      </linearGradient>
      <linearGradient id={`${uid}-stone`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor={stoneDark} />
        <stop offset="38%" stopColor={stoneLight} />
        <stop offset="100%" stopColor={stoneDark} />
      </linearGradient>
      <linearGradient id={`${uid}-wood`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#451A03" />
        <stop offset="45%" stopColor="#B45309" />
        <stop offset="100%" stopColor="#451A03" />
      </linearGradient>
    </defs>
  );

  // ================= 1. MARIO BROS (Reino Champiñón) =================
  if (pieceSet === 'mario') {
    const capLight = isW ? '#F87171' : '#A78BFA';
    const capMain = isW ? '#DC2626' : '#6D28D9';
    const capDark = isW ? '#7F1D1D' : '#3B0764';
    const skinHi = isW ? '#FEF3C7' : '#E2E8F0';
    const skinMid = isW ? '#FCD34D' : '#CBD5E1';
    const skinDark = isW ? '#D97706' : '#64748B';
    const denim = isW ? '#1D4ED8' : '#312E81';
    const pipeHi = isW ? '#86EFAC' : '#6EE7B7';
    const pipeMain = isW ? '#16A34A' : '#059669';
    const pipeDark = isW ? '#14532D' : '#064E3B';

    return (
      <svg viewBox="0 0 80 80" className={`${className} select-none`} aria-hidden="true">
        {sharedDefs}
        <defs>
          <radialGradient id={`${uid}-cap`} cx="32%" cy="28%" r="72%">
            <stop offset="0%" stopColor={capLight} />
            <stop offset="45%" stopColor={capMain} />
            <stop offset="100%" stopColor={capDark} />
          </radialGradient>
          <radialGradient id={`${uid}-skin`} cx="35%" cy="28%" r="72%">
            <stop offset="0%" stopColor={skinHi} />
            <stop offset="55%" stopColor={skinMid} />
            <stop offset="100%" stopColor={skinDark} />
          </radialGradient>
          <linearGradient id={`${uid}-pipe`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={pipeDark} />
            <stop offset="30%" stopColor={pipeHi} />
            <stop offset="55%" stopColor={pipeMain} />
            <stop offset="100%" stopColor={pipeDark} />
          </linearGradient>
        </defs>

        <g filter={`url(#${uid}-shadow)`}>
          {renderPedestal()}

          {type === 'p' && (
            <g>
              {/* TOAD ESCUDERO: gorro de hongo icónico + chaleco azul + escudo y lanza */}
              <path d="M27 63 L29 45 L51 45 L53 63 Z" fill={denim} stroke={outline} strokeWidth="1" />
              <path d="M35 46 L40 62 L45 46" fill="#FFFDF9" opacity="0.85" />
              {/* Toad face */}
              <rect x="30" y="34" width="20" height="14" rx="6" fill={`url(#${uid}-skin)`} stroke={outline} strokeWidth="0.9" />
              {renderEye(35.5, 40.5, 2.2, '#0F172A')}
              {renderEye(44.5, 40.5, 2.2, '#0F172A')}
              <path d="M37 44.5 Q40 46.8 43 44.5" fill="none" stroke="#9A3412" strokeWidth="1.2" strokeLinecap="round" />
              {/* Iconic 3D Mushroom Cap */}
              <path d="M20 35 C20 15 60 15 60 35 C52 39 28 39 20 35 Z" fill="#FFFDF9" stroke={outline} strokeWidth="1" />
              <ellipse cx="40" cy="24" rx="7" ry="6" fill={`url(#${uid}-cap)`} />
              <ellipse cx="26.5" cy="30" rx="4.2" ry="5" fill={`url(#${uid}-cap)`} />
              <ellipse cx="53.5" cy="30" rx="4.2" ry="5" fill={`url(#${uid}-cap)`} />
              <ellipse cx="32" cy="20" rx="3" ry="1.5" fill="#FFFFFF" opacity="0.55" />
              {/* Mini silver squire helmet plume on top */}
              {renderSquireCrest(13)}
              {renderSquireAccessories()}
            </g>
          )}

          {type === 'r' && (
            <g>
              {/* TUBERÍA VERDE + BLOQUE ? convertido en Fortaleza con torres laterales */}
              {renderCastleFlanks(9)}
              <rect x="27" y="34" width="26" height="29" fill={`url(#${uid}-pipe)`} stroke={outline} strokeWidth="1" />
              <rect x="24" y="29" width="32" height="7" rx="2" fill={`url(#${uid}-pipe)`} stroke={outline} strokeWidth="1" />
              {/* Glowing ? Block */}
              <rect x="29" y="13" width="22" height="15" rx="2.5" fill={`url(#${uid}-gold)`} stroke={outline} strokeWidth="1" />
              <circle cx="31.5" cy="15.5" r="0.9" fill="#78350F" />
              <circle cx="48.5" cy="15.5" r="0.9" fill="#78350F" />
              <text x="40" y="24.5" textAnchor="middle" fontSize="12" fontWeight="900" fill="#78350F">?</text>
            </g>
          )}

          {type === 'n' && (
            <g>
              {/* YOSHI CABALLERO: hocico redondo verde, crestas dorsales, silla y armadura de torneo */}
              <path d="M26 62 C26 45 30 37 42 37 C49 37 52 46 52 62 Z" fill={`url(#${uid}-pipe)`} stroke={outline} strokeWidth="1" />
              <ellipse cx="42" cy="50" rx="7" ry="10" fill="#FFFDF9" opacity="0.85" />
              {/* Dorsal red spikes */}
              <polygon points="24,25 18,22 22,29" fill={capMain} stroke={outline} strokeWidth="0.7" />
              <polygon points="22,32 16,30 21,36" fill={capMain} stroke={outline} strokeWidth="0.7" />
              {renderKnightBarding()}
              {/* Head + huge Yoshi snout */}
              <circle cx="38" cy="27" r="10.5" fill={`url(#${uid}-pipe)`} stroke={outline} strokeWidth="1" />
              <ellipse cx="49" cy="30.5" rx="9" ry="7.2" fill={`url(#${uid}-pipe)`} stroke={outline} strokeWidth="1" />
              <circle cx="51" cy="28" r="1" fill={pipeDark} />
              <circle cx="54" cy="28" r="1" fill={pipeDark} />
              <ellipse cx="47" cy="27" rx="3" ry="1.4" fill="#FFFFFF" opacity="0.4" />
              {/* Steel horse chamfron & plume */}
              <path d="M31 19 L42 15 L48 23 L38 24 Z" fill={`url(#${uid}-steel)`} stroke={outline} strokeWidth="0.9" />
              <path d="M36 16 Q28 7 20 14" fill="none" stroke={capeMain} strokeWidth="4" strokeLinecap="round" />
              {renderEye(40, 23.5, 3.2, '#0284C7')}
            </g>
          )}

          {type === 'b' && (
            <g>
              {/* MAGO KAMEK ALFIL: gafas redondas blancas, sombrero de estrella + mitra y báculo */}
              {renderBishopCapeAndCrozier()}
              <path d="M25 63 L29 40 L51 40 L55 63 Z" fill={denim} stroke={outline} strokeWidth="1" />
              <circle cx="40" cy="34" r="9.5" fill={`url(#${uid}-skin)`} stroke={outline} strokeWidth="0.9" />
              {/* Iconic Kamek round thick white spectacles */}
              <circle cx="35.5" cy="34.5" r="4.2" fill="#FFFFFF" stroke={outline} strokeWidth="1.4" />
              <circle cx="44.5" cy="34.5" r="4.2" fill="#FFFFFF" stroke={outline} strokeWidth="1.4" />
              <circle cx="35.5" cy="34.5" r="1.4" fill="#0F172A" />
              <circle cx="44.5" cy="34.5" r="1.4" fill="#0F172A" />
              <path d="M37 40.5 Q40 43 43 40.5" fill="none" stroke="#9A3412" strokeWidth="1.2" strokeLinecap="round" />
              {renderBishopMiter(5)}
              <polygon points="40,12 41.4,15.5 45,15.5 42.2,17.8 43.2,21.5 40,19.2 36.8,21.5 37.8,17.8 35,15.5 38.6,15.5" fill={`url(#${uid}-gold)`} />
            </g>
          )}

          {type === 'q' && (
            <g>
              {/* PRINCESA PEACH / ROSALINA DAMA: melena dorada, vestido rosa, zafiro, corona de 5 puntas y cetro */}
              {renderQueenCapeAndScepter()}
              <path d="M23 63 C24 44 29 38 40 38 C51 38 56 44 57 63 Z" fill={isW ? '#F472B6' : '#9333EA'} stroke={outline} strokeWidth="1" />
              <path d="M29 63 Q40 48 51 63" fill={isW ? '#FCE7F3' : '#E9D5FF'} opacity="0.75" />
              {/* Sculpted golden hair back */}
              <path d="M26 30 C23 40 26 48 31 46 L49 46 C54 48 57 40 54 30 Z" fill={`url(#${uid}-gold)`} stroke={outline} strokeWidth="0.9" />
              <circle cx="40" cy="30" r="9.2" fill={`url(#${uid}-skin)`} stroke={outline} strokeWidth="0.9" />
              <path d="M30 29 C32 22 48 22 50 29 C46 26 34 26 30 29 Z" fill={`url(#${uid}-gold)`} />
              {renderEye(36.2, 30.5, 2.2, '#0284C7')}
              {renderEye(43.8, 30.5, 2.2, '#0284C7')}
              <circle cx="34" cy="34" r="1.5" fill="#FDA4AF" opacity="0.65" />
              <circle cx="46" cy="34" r="1.5" fill="#FDA4AF" opacity="0.65" />
              <circle cx="40" cy="43.5" r="3.2" fill="#38BDF8" stroke={`url(#${uid}-gold)`} strokeWidth="1.2" />
              {renderQueenCrown(22)}
            </g>
          )}

          {type === 'k' && (
            <g>
              {/* MARIO / WARIO REY: bigote inconfundible, nariz redonda, gorra M/W, peto, manto armiño y corona real */}
              {renderKingMantleAndScepter()}
              <path d="M27 63 L29 41 L51 41 L53 63 Z" fill={denim} stroke={outline} strokeWidth="1" />
              <circle cx="33.5" cy="47" r="2.2" fill={`url(#${uid}-gold)`} stroke={outline} strokeWidth="0.7" />
              <circle cx="46.5" cy="47" r="2.2" fill={`url(#${uid}-gold)`} stroke={outline} strokeWidth="0.7" />
              {/* Face */}
              <circle cx="40" cy="31" r="10.2" fill={`url(#${uid}-skin)`} stroke={outline} strokeWidth="0.9" />
              {/* Sideburns */}
              <rect x="29.5" y="29" width="2.4" height="5.5" rx="1" fill="#291D14" />
              <rect x="48.1" y="29" width="2.4" height="5.5" rx="1" fill="#291D14" />
              {renderEye(36, 29, 2.3, '#2563EB')}
              {renderEye(44, 29, 2.3, '#2563EB')}
              {/* Iconic bulbous Mario nose & bushy mustache */}
              <ellipse cx="40" cy="32.5" rx="3.8" ry="2.8" fill={`url(#${uid}-skin)`} stroke={outline} strokeWidth="0.8" />
              <path d="M31.5 35 C34 32.5 38 33.8 40 35.5 C42 33.8 46 32.5 48.5 35 C47.5 39 42.5 39 40 36.8 C37.5 39 32.5 39 31.5 35 Z" fill="#1E1B18" />
              {/* Iconic Cap with M/W emblem */}
              <path d="M28.5 26 C28.5 16 51.5 16 51.5 26 Z" fill={`url(#${uid}-cap)`} stroke={outline} strokeWidth="0.9" />
              <rect x="28" y="24" width="24" height="3.2" rx="1.6" fill={capDark} />
              <circle cx="40" cy="21" r="3.8" fill="#FFFFFF" stroke={outline} strokeWidth="0.7" />
              <text x="40" y="23" textAnchor="middle" fontSize="6.2" fontWeight="900" fill={capMain}>
                {isW ? 'M' : 'W'}
              </text>
              {renderKingCrown(7)}
            </g>
          )}
        </g>
      </svg>
    );
  }

  // ================= 2. CARS (Pista Radiador) =================
  if (pieceSet === 'cars') {
    const paintHi = isW
      ? type === 'r' ? '#FBBF24' : type === 'b' ? '#7DD3FC' : type === 'q' ? '#FEF08A' : '#FCA5A5'
      : type === 'r' ? '#B45309' : type === 'b' ? '#60A5FA' : type === 'q' ? '#C084FC' : '#64748B';
    const paintMain = isW
      ? type === 'r' ? '#D97706' : type === 'b' ? '#0284C7' : type === 'q' ? '#EAB308' : '#DC2626'
      : type === 'r' ? '#78350F' : type === 'b' ? '#1D4ED8' : type === 'q' ? '#7E22CE' : '#334155';
    const paintDark = isW
      ? type === 'r' ? '#78350F' : type === 'b' ? '#075985' : type === 'q' ? '#A16207' : '#7F1D1D'
      : type === 'r' ? '#451A03' : type === 'b' ? '#172554' : type === 'q' ? '#3B0764' : '#0F172A';

    const renderCarChassis = (spoiler = false, towHooks = false) => (
      <g>
        {spoiler && (
          <path d="M18 39 L22 33 L58 33 L62 39 Z" fill={paintDark} stroke={outline} strokeWidth="0.8" />
        )}
        {/* Sculpted tires */}
        <circle cx="24" cy="59.5" r="7" fill="#0F172A" stroke={outline} strokeWidth="1" />
        <circle cx="24" cy="59.5" r="3.4" fill={`url(#${uid}-steel)`} />
        <circle cx="56" cy="59.5" r="7" fill="#0F172A" stroke={outline} strokeWidth="1" />
        <circle cx="56" cy="59.5" r="3.4" fill={`url(#${uid}-steel)`} />
        {/* Aerodynamic curved body */}
        <path
          d="M13 56 C13 44 21 38 40 38 C59 38 67 44 67 56 Z"
          fill={`url(#${uid}-paint)`}
          stroke={outline}
          strokeWidth="1"
        />
        {/* Glossy hood highlight */}
        <path d="M22 43 Q40 40 58 43" fill="none" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1.6" strokeLinecap="round" />
        {/* Headlights */}
        <ellipse cx="19.5" cy="49" rx="3" ry="2.2" fill="#FEF9C3" stroke={outline} strokeWidth="0.7" />
        <ellipse cx="60.5" cy="49" rx="3" ry="2.2" fill="#FEF9C3" stroke={outline} strokeWidth="0.7" />
        {/* Smiling bumper grille */}
        <path d="M29 53 Q40 57 51 53" fill="none" stroke="#FFFDF9" strokeWidth="2.2" strokeLinecap="round" />
        {towHooks && (
          <g>
            <rect x="33" y="53.5" width="4.2" height="3.5" rx="0.8" fill="#FFFDF9" stroke={outline} strokeWidth="0.7" />
            <rect x="42.8" y="53.5" width="4.2" height="3.5" rx="0.8" fill="#FFFDF9" stroke={outline} strokeWidth="0.7" />
          </g>
        )}
        {/* Windshield with animated character eyes */}
        <path d="M23 39 L28 28 L52 28 L57 39 Z" fill={`url(#${uid}-glass)`} stroke={outline} strokeWidth="1" />
        {renderEye(34.5, 34, 2.8, '#0284C7')}
        {renderEye(45.5, 34, 2.8, '#0284C7')}
      </g>
    );

    return (
      <svg viewBox="0 0 80 80" className={`${className} select-none`} aria-hidden="true">
        {sharedDefs}
        <defs>
          <linearGradient id={`${uid}-paint`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={paintHi} />
            <stop offset="45%" stopColor={paintMain} />
            <stop offset="100%" stopColor={paintDark} />
          </linearGradient>
          <linearGradient id={`${uid}-glass`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor="#BAE6FD" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>
        </defs>

        <g filter={`url(#${uid}-shadow)`}>
          {renderPedestal()}

          {type === 'p' && (
            <g>
              {/* GUIDO / MINI KART ESCUDERO */}
              {renderCarChassis(false, false)}
              {renderSquireCrest(21)}
              {renderSquireAccessories()}
            </g>
          )}

          {type === 'r' && (
            <g>
              {/* GRÚA MATE: dientes salidos, grúa metálica y torres de castillo laterales */}
              {renderCastleFlanks(10)}
              {/* Tow crane arm */}
              <path d="M47 42 L61 15 L65 18 L52 46 Z" fill={`url(#${uid}-steel)`} stroke={outline} strokeWidth="0.9" />
              <path d="M62 19 L62 27 Q62 30 58.5 30" fill="none" stroke={outline} strokeWidth="1.8" strokeLinecap="round" />
              {renderCarChassis(false, true)}
            </g>
          )}

          {type === 'n' && (
            <g>
              {/* CAMIONETA RALLY CABALLERO */}
              {renderCarChassis(false, false)}
              {/* Steel knight chamfron on windshield brow */}
              <path d="M27 28 L40 21 L53 28 Z" fill={`url(#${uid}-steel)`} stroke={outline} strokeWidth="0.9" />
              <path d="M40 22 Q32 13 23 19" fill="none" stroke={capeMain} strokeWidth="4" strokeLinecap="round" />
              {renderKnightBarding()}
            </g>
          )}

          {type === 'b' && (
            <g>
              {/* SALLY / DOC COUPÉ ALFIL */}
              {renderBishopCapeAndCrozier()}
              {renderCarChassis(false, false)}
              {/* Gold stole racing stripes */}
              <path d="M35 39 L33 49 M45 39 L47 49" stroke={`url(#${uid}-gold)`} strokeWidth="2.4" strokeLinecap="round" />
              {renderBishopMiter(7)}
            </g>
          )}

          {type === 'q' && (
            <g>
              {/* CRUZ SÚPER GT DAMA */}
              {renderQueenCapeAndScepter()}
              {renderCarChassis(true, false)}
              {/* Eyelashes on windshield */}
              <path d="M29 30 L32 32 M48 32 L51 30" stroke={outline} strokeWidth="1.2" strokeLinecap="round" />
              {renderQueenCrown(27)}
            </g>
          )}

          {type === 'k' && (
            <g>
              {/* RAYO MCQUEEN #95 REY */}
              {renderKingMantleAndScepter()}
              {renderCarChassis(true, false)}
              {/* Iconic Yellow Lightning Bolt + #95 badge */}
              <polygon points="24,49 38,43 36,47 50,43.5 36,51.5 38.5,47.5" fill={`url(#${uid}-gold)`} stroke={outline} strokeWidth="0.6" />
              <circle cx="52" cy="49" r="3.6" fill="#FACC15" stroke={outline} strokeWidth="0.7" />
              <text x="52" y="50.7" textAnchor="middle" fontSize="4.6" fontWeight="900" fill="#991B1B">95</text>
              {renderKingCrown(14)}
            </g>
          )}
        </g>
      </svg>
    );
  }

  // ================= MONSTER TRUCKS (Rally Monstruo) =================
  if (pieceSet === 'monster') {
    const pick = (w: Record<PieceType, string>, b: Record<PieceType, string>) => (isW ? w : b)[type];
    const paintHi = pick(
      { p: '#FDBA74', r: '#86EFAC', n: '#67E8F9', b: '#D8B4FE', q: '#F9A8D4', k: '#FCA5A5' },
      { p: '#C2410C', r: '#15803D', n: '#0E7490', b: '#7E22CE', q: '#BE185D', k: '#64748B' }
    );
    const paintMain = pick(
      { p: '#F97316', r: '#16A34A', n: '#0891B2', b: '#9333EA', q: '#DB2777', k: '#DC2626' },
      { p: '#7C2D12', r: '#14532D', n: '#164E63', b: '#581C87', q: '#831843', k: '#334155' }
    );
    const paintDark = pick(
      { p: '#9A3412', r: '#14532D', n: '#155E75', b: '#581C87', q: '#831843', k: '#7F1D1D' },
      { p: '#431407', r: '#052E16', n: '#083344', b: '#2E1065', q: '#500724', k: '#0F172A' }
    );
    const flame = isW ? '#FACC15' : '#FB923C';

    const renderMonsterTruck = () => (
      <g transform={type === 'n' ? 'rotate(-8 40 50)' : undefined}>
        {/* Suspension struts */}
        <path d="M23 54 L29 44 M57 54 L51 44" stroke={`url(#${uid}-steel)`} strokeWidth="3.4" strokeDasharray="2.4 1.2" />
        {/* Giant treaded tires */}
        {[23, 57].map((x) => (
          <g key={x}>
            <circle cx={x} cy="53.5" r="10.5" fill="#111827" stroke={outline} strokeWidth="1" />
            <circle cx={x} cy="53.5" r="8.6" fill="none" stroke="#374151" strokeWidth="3" strokeDasharray="2.6 2.2" />
            <circle cx={x} cy="53.5" r="4.2" fill={`url(#${uid}-steel)`} stroke={outline} strokeWidth="0.7" />
            <circle cx={x} cy="53.5" r="1.4" fill={outline} />
          </g>
        ))}
        {/* Raised body */}
        <path
          d="M11 46 L13 36 Q15 33 21 33 L59 33 Q65 33 67 36 L69 46 Q69 48 67 48 L13 48 Q11 48 11 46 Z"
          fill={`url(#${uid}-mpaint)`}
          stroke={outline}
          strokeWidth="1"
        />
        <path d="M18 36 Q40 34 62 36" fill="none" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1.5" strokeLinecap="round" />
        {/* Side flames decal */}
        <path d="M14 46 Q17 38 21 44 Q23 39 26 45" fill="none" stroke={flame} strokeWidth="1.8" strokeLinecap="round" />
        <path d="M66 46 Q63 38 59 44 Q57 39 54 45" fill="none" stroke={flame} strokeWidth="1.8" strokeLinecap="round" />
        {/* Headlights */}
        <ellipse cx="16.5" cy="40" rx="2.6" ry="2" fill="#FEF9C3" stroke={outline} strokeWidth="0.7" />
        <ellipse cx="63.5" cy="40" rx="2.6" ry="2" fill="#FEF9C3" stroke={outline} strokeWidth="0.7" />
        {/* Toothy grin grille */}
        <path d="M29 40 Q40 47 51 40 Z" fill="#FFFDF9" stroke={outline} strokeWidth="0.9" />
        <path d="M33.5 41.5 L33.5 43.6 M37.5 42.4 L37.5 44.8 M42.5 42.4 L42.5 44.8 M46.5 41.5 L46.5 43.6" stroke={outline} strokeWidth="0.6" />
        {/* Cab + windshield eyes */}
        <path d="M24 33 L29 24 L51 24 L56 33 Z" fill={`url(#${uid}-mglass)`} stroke={outline} strokeWidth="1" />
        {/* Roof light bar */}
        <rect x="30" y="21.6" width="20" height="2.6" rx="1.2" fill={`url(#${uid}-steel)`} stroke={outline} strokeWidth="0.6" />
        <circle cx="34" cy="22.9" r="0.9" fill="#FEF08A" />
        <circle cx="40" cy="22.9" r="0.9" fill="#FEF08A" />
        <circle cx="46" cy="22.9" r="0.9" fill="#FEF08A" />
        {renderEye(35.5, 28.8, 2.7, '#EA580C')}
        {renderEye(44.5, 28.8, 2.7, '#EA580C')}
      </g>
    );

    return (
      <svg viewBox="0 0 80 80" className={`${className} select-none`} aria-hidden="true">
        {sharedDefs}
        <defs>
          <linearGradient id={`${uid}-mpaint`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={paintHi} />
            <stop offset="45%" stopColor={paintMain} />
            <stop offset="100%" stopColor={paintDark} />
          </linearGradient>
          <linearGradient id={`${uid}-mglass`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor="#BAE6FD" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>
        </defs>

        <g filter={`url(#${uid}-shadow)`}>
          {renderPedestal()}

          {type === 'p' && (
            <g>
              {/* MINI MONSTRUO ESCUDERO */}
              {renderMonsterTruck()}
              {renderSquireCrest(13)}
              {renderSquireAccessories()}
            </g>
          )}

          {type === 'r' && (
            <g>
              {/* GRÚA MURALLA: torres de castillo a los lados */}
              {renderCastleFlanks(8)}
              {renderMonsterTruck()}
            </g>
          )}

          {type === 'n' && (
            <g>
              {/* SALTARÍN TURBO CABALLERO: haciendo caballito */}
              {renderMonsterTruck()}
              <path d="M27 23 L40 15 L53 23 Z" fill={`url(#${uid}-steel)`} stroke={outline} strokeWidth="0.9" />
              <path d="M40 16 Q32 7 23 13" fill="none" stroke={capeMain} strokeWidth="4" strokeLinecap="round" />
              <path d="M3 30 L10 30 M2 36 L9 36 M4 42 L10 42" stroke={outline} strokeWidth="1.6" strokeLinecap="round" />
              {renderKnightBarding()}
            </g>
          )}

          {type === 'b' && (
            <g>
              {/* LLAMARADA ALFIL */}
              {renderBishopCapeAndCrozier()}
              {renderMonsterTruck()}
              {renderBishopMiter(1)}
            </g>
          )}

          {type === 'q' && (
            <g>
              {/* REINA TURBO */}
              {renderQueenCapeAndScepter()}
              {renderMonsterTruck()}
              <path d="M30 25.5 L33 27.5 M47 27.5 L50 25.5" stroke={outline} strokeWidth="1.2" strokeLinecap="round" />
              {renderQueenCrown(20)}
            </g>
          )}

          {type === 'k' && (
            <g>
              {/* REY RUGIDO */}
              {renderKingMantleAndScepter()}
              {renderMonsterTruck()}
              {renderKingCrown(8)}
            </g>
          )}
        </g>
      </svg>
    );
  }

  // ================= 3. PAW PATROL (Patrulla de Rescate) =================
  if (pieceSet === 'pawpatrol') {
    const furHi = isW ? '#FEF3C7' : '#CBD5E1';
    const furMid = isW ? '#F59E0B' : '#64748B';
    const furDark = isW ? '#92400E' : '#334155';
    const gearMain = isW ? '#EF4444' : '#2563EB';
    const gearDark = isW ? '#991B1B' : '#1E3A8A';

    return (
      <svg viewBox="0 0 80 80" className={`${className} select-none`} aria-hidden="true">
        {sharedDefs}
        <defs>
          <radialGradient id={`${uid}-fur`} cx="34%" cy="28%" r="72%">
            <stop offset="0%" stopColor={furHi} />
            <stop offset="50%" stopColor={furMid} />
            <stop offset="100%" stopColor={furDark} />
          </radialGradient>
          <linearGradient id={`${uid}-gear`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={gearMain} />
            <stop offset="100%" stopColor={gearDark} />
          </linearGradient>
        </defs>

        <g filter={`url(#${uid}-shadow)`}>
          {renderPedestal()}

          {type === 'p' && (
            <g>
              {/* CACHORRO APRENDIZ ESCUDERO */}
              <path d="M26 63 L30 46 L50 46 L54 63 Z" fill={`url(#${uid}-gear)`} stroke={outline} strokeWidth="1" />
              <ellipse cx="24" cy="39" rx="5" ry="10" fill={furDark} stroke={outline} strokeWidth="0.9" />
              <ellipse cx="56" cy="39" rx="5" ry="10" fill={furDark} stroke={outline} strokeWidth="0.9" />
              <circle cx="40" cy="36" r="12.5" fill={`url(#${uid}-fur)`} stroke={outline} strokeWidth="1" />
              <ellipse cx="40" cy="40.5" rx="6.5" ry="4.5" fill="#FFFBEB" opacity="0.85" />
              {renderEye(35, 34, 2.5, '#78350F')}
              {renderEye(45, 34, 2.5, '#78350F')}
              <ellipse cx="40" cy="39" rx="3.2" ry="2.1" fill="#0F172A" />
              <circle cx="40" cy="50" r="3.4" fill={`url(#${uid}-gold)`} stroke={outline} strokeWidth="0.8" />
              {renderSquireCrest(18)}
              {renderSquireAccessories()}
            </g>
          )}

          {type === 'r' && (
            <g>
              {/* TORRE DE CONTROL CUARTEL + torres laterales de castillo */}
              {renderCastleFlanks(8)}
              <path d="M29 63 L33 27 L47 27 L51 63 Z" fill={`url(#${uid}-steel)`} stroke={outline} strokeWidth="1" />
              <rect x="23" y="22" width="34" height="7" rx="3" fill={`url(#${uid}-gear)`} stroke={outline} strokeWidth="1" />
              <polygon points="26,22 40,11 54,22" fill={isW ? '#38BDF8' : '#1D4ED8'} stroke={outline} strokeWidth="1" />
              <circle cx="40" cy="39" r="5" fill={`url(#${uid}-gold)`} stroke={outline} strokeWidth="0.9" />
            </g>
          )}

          {type === 'n' && (
            <g>
              {/* CHASE POLICÍA CABALLERO: orejas puntiagudas de pastor alemán, gorra policial y armadura */}
              <polygon points="23,35 28,20 33,31" fill={furDark} stroke={outline} strokeWidth="0.9" />
              <polygon points="57,35 52,20 47,31" fill={furDark} stroke={outline} strokeWidth="0.9" />
              {renderKnightBarding()}
              <circle cx="40" cy="35" r="12" fill={`url(#${uid}-fur)`} stroke={outline} strokeWidth="1" />
              <ellipse cx="40" cy="39.5" rx="6.5" ry="4.5" fill="#FEF3C7" />
              {/* Police Cap */}
              <path d="M27 28 L53 28 L49 18 L31 18 Z" fill={isW ? '#1D4ED8' : '#172554'} stroke={outline} strokeWidth="0.9" />
              <path d="M40 19 Q31 10 22 16" fill="none" stroke={capeMain} strokeWidth="4" strokeLinecap="round" />
              <circle cx="40" cy="23" r="3" fill={`url(#${uid}-gold)`} />
              {renderEye(35, 33.5, 2.4, '#78350F')}
              {renderEye(45, 33.5, 2.4, '#78350F')}
              <ellipse cx="40" cy="38" rx="3" ry="2" fill="#0F172A" />
            </g>
          )}

          {type === 'b' && (
            <g>
              {/* SKYE AVIADORA ALFIL: orejas rizadas, gafas de piloto rosas/moradas + mitra y báculo */}
              {renderBishopCapeAndCrozier()}
              <ellipse cx="24" cy="40" rx="5.5" ry="11" fill={`url(#${uid}-fur)`} stroke={outline} strokeWidth="0.9" />
              <ellipse cx="56" cy="40" rx="5.5" ry="11" fill={`url(#${uid}-fur)`} stroke={outline} strokeWidth="0.9" />
              <circle cx="40" cy="36" r="11.5" fill={`url(#${uid}-fur)`} stroke={outline} strokeWidth="1" />
              {renderEye(35.5, 35.5, 2.4, '#EC4899')}
              {renderEye(44.5, 35.5, 2.4, '#EC4899')}
              <ellipse cx="40" cy="40" rx="2.8" ry="1.9" fill="#0F172A" />
              {renderBishopMiter(5)}
              {/* Aviator goggles resting on forehead */}
              <rect x="27.5" y="24" width="10.5" height="6.5" rx="3" fill={isW ? '#F472B6' : '#9333EA'} stroke={`url(#${uid}-steel)`} strokeWidth="1.4" />
              <rect x="42" y="24" width="10.5" height="6.5" rx="3" fill={isW ? '#F472B6' : '#9333EA'} stroke={`url(#${uid}-steel)`} strokeWidth="1.4" />
            </g>
          )}

          {type === 'q' && (
            <g>
              {/* MARSHALL DÁLMATA DAMA: manchas negras de dálmata, casco bombero, capa, corona y cetro */}
              {renderQueenCapeAndScepter()}
              <path d="M26 63 L29 43 L51 43 L54 63 Z" fill={`url(#${uid}-gear)`} stroke={outline} strokeWidth="1" />
              <ellipse cx="25" cy="38" rx="4.8" ry="10" fill="#FFFDF9" stroke={outline} strokeWidth="0.9" />
              <ellipse cx="55" cy="38" rx="4.8" ry="10" fill="#FFFDF9" stroke={outline} strokeWidth="0.9" />
              <circle cx="40" cy="34" r="11" fill="#FFFDF9" stroke={outline} strokeWidth="1" />
              {/* Signature Dalmatian spots */}
              <circle cx="31" cy="31" r="2.3" fill="#0F172A" />
              <circle cx="48" cy="39" r="2.1" fill="#0F172A" />
              <circle cx="25" cy="40" r="1.8" fill="#0F172A" />
              <circle cx="55" cy="35" r="1.8" fill="#0F172A" />
              {renderEye(35.5, 33.5, 2.3, '#0284C7')}
              {renderEye(44.5, 33.5, 2.3, '#0284C7')}
              <ellipse cx="40" cy="38" rx="2.8" ry="1.9" fill="#0F172A" />
              {/* Fire helmet + Queen crown */}
              <path d="M27 27 C27 18 53 18 53 27 Z" fill={`url(#${uid}-gear)`} stroke={outline} strokeWidth="0.9" />
              {renderQueenCrown(20)}
            </g>
          )}

          {type === 'k' && (
            <g>
              {/* RYDER LÍDER REY: cabello castaño puntiagudo, chaleco táctico, manto de armiño y corona con cruz */}
              {renderKingMantleAndScepter()}
              <path d="M26 63 L29 41 L51 41 L54 63 Z" fill={`url(#${uid}-gear)`} stroke={outline} strokeWidth="1" />
              <polygon points="40,44 35,51 40,56 45,51" fill={`url(#${uid}-gold)`} stroke={outline} strokeWidth="0.8" />
              <circle cx="40" cy="31" r="10.2" fill={`url(#${uid}-fur)`} stroke={outline} strokeWidth="1" />
              {/* Spiky hair */}
              <path d="M29 27 L32 18 L37 22 L42 17 L47 22 L51 27 Z" fill="#1E293B" stroke={outline} strokeWidth="0.8" />
              {renderEye(36, 30.5, 2.2, '#78350F')}
              {renderEye(44, 30.5, 2.2, '#78350F')}
              <path d="M36.5 36 Q40 38.5 43.5 36" fill="none" stroke={outline} strokeWidth="1.2" strokeLinecap="round" />
              {renderKingCrown(7)}
            </g>
          )}
        </g>
      </svg>
    );
  }

  // ================= 4. GRINCH (Villa Quién) =================
  if (pieceSet === 'grinch') {
    const grinchHi = isW ? '#BEF264' : '#84CC16';
    const grinchMid = isW ? '#65A30D' : '#4D7C0F';
    const grinchDark = isW ? '#365314' : '#1A2E05';
    const redHi = isW ? '#F87171' : '#DC2626';
    const redDark = isW ? '#991B1B' : '#450A0A';

    return (
      <svg viewBox="0 0 80 80" className={`${className} select-none`} aria-hidden="true">
        {sharedDefs}
        <defs>
          <radialGradient id={`${uid}-grinch`} cx="35%" cy="28%" r="72%">
            <stop offset="0%" stopColor={grinchHi} />
            <stop offset="48%" stopColor={grinchMid} />
            <stop offset="100%" stopColor={grinchDark} />
          </radialGradient>
          <linearGradient id={`${uid}-red`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={redHi} />
            <stop offset="100%" stopColor={redDark} />
          </linearGradient>
        </defs>

        <g filter={`url(#${uid}-shadow)`}>
          {renderPedestal()}

          {type === 'p' && (
            <g>
              {/* REGALITO QUIÉN ESCUDERO */}
              <rect x="25" y="34" width="30" height="29" rx="4" fill={`url(#${uid}-red)`} stroke={outline} strokeWidth="1" />
              <rect x="37" y="34" width="6" height="29" fill={`url(#${uid}-gold)`} />
              <rect x="25" y="46" width="30" height="5.5" fill={`url(#${uid}-gold)`} />
              {renderEye(34, 41, 2.2, '#16A34A')}
              {renderEye(46, 41, 2.2, '#16A34A')}
              {renderSquireCrest(24)}
              {renderSquireAccessories()}
            </g>
          )}

          {type === 'r' && (
            <g>
              {/* CHIMENEA NEVADA FORTALEZA */}
              {renderCastleFlanks(8)}
              <rect x="26" y="25" width="28" height="38" rx="2.5" fill={`url(#${uid}-red)`} stroke={outline} strokeWidth="1" />
              <path d="M23 26 C23 18 57 18 57 26 Q50 31 44 26 Q40 32 36 26 Q30 31 23 26 Z" fill="#FFFDF9" stroke={outline} strokeWidth="0.9" />
              <circle cx="40" cy="40" r="6" fill="#16A34A" stroke={outline} strokeWidth="1" />
              <circle cx="40" cy="40" r="2.2" fill={`url(#${uid}-gold)`} />
            </g>
          )}

          {type === 'n' && (
            <g>
              {/* PERRITO MAX CABALLERO: cuerno de reno atado, nariz roja y armadura */}
              {renderKnightBarding()}
              <ellipse cx="25" cy="36" rx="4.5" ry="9.5" fill="#78350F" stroke={outline} strokeWidth="0.9" />
              <ellipse cx="55" cy="36" rx="4.5" ry="9.5" fill="#78350F" stroke={outline} strokeWidth="0.9" />
              <circle cx="40" cy="34" r="11.5" fill={isW ? '#F59E0B' : '#92400E'} stroke={outline} strokeWidth="1" />
              {/* Tied single antler */}
              <path d="M40 22 L40 9 M40 15 L34 11 M40 14 L46 11" fill="none" stroke={`url(#${uid}-gold)`} strokeWidth="2.8" strokeLinecap="round" />
              <rect x="35" y="20" width="10" height="3" rx="1.2" fill="#EF4444" />
              {renderEye(35.5, 33, 2.3, '#0F172A')}
              {renderEye(44.5, 33, 2.3, '#0F172A')}
              <circle cx="40" cy="38" r="3" fill="#EF4444" stroke={outline} strokeWidth="0.8" />
            </g>
          )}

          {type === 'b' && (
            <g>
              {/* SABIO DE VILLA QUIÉN ALFIL */}
              {renderBishopCapeAndCrozier()}
              <circle cx="40" cy="36" r="9.5" fill={isW ? '#FDE68A' : '#CBD5E1'} stroke={outline} strokeWidth="0.9" />
              {renderEye(36, 35.5, 2.1, '#0284C7')}
              {renderEye(44, 35.5, 2.1, '#0284C7')}
              <path d="M36.5 41 Q40 43.5 43.5 41" fill="none" stroke="#9A3412" strokeWidth="1.2" strokeLinecap="round" />
              {renderBishopMiter(5)}
            </g>
          )}

          {type === 'q' && (
            <g>
              {/* CINDY LOU QUIÉN DAMA: peinado alto dorado con lazo rojo, vestido festivo, corona y cetro */}
              {renderQueenCapeAndScepter()}
              <path d="M24 63 L28 40 L52 40 L56 63 Z" fill={`url(#${uid}-red)`} stroke={outline} strokeWidth="1" />
              {/* Towering Cindy Lou golden beehive hair */}
              <path d="M33 25 L40 12 L47 25 Z" fill={`url(#${uid}-gold)`} stroke={outline} strokeWidth="0.9" />
              <circle cx="40" cy="32" r="9.5" fill={isW ? '#FDE68A' : '#CBD5E1'} stroke={outline} strokeWidth="0.9" />
              {renderEye(36, 32, 2.2, '#0284C7')}
              {renderEye(44, 32, 2.2, '#0284C7')}
              <circle cx="40" cy="35.5" r="1.4" fill="#FB7185" />
              {renderQueenCrown(22)}
            </g>
          )}

          {type === 'k' && (
            <g>
              {/* EL GRINCH REY: pelaje verde desaliñado, cejas pícaras, ojos amarillos, sonrisa amplia, corazón y corona */}
              {renderKingMantleAndScepter()}
              <path d="M26 63 L29 41 L51 41 L54 63 Z" fill={`url(#${uid}-red)`} stroke={outline} strokeWidth="1" />
              {/* Growing golden/red heart emblem */}
              <path d="M40 57 L34.5 51 A3.4 3.4 0 0 1 40 48.5 A3.4 3.4 0 0 1 45.5 51 Z" fill="#FACC15" stroke={outline} strokeWidth="0.8" />
              {/* Tufted green Grinch head */}
              <path
                d="M28 31 C27 23 33 19 40 19 C47 19 53 23 52 31 C54 34 52 39 48 40 C45 42 35 42 32 40 C28 39 26 34 28 31 Z"
                fill={`url(#${uid}-grinch)`}
                stroke={outline}
                strokeWidth="1"
              />
              {/* Wicked yellow-red Grinch eyes & arched brows */}
              <ellipse cx="35.5" cy="30" rx="2.8" ry="2.2" fill="#FEF08A" stroke={outline} strokeWidth="0.7" />
              <ellipse cx="44.5" cy="30" rx="2.8" ry="2.2" fill="#FEF08A" stroke={outline} strokeWidth="0.7" />
              <circle cx="35.5" cy="30" r="1.1" fill="#991B1B" />
              <circle cx="44.5" cy="30" r="1.1" fill="#991B1B" />
              <path d="M31 26 L38 28.5 M49 26 L42 28.5" stroke={outline} strokeWidth="2" strokeLinecap="round" />
              {/* Wide Grinch smirk */}
              <path d="M32 35 Q40 40 48 35" fill="none" stroke={outline} strokeWidth="1.6" strokeLinecap="round" />
              {renderKingCrown(7)}
            </g>
          )}
        </g>
      </svg>
    );
  }

  // ================= 5. ANIMALS (Reino Animal) =================
  if (pieceSet === 'animals') {
    const furHi = isW ? '#FFFBEB' : '#855E42';
    const furDark = isW ? '#C8A575' : '#2C1B10';
    const iris = isW ? '#78350F' : '#F59E0B';

    return (
      <svg viewBox="0 0 80 80" className={`${className} select-none`} aria-hidden="true">
        {sharedDefs}
        <defs>
          <radialGradient id={`${uid}-fur`} cx="34%" cy="26%" r="72%">
            <stop offset="0%" stopColor={furHi} />
            <stop offset="100%" stopColor={furDark} />
          </radialGradient>
        </defs>

        <g filter={`url(#${uid}-shadow)`}>
          {renderPedestal()}

          {type === 'p' && (
            <g>
              {/* POLLITO ESCUDERO */}
              <circle cx="40" cy="43" r="14.5" fill={`url(#${uid}-fur)`} stroke={outline} strokeWidth="1" />
              {renderEye(34.5, 40.5, 2.6, iris)}
              {renderEye(45.5, 40.5, 2.6, iris)}
              <polygon points="40,43.5 36,48 44,48" fill="#F97316" stroke={outline} strokeWidth="0.8" />
              {renderSquireCrest(23)}
              {renderSquireAccessories()}
            </g>
          )}

          {type === 'r' && (
            <g>
              {/* TORTUGA CASTILLO */}
              {renderCastleFlanks(12)}
              <path d="M18 53 C18 35 62 35 62 53 Z" fill={isW ? '#4ADE80' : '#14532D'} stroke={outline} strokeWidth="1" />
              <circle cx="62" cy="48" r="6" fill={`url(#${uid}-fur)`} stroke={outline} strokeWidth="0.9" />
              {renderEye(63.8, 47, 1.8, iris)}
              <rect x="27" y="21" width="26" height="17" rx="2.5" fill={`url(#${uid}-fur)`} stroke={outline} strokeWidth="1" />
            </g>
          )}

          {type === 'n' && (
            <g>
              {/* PONNY CABALLERO */}
              <path
                d="M25 63 C23 45 27 29 38 22 L42 14 L48 19 C56 22 59 30 55 36 C53 40 46 40 43 38 C45 48 51 55 52 63 Z"
                fill={`url(#${uid}-fur)`}
                stroke={outline}
                strokeWidth="1"
              />
              {renderKnightBarding()}
              <path d="M36 21 L47 20 L54 29 L43 31 Z" fill={`url(#${uid}-steel)`} stroke={outline} strokeWidth="0.9" />
              <path d="M40 16 Q30 7 22 14" fill="none" stroke={capeMain} strokeWidth="4" strokeLinecap="round" />
              {renderEye(46, 26, 2.5, iris)}
            </g>
          )}

          {type === 'b' && (
            <g>
              {/* BÚHO ALFIL */}
              {renderBishopCapeAndCrozier()}
              <ellipse cx="40" cy="43" rx="14.5" ry="15" fill={`url(#${uid}-fur)`} stroke={outline} strokeWidth="1" />
              {renderEye(34, 39, 4.4, '#F59E0B')}
              {renderEye(46, 39, 4.4, '#F59E0B')}
              <polygon points="40,42 37,47 43,47" fill={`url(#${uid}-gold)`} stroke={outline} strokeWidth="0.8" />
              {renderBishopMiter(5)}
            </g>
          )}

          {type === 'q' && (
            <g>
              {/* LEONA REINA */}
              {renderQueenCapeAndScepter()}
              <path d="M24 63 L28 40 L52 40 L56 63 Z" fill={`url(#${uid}-fur)`} stroke={outline} strokeWidth="1" />
              <circle cx="29" cy="25" r="4.2" fill={furDark} stroke={outline} strokeWidth="0.9" />
              <circle cx="51" cy="25" r="4.2" fill={furDark} stroke={outline} strokeWidth="0.9" />
              <circle cx="40" cy="33" r="12" fill={`url(#${uid}-fur)`} stroke={outline} strokeWidth="1" />
              {renderEye(35.5, 32, 2.4, '#D97706')}
              {renderEye(44.5, 32, 2.4, '#D97706')}
              <polygon points="40,35.5 37.2,39 42.8,39" fill="#FB7185" stroke={outline} strokeWidth="0.7" />
              {renderQueenCrown(20)}
            </g>
          )}

          {type === 'k' && (
            <g>
              {/* LEÓN REY */}
              {renderKingMantleAndScepter()}
              <circle cx="40" cy="34" r="17.5" fill={`url(#${uid}-gold)`} stroke={outline} strokeWidth="1" />
              <circle cx="40" cy="35" r="11.5" fill={`url(#${uid}-fur)`} stroke={outline} strokeWidth="0.9" />
              {renderEye(35.5, 33, 2.4, '#B45309')}
              {renderEye(44.5, 33, 2.4, '#B45309')}
              <polygon points="40,36.5 37,40 43,40" fill={outline} />
              {renderKingCrown(6)}
            </g>
          )}
        </g>
      </svg>
    );
  }

  // ================= 6. FOREST (Bosque Encantado) =================
  if (pieceSet === 'forest') {
    const barkHi = isW ? '#F5E6CC' : '#71533A';
    const barkDark = isW ? '#A6885E' : '#261A10';
    const leafHi = isW ? '#6EE7B7' : '#34D399';
    const leafDark = isW ? '#059669' : '#064E3B';

    return (
      <svg viewBox="0 0 80 80" className={`${className} select-none`} aria-hidden="true">
        {sharedDefs}
        <defs>
          <radialGradient id={`${uid}-bark`} cx="35%" cy="28%" r="72%">
            <stop offset="0%" stopColor={barkHi} />
            <stop offset="100%" stopColor={barkDark} />
          </radialGradient>
          <radialGradient id={`${uid}-leaf`} cx="35%" cy="28%" r="72%">
            <stop offset="0%" stopColor={leafHi} />
            <stop offset="100%" stopColor={leafDark} />
          </radialGradient>
        </defs>

        <g filter={`url(#${uid}-shadow)`}>
          {renderPedestal()}

          {type === 'p' && (
            <g>
              {/* DUENDE BELLOTA ESCUDERO */}
              <circle cx="40" cy="44" r="12.5" fill={`url(#${uid}-bark)`} stroke={outline} strokeWidth="1" />
              {renderEye(35, 43.5, 2.3, '#059669')}
              {renderEye(45, 43.5, 2.3, '#059669')}
              <path d="M25 38 C25 25 55 25 55 38 Z" fill={`url(#${uid}-leaf)`} stroke={outline} strokeWidth="1" />
              {renderSquireCrest(19)}
              {renderSquireAccessories()}
            </g>
          )}

          {type === 'r' && (
            <g>
              {/* TORRE ROBLE FORTALEZA */}
              {renderCastleFlanks(8)}
              <path d="M28 63 L31 28 L49 28 L52 63 Z" fill={`url(#${uid}-bark)`} stroke={outline} strokeWidth="1" />
              <circle cx="30" cy="25" r="9" fill={`url(#${uid}-leaf)`} stroke={outline} strokeWidth="0.9" />
              <circle cx="50" cy="25" r="9" fill={`url(#${uid}-leaf)`} stroke={outline} strokeWidth="0.9" />
              <circle cx="40" cy="19" r="10" fill={`url(#${uid}-leaf)`} stroke={outline} strokeWidth="0.9" />
            </g>
          )}

          {type === 'n' && (
            <g>
              {/* UNICORNIO VELOZ CABALLERO */}
              <path
                d="M25 63 C23 45 27 29 39 22 C47 19 58 26 56 35 C54 40 46 40 43 38 C45 48 51 55 52 63 Z"
                fill={`url(#${uid}-ped)`}
                stroke={outline}
                strokeWidth="1"
              />
              <polygon points="43,22 54,7 48,25" fill={`url(#${uid}-gold)`} stroke={outline} strokeWidth="0.9" />
              {renderKnightBarding()}
              <path d="M35 22 L48 22 L53 31 L42 32 Z" fill={`url(#${uid}-steel)`} stroke={outline} strokeWidth="0.9" />
              {renderEye(46.5, 28, 2.4, '#059669')}
            </g>
          )}

          {type === 'b' && (
            <g>
              {/* ZORRO MAGO ALFIL */}
              {renderBishopCapeAndCrozier()}
              <circle cx="40" cy="36" r="11" fill={isW ? '#FDBA74' : '#EA580C'} stroke={outline} strokeWidth="1" />
              <ellipse cx="40" cy="40.5" rx="6" ry="3.5" fill="#FFFDF9" />
              {renderEye(35.5, 35, 2.2, '#0F172A')}
              {renderEye(44.5, 35, 2.2, '#0F172A')}
              <circle cx="40" cy="39.5" r="1.9" fill="#0F172A" />
              {renderBishopMiter(5)}
            </g>
          )}

          {type === 'q' && (
            <g>
              {/* HADA REINA DAMA */}
              {renderQueenCapeAndScepter()}
              <ellipse cx="22" cy="40" rx="10" ry="5.5" transform="rotate(-25 22 40)" fill={`url(#${uid}-leaf)`} opacity="0.9" stroke={outline} strokeWidth="0.9" />
              <ellipse cx="58" cy="40" rx="10" ry="5.5" transform="rotate(25 58 40)" fill={`url(#${uid}-leaf)`} opacity="0.9" stroke={outline} strokeWidth="0.9" />
              <path d="M27 63 L33 36 L47 36 L53 63 Z" fill={`url(#${uid}-ped)`} stroke={outline} strokeWidth="1" />
              <circle cx="40" cy="30" r="9" fill={`url(#${uid}-ped)`} stroke={outline} strokeWidth="0.9" />
              {renderEye(36.5, 30, 2, '#059669')}
              {renderEye(43.5, 30, 2, '#059669')}
              {renderQueenCrown(20)}
            </g>
          )}

          {type === 'k' && (
            <g>
              {/* CIERVO REY */}
              {renderKingMantleAndScepter()}
              <path d="M27 63 L31 40 L49 40 L53 63 Z" fill={`url(#${uid}-bark)`} stroke={outline} strokeWidth="1" />
              <path d="M31 27 L20 14 M26 21 L19 22 M49 27 L60 14 M54 21 L61 22" fill="none" stroke={`url(#${uid}-gold)`} strokeWidth="3" strokeLinecap="round" />
              <circle cx="40" cy="32" r="11" fill={`url(#${uid}-bark)`} stroke={outline} strokeWidth="1" />
              {renderEye(35.8, 31.5, 2.2, '#0F172A')}
              {renderEye(44.2, 31.5, 2.2, '#0F172A')}
              <ellipse cx="40" cy="36" rx="2.5" ry="1.8" fill="#0F172A" />
              {renderKingCrown(7)}
            </g>
          )}
        </g>
      </svg>
    );
  }

  // ================= 7. NAVIDAD (Taller de Navidad) =================
  if (pieceSet === 'navidad') {
    const gingerHi = isW ? '#F59E0B' : '#B45309';
    const gingerDark = isW ? '#92400E' : '#451A03';
    const pineHi = isW ? '#4ADE80' : '#16A34A';
    const pineDark = isW ? '#15803D' : '#052E16';
    const redHi = isW ? '#F87171' : '#DC2626';
    const redDark = isW ? '#991B1B' : '#450A0A';
    const skinHi = isW ? '#FEF3C7' : '#E2E8F0';
    const skinDark = isW ? '#D97706' : '#64748B';

    return (
      <svg viewBox="0 0 80 80" className={`${className} select-none`} aria-hidden="true">
        {sharedDefs}
        <defs>
          <radialGradient id={`${uid}-ginger`} cx="35%" cy="28%" r="72%">
            <stop offset="0%" stopColor={gingerHi} />
            <stop offset="100%" stopColor={gingerDark} />
          </radialGradient>
          <linearGradient id={`${uid}-pine`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={pineHi} />
            <stop offset="100%" stopColor={pineDark} />
          </linearGradient>
          <linearGradient id={`${uid}-sred`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={redHi} />
            <stop offset="100%" stopColor={redDark} />
          </linearGradient>
          <radialGradient id={`${uid}-skin`} cx="35%" cy="28%" r="72%">
            <stop offset="0%" stopColor={skinHi} />
            <stop offset="100%" stopColor={skinDark} />
          </radialGradient>
        </defs>

        <g filter={`url(#${uid}-shadow)`}>
          {renderPedestal()}

          {type === 'p' && (
            <g>
              {/* GALLETITA DE JENGIBRE ESCUDERO */}
              <path
                d="M28 63 L30 46 L21 41 L24 35 L32 39 L48 39 L56 35 L59 41 L50 46 L52 63 Z"
                fill={`url(#${uid}-ginger)`}
                stroke={outline}
                strokeWidth="1"
                strokeLinejoin="round"
              />
              {/* Sugar icing wave trim */}
              <path d="M30 57 Q35 55 40 57 Q45 55 50 57" fill="none" stroke="#FFFDF9" strokeWidth="2" strokeLinecap="round" />
              <circle cx="40" cy="45" r="2.2" fill="#EF4444" stroke={outline} strokeWidth="0.6" />
              <circle cx="40" cy="52" r="2.2" fill="#16A34A" stroke={outline} strokeWidth="0.6" />
              <circle cx="40" cy="30" r="11" fill={`url(#${uid}-ginger)`} stroke={outline} strokeWidth="1" />
              {renderEye(35.5, 29, 2.1, '#0F172A')}
              {renderEye(44.5, 29, 2.1, '#0F172A')}
              <path d="M35.5 34 Q40 37.5 44.5 34" fill="none" stroke="#FFFDF9" strokeWidth="2" strokeLinecap="round" />
              {renderSquireCrest(13)}
              {renderSquireAccessories()}
            </g>
          )}

          {type === 'r' && (
            <g>
              {/* ÁRBOL DE NAVIDAD FORTALEZA */}
              {renderCastleFlanks(8)}
              <rect x="35" y="51" width="10" height="12" fill={`url(#${uid}-wood)`} stroke={outline} strokeWidth="0.9" />
              <polygon points="20,52 40,32 60,52" fill={`url(#${uid}-pine)`} stroke={outline} strokeWidth="1" strokeLinejoin="round" />
              <polygon points="23,40 40,22 57,40" fill={`url(#${uid}-pine)`} stroke={outline} strokeWidth="1" strokeLinejoin="round" />
              <polygon points="27,29 40,14 53,29" fill={`url(#${uid}-pine)`} stroke={outline} strokeWidth="1" strokeLinejoin="round" />
              <circle cx="33" cy="46" r="2.6" fill="#EF4444" />
              <circle cx="47" cy="45" r="2.6" fill={`url(#${uid}-gold)`} />
              <circle cx="40" cy="34" r="2.6" fill="#38BDF8" />
              <polygon points="40,6 41.8,10.5 46.5,10.5 42.8,13.2 44.2,17.5 40,14.8 35.8,17.5 37.2,13.2 33.5,10.5 38.2,10.5" fill={`url(#${uid}-gold)`} stroke={outline} strokeWidth="0.7" />
            </g>
          )}

          {type === 'n' && (
            <g>
              {/* RENO RODOLFO CABALLERO */}
              {renderKnightBarding()}
              <path d="M31 24 L19 10 M26 17 L18 18 M49 24 L61 10 M54 17 L62 18" fill="none" stroke={`url(#${uid}-gold)`} strokeWidth="3.2" strokeLinecap="round" />
              <circle cx="40" cy="32" r="11.5" fill={`url(#${uid}-ginger)`} stroke={outline} strokeWidth="1" />
              <ellipse cx="40" cy="36.5" rx="6.8" ry="4.5" fill="#FEF3C7" />
              {renderEye(35.5, 30.5, 2.4, '#78350F')}
              {renderEye(44.5, 30.5, 2.4, '#78350F')}
              {/* Glowing Red Rudolph Nose */}
              <circle cx="40" cy="36" r="3.6" fill="#EF4444" stroke={outline} strokeWidth="0.8" />
              <circle cx="38.8" cy="34.8" r="1.2" fill="#FFFFFF" opacity="0.8" />
              {/* Steel knight visor crest */}
              <path d="M32 23 L40 17 L48 23 Z" fill={`url(#${uid}-steel)`} stroke={outline} strokeWidth="0.9" />
            </g>
          )}

          {type === 'b' && (
            <g>
              {/* MUÑECO DE NIEVE ALFIL */}
              {renderBishopCapeAndCrozier()}
              <circle cx="40" cy="49" r="12.5" fill={`url(#${uid}-ped)`} stroke={outline} strokeWidth="1" />
              <circle cx="40" cy="32" r="9.5" fill={`url(#${uid}-ped)`} stroke={outline} strokeWidth="1" />
              <circle cx="40" cy="46" r="1.6" fill="#0F172A" />
              <circle cx="40" cy="52" r="1.6" fill="#0F172A" />
              {renderEye(36, 30.5, 2, '#0284C7')}
              {renderEye(44, 30.5, 2, '#0284C7')}
              {/* Carrot nose */}
              <polygon points="40,32.5 50,34.2 40,36" fill="#F97316" stroke={outline} strokeWidth="0.7" />
              {renderBishopMiter(5)}
            </g>
          )}

          {type === 'q' && (
            <g>
              {/* MAMÁ NOEL DAMA */}
              {renderQueenCapeAndScepter()}
              <path d="M24 63 L29 39 L51 39 L56 63 Z" fill={`url(#${uid}-sred)`} stroke={outline} strokeWidth="1" />
              <path d="M28 40 Q40 46 52 40" fill="none" stroke="#FFFDF9" strokeWidth="4" strokeLinecap="round" />
              {/* Cozy white curly bun & hair */}
              <circle cx="40" cy="18" r="5.5" fill="#FFFDF9" stroke={outline} strokeWidth="0.9" />
              <circle cx="40" cy="30" r="9.8" fill={`url(#${uid}-skin)`} stroke={outline} strokeWidth="0.9" />
              <path d="M29 28 Q40 19 51 28" fill="#FFFDF9" stroke={outline} strokeWidth="0.9" />
              {renderEye(36, 30.5, 2.1, '#0284C7')}
              {renderEye(44, 30.5, 2.1, '#0284C7')}
              <circle cx="34" cy="33.5" r="1.6" fill="#FDA4AF" opacity="0.7" />
              <circle cx="46" cy="33.5" r="1.6" fill="#FDA4AF" opacity="0.7" />
              {renderQueenCrown(20)}
            </g>
          )}

          {type === 'k' && (
            <g>
              {/* PAPÁ NOEL REY */}
              {renderKingMantleAndScepter()}
              <path d="M25 63 L28 40 L52 40 L55 63 Z" fill={`url(#${uid}-sred)`} stroke={outline} strokeWidth="1" />
              <rect x="27" y="49" width="26" height="4.5" fill="#0F172A" />
              <rect x="37" y="48" width="6" height="6.5" rx="1.2" fill={`url(#${uid}-gold)`} stroke={outline} strokeWidth="0.7" />
              <circle cx="40" cy="30" r="10.2" fill={`url(#${uid}-skin)`} stroke={outline} strokeWidth="0.9" />
              {/* Fluffy Santa beard & mustache */}
              <path d="M29 31 C28 43 52 43 51 31 Q45 34 40 32 Q35 34 29 31 Z" fill="#FFFDF9" stroke={outline} strokeWidth="0.9" />
              <circle cx="40" cy="30.5" r="2.2" fill="#FDA4AF" />
              {renderEye(36, 27.5, 2.2, '#0284C7')}
              {renderEye(44, 27.5, 2.2, '#0284C7')}
              {/* Santa Cap */}
              <path d="M28 24 L40 14 L52 24 Z" fill={`url(#${uid}-sred)`} stroke={outline} strokeWidth="0.9" />
              <rect x="27" y="22.5" width="26" height="4" rx="2" fill="#FFFDF9" stroke={outline} strokeWidth="0.8" />
              {renderKingCrown(7)}
            </g>
          )}
        </g>
      </svg>
    );
  }

  // ================= 8 & 9. STAUNTON & MODERN REALISTA =================
  const isModern = pieceSet === 'modern';
  const bodyHi = isModern ? (isW ? '#FFFFFF' : '#64748B') : isW ? '#FFF6E3' : '#7A543E';
  const bodyMid = isModern ? (isW ? '#E2E8F0' : '#334155') : isW ? '#E5CBA2' : '#422B1E';
  const bodyDark = isModern ? (isW ? '#94A3B8' : '#0F172A') : isW ? '#9C7B50' : '#180F0A';
  const trim = isModern ? (isW ? '#2563EB' : '#F59E0B') : `url(#${uid}-gold)`;

  return (
    <svg viewBox="0 0 80 80" className={`${className} select-none`} aria-hidden="true">
      {sharedDefs}
      <defs>
        <linearGradient id={`${uid}-sculpt`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={bodyDark} />
          <stop offset="30%" stopColor={bodyHi} />
          <stop offset="58%" stopColor={bodyMid} />
          <stop offset="100%" stopColor={bodyDark} />
        </linearGradient>
      </defs>

      <g filter={`url(#${uid}-shadow)`}>
        {renderPedestal()}

        {type === 'p' && (
          <g>
            <path d="M26 63 C29 51 32 43 34 32 L46 32 C48 43 51 51 54 63 Z" fill={`url(#${uid}-sculpt)`} stroke={outline} strokeWidth="1" />
            <ellipse cx="40" cy="32.5" rx="9.5" ry="2.5" fill={trim} stroke={outline} strokeWidth="0.8" />
            <circle cx="40" cy="22" r="10.5" fill={`url(#${uid}-sculpt)`} stroke={outline} strokeWidth="1" />
            <ellipse cx="36" cy="18.5" rx="3.4" ry="2.2" fill="#FFFFFF" opacity="0.55" />
          </g>
        )}
        {type === 'r' && (
          <g>
            <path d="M25 63 L28 28 L52 28 L55 63 Z" fill={`url(#${uid}-sculpt)`} stroke={outline} strokeWidth="1" />
            <path d="M22 28 L22 14 L29 14 L29 20 L36 20 L36 14 L44 14 L44 20 L51 20 L51 14 L58 14 L58 28 Z" fill={`url(#${uid}-sculpt)`} stroke={outline} strokeWidth="1" />
            <rect x="27.5" y="27" width="25" height="3.8" fill={trim} stroke={outline} strokeWidth="0.8" />
            <path d="M35 63 L35 50 A5 5 0 0 1 45 50 L45 63 Z" fill={trim} opacity="0.65" />
          </g>
        )}
        {type === 'n' && (
          <g>
            <path d="M24 63 C23 45 28 31 39 18 L43 10 L50 17 C58 21 60 30 56 36 C52 40 45 40 43 38 C45 49 52 55 53 63 Z" fill={`url(#${uid}-sculpt)`} stroke={outline} strokeWidth="1" />
            <path d="M29 29 C24 37 26 47 30 55" fill="none" stroke={trim} strokeWidth="3.6" strokeLinecap="round" />
            <circle cx="47" cy="24" r="2.3" fill={trim} />
          </g>
        )}
        {type === 'b' && (
          <g>
            <path d="M24 63 L31 30 L40 13 L49 30 L56 63 Z" fill={`url(#${uid}-sculpt)`} stroke={outline} strokeWidth="1" />
            <ellipse cx="40" cy="36" rx="10.5" ry="2.6" fill={trim} stroke={outline} strokeWidth="0.8" />
            <circle cx="40" cy="10.5" r="3.8" fill={trim} stroke={outline} strokeWidth="0.9" />
            <line x1="35" y1="24" x2="45" y2="33" stroke={trim} strokeWidth="3.2" strokeLinecap="round" />
          </g>
        )}
        {type === 'q' && (
          <g>
            <path d="M22 63 L28 28 L40 37 L52 28 L58 63 Z" fill={`url(#${uid}-sculpt)`} stroke={outline} strokeWidth="1" />
            {renderQueenCrown(27)}
          </g>
        )}
        {type === 'k' && (
          <g>
            <path d="M23 63 L28 28 L52 28 L57 63 Z" fill={`url(#${uid}-sculpt)`} stroke={outline} strokeWidth="1" />
            {renderKingCrown(14)}
          </g>
        )}
      </g>
    </svg>
  );
};
