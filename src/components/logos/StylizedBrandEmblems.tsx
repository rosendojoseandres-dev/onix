import React from 'react';

type EmblemStyle =
  | 'serif-luxury'
  | 'bold-sans'
  | 'italic-script'
  | 'framed-plaque'
  | 'oval-badge'
  | 'minimal-tracked'
  | 'varsity'
  | 'monogram-crest';

type MotifType =
  | 'crown'
  | 'diamond'
  | 'flame'
  | 'leaf'
  | 'sail'
  | 'mountain'
  | 'wave'
  | 'star'
  | 'heart'
  | 'plane'
  | 'wine'
  | 'golf'
  | 'shield'
  | 'paw';

interface BrandEmblemSpec {
  primary: string;
  secondary?: string;
  color: string;
  accent?: string;
  badgeFill?: string;
  style: EmblemStyle;
  motif?: MotifType;
}

function renderMotif(motif: MotifType, color: string): React.ReactElement {
  switch (motif) {
    case 'crown':
      return <path fill={color} d="M63 11.5 65.5 6l4.5 3.8L70 5.5 70 5.5l0 0 0 0M61 12h18l-1.5-6.2-4.3 3.4L70 5l-3.2 4.2-4.3-3.4L61 12z" />;
    case 'diamond':
      return <path stroke={color} strokeWidth="1.5" fill="none" d="M65 5.5h10l3 3.5-8 7.5-8-7.5 3-3.5z" />;
    case 'flame':
      return <path fill={color} d="M70 4c2.8 3.2 4.2 5.6 3.2 8.2-.6 1.6-2 2.5-3.2 2.5s-2.6-.9-3.2-2.5C65.8 9.6 67.2 7.2 70 4z" />;
    case 'leaf':
      return <path stroke={color} strokeWidth="1.6" strokeLinecap="round" fill="none" d="M63 12.5c3.5-5 8.5-6.5 14-5.5-2 4.5-6 6.8-14 5.5zm0 0 6-2.5" />;
    case 'sail':
      return <path fill={color} d="M70 3.5v10.5h-6.5L70 3.5zm1.5 1.8 5.2 8.7h-5.2V5.3z" />;
    case 'mountain':
      return <path stroke={color} strokeWidth="1.7" strokeLinejoin="round" fill="none" d="M59 13.5 66.5 5l4.2 5 3.3-3.5 6 7H59z" />;
    case 'wave':
      return <path stroke={color} strokeWidth="1.7" strokeLinecap="round" fill="none" d="M58 10.5c3-2.5 6-2.5 9 0s6 2.5 9 0 4-1.5 6 0" />;
    case 'star':
      return <path fill={color} d="m70 3.8 1.8 3.7 4.1.6-3 2.9.7 4.1-3.6-1.9-3.6 1.9.7-4.1-3-2.9 4.1-.6L70 3.8z" />;
    case 'heart':
      return <path fill={color} d="M70 14.5s-5.5-3.3-5.5-6.7c0-1.7 1.4-3 3.1-3 1 0 1.9.5 2.4 1.3.5-.8 1.4-1.3 2.4-1.3 1.7 0 3.1 1.3 3.1 3 0 3.4-5.5 6.7-5.5 6.7z" />;
    case 'plane':
      return <path fill={color} d="M62 11.2 77.5 6l-2.2 7.8-4.3-2-3.2 2.4v-2.6L62 11.2z" />;
    case 'wine':
      return <path stroke={color} strokeWidth="1.5" strokeLinecap="round" fill="none" d="M66.5 4.5h7l-.8 4.2a3 3 0 0 1-5.4 0l-.8-4.2zM70 11v3.5m-2.5 0h5" />;
    case 'golf':
      return <path stroke={color} strokeWidth="1.5" strokeLinecap="round" fill="none" d="M68 14V4.5l7 2.6-7 2.5M65 14h6" />;
    case 'shield':
      return <path stroke={color} strokeWidth="1.6" fill="none" d="M64.5 4.5h11v4.8c0 3-2.4 5.2-5.5 6.2-3.1-1-5.5-3.2-5.5-6.2V4.5z" />;
    case 'paw':
      return (
        <g fill={color}>
          <circle cx="66" cy="7.5" r="1.3" />
          <circle cx="68.8" cy="5.8" r="1.3" />
          <circle cx="71.6" cy="5.8" r="1.3" />
          <circle cx="74.2" cy="7.5" r="1.3" />
          <ellipse cx="70.1" cy="11.2" rx="3" ry="2.3" />
        </g>
      );
  }
}

/**
 * Custom multi-path horizontal brand SVGs for famous wide logos.
 */
function renderBespokeWideSvg(cardId: string, className: string): React.ReactElement | null {
  switch (cardId) {
    case 'ikea':
      return (
        <svg viewBox="0 0 140 54" fill="none" className={className} aria-hidden="true">
          <rect x="8" y="7" width="124" height="40" rx="4" fill="#0058A3" />
          <ellipse cx="70" cy="27" rx="57" ry="17" fill="#FFDA1A" />
          <text
            x="70"
            y="34"
            textAnchor="middle"
            fill="#0058A3"
            fontSize="22"
            fontWeight="900"
            letterSpacing="1.5"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            IKEA
          </text>
        </svg>
      );

    case 'hm':
      return (
        <svg viewBox="0 0 140 54" fill="none" className={className} aria-hidden="true">
          <path
            d="M28 43 39 11m8 32L58 11M31 27h21M86 43l9-32 8 22 10-22 3 32"
            stroke="#E50010"
            strokeWidth="5.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text
            x="71"
            y="34"
            textAnchor="middle"
            fill="#E50010"
            fontSize="18"
            fontStyle="italic"
            fontWeight="800"
            fontFamily="Georgia, serif"
          >
            &amp;
          </text>
        </svg>
      );

    case 'burger-king':
      return (
        <svg viewBox="0 0 140 54" fill="none" className={className} aria-hidden="true">
          <path d="M40 16c0-6.5 13-11 30-11s30 4.5 30 11H40z" fill="#F58025" />
          <text
            x="70"
            y="26.5"
            textAnchor="middle"
            fill="#D62300"
            fontSize="12.5"
            fontWeight="900"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            BURGER
          </text>
          <text
            x="70"
            y="38"
            textAnchor="middle"
            fill="#D62300"
            fontSize="13.5"
            fontWeight="900"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            KING
          </text>
          <path d="M40 41c0 5.5 13 9 30 9s30-3.5 30-9H40z" fill="#F58025" />
        </svg>
      );

    case 'dairy-queen':
      return (
        <svg viewBox="0 0 140 54" fill="none" className={className} aria-hidden="true">
          <path
            d="M18 27C28 11 47 7 70 7s42 4 52 20c-10 16-29 20-52 20S28 43 18 27z"
            fill="#EE2737"
            stroke="#FFFFFF"
            strokeWidth="2.5"
          />
          <text
            x="70"
            y="34.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="23"
            fontWeight="900"
            fontStyle="italic"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            DQ
          </text>
        </svg>
      );

    case 'gamestop':
      return (
        <svg viewBox="0 0 140 54" fill="none" className={className} aria-hidden="true">
          <text
            x="70"
            y="33"
            textAnchor="middle"
            fontSize="21"
            fontWeight="900"
            letterSpacing="-0.5"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            <tspan fill="#FFFFFF">Game</tspan>
            <tspan fill="#E31837">Stop</tspan>
          </text>
        </svg>
      );

    case 'subway':
      return (
        <svg viewBox="0 0 140 54" fill="none" className={className} aria-hidden="true">
          <text
            x="70"
            y="34"
            textAnchor="middle"
            fontSize="22"
            fontWeight="900"
            fontStyle="italic"
            letterSpacing="0.5"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            <tspan fill="#FFC600">SUB</tspan>
            <tspan fill="#FFFFFF">WAY</tspan>
          </text>
        </svg>
      );

    case 'pizza-hut':
      return (
        <svg viewBox="0 0 140 54" fill="none" className={className} aria-hidden="true">
          <path fill="#FFFFFF" d="M24 22 52 9h36l28 13H24zm20-11h52l-5-4H49l-5 4z" />
          <text
            x="70"
            y="40"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="19"
            fontWeight="800"
            fontStyle="italic"
            fontFamily="Georgia, serif"
          >
            Pizza Hut
          </text>
        </svg>
      );

    case 'ihop':
      return (
        <svg viewBox="0 0 140 54" fill="none" className={className} aria-hidden="true">
          <text
            x="70"
            y="30"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="25"
            fontWeight="900"
            letterSpacing="1"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            IHOP
          </text>
          <path
            d="M44 35c10 9 42 9 52 0"
            stroke="#FF3B4E"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'ray-ban':
      return (
        <svg viewBox="0 0 140 54" fill="none" className={className} aria-hidden="true">
          <g transform="rotate(-6 70 27)">
            <rect x="24" y="8" width="92" height="38" rx="4" fill="#E31837" />
            <text
              x="70"
              y="33"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="20"
              fontStyle="italic"
              fontWeight="800"
              fontFamily="Georgia, serif"
            >
              Ray-Ban
            </text>
          </g>
        </svg>
      );

    case 'home-depot':
      return (
        <svg viewBox="0 0 140 54" fill="none" className={className} aria-hidden="true">
          <rect x="20" y="6" width="100" height="42" rx="3" stroke="#FFFFFF" strokeWidth="2.6" />
          <text
            x="70"
            y="24"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="11.5"
            fontWeight="900"
            letterSpacing="1.2"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            THE HOME
          </text>
          <text
            x="70"
            y="40"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="15.5"
            fontWeight="900"
            letterSpacing="1.5"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            DEPOT
          </text>
        </svg>
      );

    case 'lowes':
      return (
        <svg viewBox="0 0 140 54" fill="none" className={className} aria-hidden="true">
          <path
            d="M22 23 70 8l48 15v21H22V23z"
            fill="#004990"
          />
          <text
            x="70"
            y="38"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="18.5"
            fontWeight="900"
            letterSpacing="1"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            LOWE&apos;S
          </text>
        </svg>
      );

    case 'chipotle':
      return (
        <svg viewBox="0 0 140 54" fill="none" className={className} aria-hidden="true">
          <rect x="18" y="12" width="104" height="30" rx="15" fill="#8C1D18" />
          <text
            x="70"
            y="32"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="14.5"
            fontWeight="800"
            letterSpacing="2.2"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            CHIPOTLE
          </text>
        </svg>
      );

    case 'krispy-kreme':
      return (
        <svg viewBox="0 0 140 54" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 14 70 19l54-5-6 26-48-5-48 5-6-26z"
            fill="#FFFFFF"
            stroke="#00704A"
            strokeWidth="2.8"
          />
          <text
            x="70"
            y="32"
            textAnchor="middle"
            fill="#D31145"
            fontSize="14.5"
            fontStyle="italic"
            fontWeight="800"
            fontFamily="Georgia, serif"
          >
            Krispy Kreme
          </text>
        </svg>
      );

    case 'MLB':
    case 'mlb-shop':
      return (
        <svg viewBox="0 0 140 54" fill="none" className={className} aria-hidden="true">
          <rect x="18" y="13" width="38" height="28" rx="4" fill="#FFFFFF" />
          <rect x="20" y="15" width="16" height="24" rx="2" fill="#002D72" />
          <rect x="38" y="15" width="16" height="24" rx="2" fill="#D50032" />
          <circle cx="26" cy="31" r="2.2" fill="#FFFFFF" />
          <text
            x="92"
            y="34"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="21"
            fontWeight="900"
            letterSpacing="1"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            MLB
          </text>
        </svg>
      );

    case 'nba-store':
      return (
        <svg viewBox="0 0 140 54" fill="none" className={className} aria-hidden="true">
          <rect x="22" y="11" width="18" height="32" rx="3" fill="#FFFFFF" />
          <rect x="23.5" y="12.5" width="7" height="29" rx="1.5" fill="#1D428A" />
          <rect x="31.5" y="12.5" width="7" height="29" rx="1.5" fill="#C8102E" />
          <circle cx="34.5" cy="26" r="2" fill="#FFFFFF" />
          <text
            x="84"
            y="34"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="21"
            fontWeight="900"
            letterSpacing="0.8"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            NBA
          </text>
        </svg>
      );

    case 'nfl-shop':
      return (
        <svg viewBox="0 0 140 54" fill="none" className={className} aria-hidden="true">
          <path d="M24 12h24v18c0 8-12 13-12 13S24 38 24 30V12z" fill="#FFFFFF" />
          <path d="M26 14h20v8H26v-8z" fill="#013369" />
          <text
            x="36"
            y="34"
            textAnchor="middle"
            fill="#D50A0A"
            fontSize="10"
            fontWeight="900"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            NFL
          </text>
          <text
            x="90"
            y="34"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="20"
            fontWeight="900"
            letterSpacing="1"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            SHOP
          </text>
        </svg>
      );

    case 'nhl-shop':
      return (
        <svg viewBox="0 0 140 54" fill="none" className={className} aria-hidden="true">
          <path
            d="M24 12h24v18c0 8-12 13-12 13S24 38 24 30V12z"
            fill="#111111"
            stroke="#D1D5DB"
            strokeWidth="2.2"
          />
          <text
            x="36"
            y="31"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="9.5"
            fontWeight="900"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            NHL
          </text>
          <text
            x="90"
            y="34"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="20"
            fontWeight="900"
            letterSpacing="1"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            SHOP
          </text>
        </svg>
      );

    case 'best-buy':
      return (
        <svg viewBox="0 0 140 54" fill="none" className={className} aria-hidden="true">
          <path
            d="M36 9h76a4 4 0 0 1 4 4v28a4 4 0 0 1-4 4H36L22 27 36 9z"
            fill="#FFF200"
          />
          <circle cx="31.5" cy="27" r="2.6" fill="#0046BE" />
          <text
            x="75"
            y="25.5"
            textAnchor="middle"
            fill="#0A0A0E"
            fontSize="14.5"
            fontWeight="900"
            letterSpacing="0.4"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            BEST
          </text>
          <text
            x="75"
            y="39.5"
            textAnchor="middle"
            fill="#0A0A0E"
            fontSize="15.5"
            fontWeight="900"
            letterSpacing="0.6"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            BUY
          </text>
        </svg>
      );

    case 'uber-eats':
      return (
        <svg viewBox="0 0 140 54" fill="none" className={className} aria-hidden="true">
          <text
            x="70"
            y="24"
            textAnchor="middle"
            fill="#06120B"
            fontSize="19"
            fontWeight="700"
            letterSpacing="-0.3"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            Uber
          </text>
          <text
            x="70"
            y="43"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="20"
            fontWeight="800"
            letterSpacing="-0.3"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            Eats
          </text>
        </svg>
      );

    case 'one4all-ultimate':
      return (
        <svg viewBox="0 0 140 54" fill="none" className={className} aria-hidden="true">
          <text
            x="34"
            y="33"
            textAnchor="middle"
            fill="#111827"
            fontSize="18.5"
            fontWeight="800"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            One
          </text>
          <circle cx="69" cy="27" r="12.5" fill="#E11D48" />
          <text
            x="69"
            y="33"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="16.5"
            fontWeight="900"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            4
          </text>
          <text
            x="99"
            y="33"
            textAnchor="middle"
            fill="#111827"
            fontSize="18.5"
            fontWeight="800"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            all
          </text>
        </svg>
      );

    case 'carnival-cruise':
      return (
        <svg viewBox="0 0 140 54" fill="none" className={className} aria-hidden="true">
          <path
            fill="#E31837"
            d="M14 16c6 0 10.5 3.5 13 8.5 2.5-5 7-8.5 13-8.5-2 6-5.5 10-9.5 12.2L33 38H21l2.5-9.8C19.5 26 16 22 14 16z"
          />
          <path fill="#FFFFFF" d="M22.5 28h9L33 38H21l1.5-10z" fillOpacity="0.9" />
          <text
            x="87"
            y="34"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="19.5"
            fontWeight="800"
            letterSpacing="0.2"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            Carnival
          </text>
        </svg>
      );

    case 'lego':
      return (
        <svg viewBox="0 0 140 54" fill="none" className={className} aria-hidden="true">
          <text
            x="70"
            y="36"
            textAnchor="middle"
            fill="#FFCF00"
            stroke="#FFCF00"
            strokeWidth="8.5"
            strokeLinejoin="round"
            fontSize="27"
            fontWeight="900"
            fontStyle="italic"
            letterSpacing="1"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            LEGO
          </text>
          <text
            x="70"
            y="36"
            textAnchor="middle"
            fill="#FFFFFF"
            stroke="#111111"
            strokeWidth="4.2"
            strokeLinejoin="round"
            style={{ paintOrder: 'stroke fill' }}
            fontSize="27"
            fontWeight="900"
            fontStyle="italic"
            letterSpacing="1"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            LEGO
          </text>
        </svg>
      );

    case 'delta-air-lines':
      return (
        <svg viewBox="0 0 140 54" fill="none" className={className} aria-hidden="true">
          <path fill="#E3132C" d="M26 14 13 37h13V14z" />
          <path fill="#9E0B1C" d="M26 14v23h13L26 14z" />
          <path fill="#001D3D" d="M26 26.5 18.5 37h15L26 26.5z" />
          <text
            x="86"
            y="33.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="20"
            fontWeight="800"
            letterSpacing="2.8"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            DELTA
          </text>
        </svg>
      );

    case 'bass-pro-shops':
      return (
        <svg viewBox="0 0 140 54" fill="none" className={className} aria-hidden="true">
          <ellipse cx="70" cy="27" rx="56" ry="20" fill="#FFD100" stroke="#B45309" strokeWidth="1.6" />
          <text
            x="70"
            y="24.5"
            textAnchor="middle"
            fill="#C8102E"
            fontSize="14.5"
            fontWeight="900"
            fontStyle="italic"
            fontFamily="Georgia, serif"
          >
            Bass Pro
          </text>
          <text
            x="70"
            y="37"
            textAnchor="middle"
            fill="#14532D"
            fontSize="10"
            fontWeight="900"
            letterSpacing="2.2"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            SHOPS
          </text>
        </svg>
      );

    case 'untuckit':
      return (
        <svg viewBox="0 0 140 54" fill="none" className={className} aria-hidden="true">
          <text
            x="66"
            y="33"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="17"
            fontWeight="800"
            letterSpacing="1"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            UNTUCKit
          </text>
          <path fill="#E31837" d="M114 23h10l-10 11V23z" />
        </svg>
      );

    default:
      return null;
  }
}

const EMBLEM_SPECS: Record<string, BrandEmblemSpec> = {
  'abercrombie-fitch': { primary: 'A & F', secondary: 'EST. 1892', color: '#F4F4F4', style: 'serif-luxury' },
  'academy-sports': { primary: 'Academy', secondary: 'SPORTS+OUTDOORS', color: '#FFFFFF', style: 'bold-sans' },
  'ace-hardware': { primary: 'ACE', secondary: 'HARDWARE', color: '#FFFFFF', style: 'varsity' },
  aerie: { primary: 'aerie', color: '#FFFFFF', style: 'italic-script' },
  aeropostale: { primary: 'AÉROPOSTALE', color: '#FFFFFF', style: 'minimal-tracked' },
  'alamo-drafthouse': { primary: 'ALAMO', secondary: 'DRAFTHOUSE', color: '#FDE68A', accent: '#F59E0B', style: 'framed-plaque', motif: 'star' },
  'amc-theatres': { primary: 'amc', secondary: 'THEATRES', color: '#FFFFFF', style: 'oval-badge' },
  'american-eagle': { primary: 'AMERICAN', secondary: 'EAGLE', color: '#F4F4F4', style: 'minimal-tracked', motif: 'plane' },
  'aquarium-restaurants': { primary: 'AQUARIUM', secondary: 'ADVENTURE', color: '#FFFFFF', accent: '#38BDF8', style: 'bold-sans', motif: 'wave' },
  athleta: { primary: 'ATHLETA', color: '#FFFFFF', style: 'minimal-tracked', motif: 'star' },
  autozone: { primary: 'AutoZone', color: '#FFFFFF', style: 'varsity' },
  'babins-seafood': { primary: "Babin's", secondary: 'SEAFOOD HOUSE', color: '#1D3557', accent: '#B45309', style: 'oval-badge' },
  'baby-gap': { primary: 'babyGAP', color: '#1E3A5F', style: 'serif-luxury' },
  babylist: { primary: 'babylist', color: '#FFFFFF', accent: '#FF6B8B', style: 'bold-sans', motif: 'heart' },
  'baja-fresh': { primary: 'BAJA FRESH', secondary: 'MEXICAN GRILL', color: '#FFFFFF', accent: '#22C55E', style: 'framed-plaque', motif: 'flame' },
  'banana-republic': { primary: 'BANANA', secondary: 'REPUBLIC', color: '#F3E8D2', style: 'serif-luxury' },
  'barnes-noble': { primary: 'BARNES', secondary: '& NOBLE', color: '#FFFFFF', style: 'serif-luxury' },
  'bath-body-works': { primary: 'Bath & Body', secondary: 'WORKS', color: '#FFFFFF', style: 'serif-luxury' },
  belk: { primary: 'belk', color: '#005596', accent: '#005596', style: 'bold-sans', motif: 'leaf' },
  'black-angus': { primary: 'BLACK ANGUS', secondary: 'STEAKHOUSE', color: '#FDE68A', accent: '#F59E0B', style: 'framed-plaque', motif: 'flame' },
  blimpie: { primary: 'BLIMPIE', secondary: 'AMERICA’S SUB SHOP', color: '#FFFFFF', style: 'oval-badge' },
  'bloomin-brands': { primary: "BLOOMIN'", secondary: 'BRANDS', color: '#FDE68A', style: 'framed-plaque' },
  bloomingdales: { primary: "bloomingdale's", color: '#FFFFFF', style: 'minimal-tracked' },
  'bob-evans': { primary: 'Bob Evans', secondary: 'FARMHOUSE', color: '#FFFFFF', style: 'italic-script' },
  boscovs: { primary: "Boscov's", color: '#004B8D', style: 'italic-script' },
  'brenners-steakhouse': { primary: "Brenner's", secondary: 'STEAKHOUSE', color: '#F5E6D3', style: 'italic-script' },
  britbox: { primary: 'britbox', color: '#FFFFFF', accent: '#00D1FF', style: 'bold-sans' },
  'bubba-gump': { primary: 'BUBBA GUMP', secondary: 'SHRIMP CO.', color: '#FFFFFF', accent: '#EF4444', style: 'oval-badge', motif: 'wave' },
  'bubbas-33': { primary: "Bubba's 33", color: '#FFFFFF', accent: '#EF4444', style: 'varsity' },
  'cadillac-bar': { primary: 'CADILLAC', secondary: 'BAR', color: '#FFFFFF', style: 'framed-plaque' },
  'cafe-rio': { primary: 'Cafe Rio', secondary: 'MEXICAN GRILL', color: '#FFF8EB', style: 'italic-script' },
  candlelight: { primary: 'Candlelight', secondary: 'CONCERTS', color: '#FDE68A', accent: '#FBBF24', style: 'serif-luxury', motif: 'flame' },
  carrabbas: { primary: "CARRABBA'S", secondary: 'ITALIAN GRILL', color: '#FFFFFF', accent: '#EF4444', style: 'serif-luxury', motif: 'leaf' },
  carters: { primary: "carter's", color: '#FFFFFF', style: 'italic-script' },
  carvel: { primary: 'CARVEL', color: '#FFFFFF', style: 'varsity' },
  'chart-house': { primary: 'CH', secondary: 'CHART HOUSE', color: '#E2E8F0', style: 'monogram-crest', motif: 'wave' },
  cheddars: { primary: "Cheddar's", secondary: 'SCRATCH KITCHEN', color: '#FFFFFF', accent: '#FBBF24', style: 'serif-luxury' },
  chewy: { primary: 'chewy', color: '#FFFFFF', style: 'bold-sans' },
  chubbies: { primary: 'chubbies', color: '#008C9E', accent: '#F43F5E', style: 'bold-sans', motif: 'wave' },
  chuys: { primary: "Chuy's", secondary: 'TEX-MEX', color: '#006E7F', badgeFill: '#FFE600', style: 'oval-badge' },
  cinemark: { primary: 'CINEMARK', color: '#FFFFFF', style: 'varsity' },
  cinnabon: { primary: 'CINNABON', color: '#FFFFFF', accent: '#1E3A8A', style: 'oval-badge' },
  'cold-stone': { primary: 'COLD STONE', secondary: 'CREAMERY', color: '#FDE68A', style: 'oval-badge' },
  'collars-co': { primary: 'Collars & Co.', color: '#FFFFFF', style: 'serif-luxury', motif: 'shield' },
  'cotton-on': { primary: 'COTTON:ON', color: '#FFFFFF', style: 'minimal-tracked' },
  'cotton-on-body': { primary: ':BODY', secondary: 'COTTON ON', color: '#FFFFFF', style: 'minimal-tracked' },
  'cotton-on-group': { primary: 'COTTON:ON', secondary: 'GROUP', color: '#FFFFFF', style: 'minimal-tracked' },
  'cotton-on-kids': { primary: 'KIDS', secondary: 'COTTON ON', color: '#FFFFFF', style: 'bold-sans' },
  'cracker-barrel': { primary: 'Cracker Barrel', secondary: 'OLD COUNTRY STORE', color: '#5C3317', accent: '#92400E', style: 'oval-badge' },
  crumbl: { primary: 'crumbl', color: '#111111', style: 'bold-sans' },
  darden: { primary: 'DARDEN', secondary: 'RESTAURANTS', color: '#FFFFFF', accent: '#FDE68A', style: 'framed-plaque' },
  'dave-busters': { primary: 'DAVE &', secondary: "BUSTER'S", color: '#FFFFFF', accent: '#1D4ED8', style: 'varsity' },
  'del-friscos': { primary: "Del Frisco's", secondary: 'DOUBLE EAGLE', color: '#F4F4F4', accent: '#D4AF37', style: 'italic-script', motif: 'star' },
  'el-pollo-loco': { primary: 'El Pollo Loco', color: '#1A1A1A', accent: '#C8102E', style: 'italic-script', motif: 'flame' },
  etsy: { primary: 'Etsy', color: '#FFFFFF', style: 'serif-luxury' },
  'famous-daves': { primary: "Famous Dave's", secondary: 'LEGENDARY PIT BAR-B-QUE', color: '#FFFFFF', accent: '#EF4444', style: 'oval-badge', motif: 'flame' },
  fever: { primary: 'fever', color: '#FFFFFF', accent: '#EC4899', style: 'bold-sans' },
  'firehouse-subs': { primary: 'FIREHOUSE', secondary: 'SUBS', color: '#C8102E', style: 'oval-badge' },
  'five-guys': { primary: 'FIVE GUYS', color: '#FFFFFF', style: 'varsity' },
  flemings: { primary: "Fleming's", secondary: 'PRIME STEAKHOUSE', color: '#F4F4F4', style: 'italic-script', motif: 'diamond' },
  gap: { primary: 'GAP', color: '#FFFFFF', style: 'serif-luxury' },
  'gap-options': { primary: 'GAP OPTIONS', secondary: 'MULTI-BRAND', color: '#FFFFFF', style: 'framed-plaque' },
  gatorade: { primary: 'GATORADE', color: '#FFFFFF', style: 'varsity' },
  'global-hotel-card': { primary: 'global hotel', secondary: 'POWERED BY EXPEDIA', color: '#FFFFFF', accent: '#FDE047', style: 'bold-sans', motif: 'plane' },
  gnc: { primary: 'GNC', secondary: 'LIVE WELL', color: '#FFFFFF', style: 'varsity' },
  'golden-nugget': { primary: 'GOLDEN NUGGET', color: '#B4881D', accent: '#D4AF37', style: 'serif-luxury', motif: 'crown' },
  golfnow: { primary: 'GOLFNOW', color: '#FFFFFF', style: 'varsity', motif: 'golf' },
  'granite-city': { primary: 'GRANITE CITY', secondary: 'BREWERY', color: '#FDE68A', style: 'oval-badge' },
  grotto: { primary: 'Grotto', secondary: 'RISTORANTE', color: '#FDE8E8', style: 'italic-script' },
  'grown-brilliance': { primary: 'GROWN', secondary: 'BRILLIANCE', color: '#1F2937', accent: '#6B7280', style: 'minimal-tracked', motif: 'diamond' },
  grubhub: { primary: 'GRUBHUB', color: '#FFFFFF', style: 'varsity' },
  'hanna-andersson': { primary: 'hanna Andersson', color: '#FFFFFF', style: 'italic-script' },
  homegoods: { primary: 'HomeGoods', color: '#FFFFFF', style: 'italic-script' },
  hopcat: { primary: 'HOPCAT', secondary: 'CRAFT BAR', color: '#18181B', style: 'framed-plaque', motif: 'crown' },
  jaggers: { primary: 'JAGGERS', color: '#FFFFFF', style: 'varsity' },
  jamba: { primary: 'jamba', color: '#FFFFFF', accent: '#FBBF24', style: 'bold-sans', motif: 'leaf' },
  jcpenney: { primary: 'JCPenney', color: '#FFFFFF', style: 'bold-sans' },
  'jersey-mikes': { primary: "Jersey Mike's", secondary: 'SUBS', color: '#FFFFFF', accent: '#EF4444', style: 'oval-badge' },
  'joes-crab-shack': { primary: "JOE'S", secondary: 'CRAB SHACK', color: '#C8102E', style: 'framed-plaque' },
  jtv: { primary: 'jtv', secondary: 'JEWELRY LOVE', color: '#0072BC', accent: '#0284C7', style: 'bold-sans', motif: 'diamond' },
  'kay-jewelers': { primary: 'K A Y', secondary: 'JEWELERS', color: '#F5E6CC', accent: '#EAB308', style: 'serif-luxury', motif: 'diamond' },
  'kendra-scott': { primary: 'KENDRA SCOTT', color: '#1F2937', accent: '#B4881D', style: 'minimal-tracked', motif: 'diamond' },
  kfc: { primary: 'KFC', color: '#FFFFFF', style: 'varsity' },
  kohls: { primary: "KOHL'S", color: '#5C0632', style: 'varsity' },
  landrys: { primary: "LANDRY'S", secondary: 'SELECT RESTAURANTS', color: '#FFFFFF', style: 'framed-plaque', motif: 'star' },
  'lane-bryant': { primary: 'LANE BRYANT', color: '#FFFFFF', style: 'minimal-tracked' },
  'lazy-dog': { primary: 'LAZY DOG', secondary: 'RESTAURANT & BAR', color: '#FEF3C7', style: 'framed-plaque', motif: 'paw' },
  lulus: { primary: 'Lulus', color: '#FFFFFF', style: 'italic-script' },
  lyft: { primary: 'lyft', color: '#FF00BF', style: 'bold-sans' },
  'main-event': { primary: 'MAIN EVENT', color: '#FFFFFF', accent: '#EC4899', style: 'varsity', motif: 'star' },
  marshalls: { primary: 'Marshalls', color: '#0047AB', style: 'serif-luxury' },
  'mcalisters-deli': { primary: "McALISTER'S", secondary: 'DELI', color: '#FFFBEB', style: 'framed-plaque' },
  'mccormick-schmicks': { primary: 'M & S', secondary: 'SEAFOOD & STEAKS', color: '#FDE68A', style: 'serif-luxury' },
  michaels: { primary: 'Michaels', color: '#FFFFFF', style: 'italic-script' },
  'moes-southwest': { primary: "MOE'S", secondary: 'SOUTHWEST GRILL', color: '#FFFBEB', accent: '#F97316', style: 'oval-badge' },
  mortons: { primary: "MORTON'S", secondary: 'THE STEAKHOUSE', color: '#F4F4F4', style: 'serif-luxury' },
  nautica: { primary: 'NAUTICA', color: '#FFFFFF', style: 'minimal-tracked', motif: 'sail' },
  nordstrom: { primary: 'NORDSTROM', color: '#111111', style: 'minimal-tracked' },
  'nordstrom-rack': { primary: 'NORDSTROM', secondary: 'rack', color: '#0077B5', style: 'bold-sans' },
  oceanaire: { primary: 'THE OCEANAIRE', secondary: 'SEAFOOD ROOM', color: '#E2E8F0', style: 'minimal-tracked', motif: 'wave' },
  'office-depot': { primary: 'Office DEPOT', secondary: 'OfficeMax', color: '#E31837', style: 'bold-sans' },
  'old-navy': { primary: 'OLD NAVY', color: '#FFFFFF', style: 'varsity' },
  'olive-garden': { primary: 'Olive Garden', secondary: 'ITALIAN KITCHEN', color: '#3F5E1D', accent: '#65A30D', style: 'italic-script', motif: 'leaf' },
  'oura-ring': { primary: 'ŌURA', color: '#FFFFFF', style: 'minimal-tracked' },
  'outback-steakhouse': { primary: 'OUTBACK', secondary: 'STEAKHOUSE', color: '#FEF3C7', accent: '#F59E0B', style: 'varsity', motif: 'mountain' },
  outdoorsy: { primary: 'Outdoorsy', color: '#FFFFFF', style: 'italic-script', motif: 'mountain' },
  pacsun: { primary: 'PACSUN', color: '#FFFFFF', accent: '#FBBF24', style: 'minimal-tracked' },
  pandora: { primary: 'PANDORA', color: '#111111', accent: '#111111', style: 'minimal-tracked', motif: 'crown' },
  'panera-bread': { primary: 'Panera', secondary: 'BREAD', color: '#FEF3C7', style: 'italic-script', motif: 'leaf' },
  'papa-murphys': { primary: "PAPA MURPHY'S", secondary: 'TAKE ‘N’ BAKE PIZZA', color: '#FFFFFF', style: 'oval-badge' },
  pappas: { primary: 'PAPPAS', secondary: 'RESTAURANTS', color: '#FFFFFF', style: 'serif-luxury' },
  petsmart: { primary: 'PETSMART', color: '#FFFFFF', accent: '#60A5FA', style: 'varsity', motif: 'paw' },
  'pf-changs': { primary: "P.F. CHANG'S", color: '#F4F4F4', accent: '#EF4444', style: 'serif-luxury' },
  'pga-tour-superstore': { primary: 'PGA TOUR', secondary: 'SUPERSTORE', color: '#FFFFFF', accent: '#60A5FA', style: 'bold-sans', motif: 'golf' },
  pinkberry: { primary: 'pinkberry', color: '#7CB342', accent: '#EC008C', style: 'bold-sans', motif: 'leaf' },
  qdoba: { primary: 'QDOBA', secondary: 'MEXICAN EATS', color: '#FFFFFF', style: 'varsity' },
  quince: { primary: 'Quince', color: '#F4F4F4', style: 'serif-luxury' },
  'rainforest-cafe': { primary: 'Rainforest', secondary: 'CAFE', color: '#BBF7D0', accent: '#4ADE80', style: 'italic-script', motif: 'leaf' },
  'red-lobster': { primary: 'RED LOBSTER', color: '#FFFFFF', accent: '#EF4444', style: 'serif-luxury', motif: 'wave' },
  'red-robin': { primary: 'Red Robin', secondary: 'GOURMET BURGERS', color: '#FFFFFF', accent: '#FACC15', style: 'oval-badge' },
  rei: { primary: 'REI', secondary: 'co-op', color: '#FFFFFF', style: 'varsity', motif: 'mountain' },
  'rent-the-runway': { primary: 'RTR', secondary: 'RENT THE RUNWAY', color: '#FFFFFF', style: 'framed-plaque' },
  rubios: { primary: "rubio's", secondary: 'COASTAL GRILL', color: '#007A87', accent: '#65A30D', style: 'italic-script', motif: 'wave' },
  'ruths-chris': { primary: "RUTH'S CHRIS", secondary: 'STEAK HOUSE', color: '#FFFFFF', style: 'oval-badge' },
  saltgrass: { primary: 'SALTGRASS', secondary: 'STEAK HOUSE', color: '#FEF3C7', accent: '#F59E0B', style: 'framed-plaque', motif: 'star' },
  scheels: { primary: 'SCHEELS', color: '#D3112B', style: 'varsity' },
  schlotzskys: { primary: "Schlotzsky's", color: '#FFFFFF', style: 'italic-script' },
  'seasons-52': { primary: 'Seasons 52', secondary: 'FRESH GRILL · WINE BAR', color: '#3F6212', accent: '#65A30D', style: 'italic-script', motif: 'wine' },
  sephora: { primary: 'SEPHORA', color: '#FFFFFF', style: 'minimal-tracked', motif: 'flame' },
  'sling-tv': { primary: 'sling', color: '#00A8E1', style: 'bold-sans' },
  'smoothie-king': { primary: 'SMOOTHIE KING', color: '#C8102E', accent: '#C8102E', style: 'varsity', motif: 'crown' },
  spafinder: { primary: 'SPAFINDER', color: '#FFFFFF', style: 'minimal-tracked', motif: 'leaf' },
  'sunglass-hut': { primary: 'sunglass hut', color: '#111111', style: 'minimal-tracked' },
  sweetfrog: { primary: 'sweetFrog', color: '#FFFFFF', accent: '#A3E635', style: 'bold-sans' },
  'tj-maxx': { primary: 'T·J·maxx', color: '#FFFFFF', style: 'bold-sans' },
  'tjx-brands': { primary: 'TJX', secondary: 'MAXX · MARSHALLS · HOMEGOODS', color: '#C8102E', style: 'framed-plaque' },
  tacotime: { primary: 'TacoTime', color: '#FEF3C7', accent: '#F97316', style: 'oval-badge' },
  'texas-roadhouse': { primary: 'TEXAS', secondary: 'ROADHOUSE', color: '#FACC15', accent: '#EF4444', style: 'framed-plaque', motif: 'star' },
  'cheesecake-factory': { primary: 'Cheesecake', secondary: 'FACTORY', color: '#7A2021', style: 'italic-script' },
  thirdlove: { primary: 'ThirdLove', color: '#FFFFFF', style: 'serif-luxury' },
  thredup: { primary: 'THREDUP', color: '#0F172A', style: 'minimal-tracked' },
  tillys: { primary: 'TILLYS', color: '#FACC15', style: 'varsity', motif: 'star' },
  'tim-hortons': { primary: 'Tim Hortons', color: '#FFFFFF', style: 'italic-script' },
  'tommy-john': { primary: 'Tommy John', color: '#FFFFFF', style: 'bold-sans' },
  topgolf: { primary: 'TOPGOLF', color: '#FFFFFF', accent: '#86EFAC', style: 'framed-plaque', motif: 'golf' },
  'total-wine': { primary: 'Total Wine', secondary: '& MORE', color: '#FFFFFF', style: 'serif-luxury', motif: 'wine' },
  'tractor-supply': { primary: 'TSC', secondary: 'TRACTOR SUPPLY', color: '#D3112B', style: 'framed-plaque' },
  tripgift: { primary: 'tripgift', secondary: 'TRAVEL EVERYTHING', color: '#FFFFFF', accent: '#F87171', style: 'bold-sans', motif: 'plane' },
  'true-classic': { primary: 'TRUE CLASSIC', color: '#FFFFFF', style: 'minimal-tracked' },
  'ulta-beauty': { primary: 'ULTA', secondary: 'B E A U T Y', color: '#FFFFFF', style: 'minimal-tracked' },
  'vic-anthonys': { primary: "Vic & Anthony's", secondary: 'STEAKHOUSE', color: '#E2E8F0', style: 'italic-script' },
  'victorias-secret': { primary: 'VS', secondary: "VICTORIA'S SECRET", color: '#1A1A1A', style: 'serif-luxury' },
  'victorias-secret-pink': { primary: 'PINK', color: '#FFFFFF', style: 'varsity' },
  'village-inn': { primary: 'VILLAGE INN', color: '#FFFFFF', style: 'framed-plaque' },
  'virgin-experience': { primary: 'Virgin', secondary: 'EXPERIENCE GIFTS', color: '#FFFFFF', style: 'italic-script' },
  'von-diamonds': { primary: 'V O N', secondary: 'DIAMONDS', color: '#181A1E', accent: '#475569', style: 'serif-luxury', motif: 'diamond' },
  vudu: { primary: 'VUDU', secondary: 'FANDANGO', color: '#FFFFFF', accent: '#38BDF8', style: 'bold-sans' },
  'willie-gs': { primary: "Willie G's", secondary: 'SEAFOOD & STEAKS', color: '#FFFFFF', style: 'italic-script', motif: 'wave' },
  'yankee-candle': { primary: 'YANKEE', secondary: 'CANDLE', color: '#57534E', accent: '#A8A29E', style: 'framed-plaque', motif: 'flame' },
  'yard-house': { primary: 'Yard House', color: '#FDE68A', accent: '#D97706', style: 'oval-badge' },
};

const BESPOKE_WIDE_IDS = new Set([
  'ikea',
  'hm',
  'burger-king',
  'dairy-queen',
  'gamestop',
  'subway',
  'pizza-hut',
  'ihop',
  'ray-ban',
  'home-depot',
  'lowes',
  'chipotle',
  'krispy-kreme',
  'mlb-shop',
  'nba-store',
  'nfl-shop',
  'nhl-shop',
  'untuckit',
  'best-buy',
  'uber-eats',
  'one4all-ultimate',
  'carnival-cruise',
  'lego',
  'delta-air-lines',
  'bass-pro-shops',
]);

export function isWideBrandEmblem(cardId: string): boolean {
  return BESPOKE_WIDE_IDS.has(cardId) || cardId in EMBLEM_SPECS;
}

export function renderStylizedBrandEmblem(cardId: string, className: string): React.ReactElement | null {
  const bespoke = renderBespokeWideSvg(cardId, className);
  if (bespoke) return bespoke;

  const spec = EMBLEM_SPECS[cardId];
  if (!spec) return null;

  const { primary, secondary, color, accent = color, badgeFill, style, motif } = spec;
  const len = primary.length;

  const baseFontSize =
    len <= 4 ? 23 : len <= 7 ? 19.5 : len <= 10 ? 16 : len <= 13 ? 13.5 : 11.5;

  const fontFamily =
    style === 'serif-luxury' || style === 'italic-script' || style === 'monogram-crest'
      ? 'Georgia, "Times New Roman", serif'
      : 'ui-sans-serif, system-ui, -apple-system, sans-serif';

  const fontWeight =
    style === 'varsity' || style === 'bold-sans'
      ? '900'
      : style === 'minimal-tracked' || style === 'serif-luxury'
        ? '600'
        : '700';

  const fontStyle = style === 'italic-script' ? 'italic' : 'normal';
  const letterSpacing =
    style === 'minimal-tracked' ? '2.4' : style === 'serif-luxury' ? '1.1' : style === 'varsity' ? '0.6' : '0.2';

  const hasMotif = Boolean(motif);
  const hasSecondary = Boolean(secondary);

  const primaryY = hasMotif && hasSecondary ? 31 : hasMotif ? 36 : hasSecondary ? 26.5 : 32.5;
  const secondaryY = hasMotif ? 43 : 40;

  return (
    <svg viewBox="0 0 140 54" fill="none" className={className} aria-hidden="true">
      {style === 'framed-plaque' && (
        <rect
          x="10"
          y={hasMotif ? 3 : 7}
          width="120"
          height={hasMotif ? 47 : 40}
          rx="6"
          fill={badgeFill ?? 'none'}
          stroke={accent}
          strokeOpacity="0.55"
          strokeWidth="1.6"
        />
      )}

      {style === 'oval-badge' && (
        <ellipse
          cx="70"
          cy="27"
          rx="61"
          ry="21"
          fill={badgeFill ?? 'none'}
          stroke={accent}
          strokeOpacity="0.6"
          strokeWidth="1.7"
        />
      )}

      {motif && renderMotif(motif, accent)}

      <text
        x="70"
        y={primaryY}
        textAnchor="middle"
        fill={color}
        fontSize={baseFontSize}
        fontWeight={fontWeight}
        fontStyle={fontStyle}
        letterSpacing={letterSpacing}
        fontFamily={fontFamily}
      >
        {primary}
      </text>

      {secondary && (
        <text
          x="70"
          y={secondaryY}
          textAnchor="middle"
          fill={color}
          fillOpacity="0.78"
          fontSize="7.4"
          fontWeight="700"
          letterSpacing="1.8"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
        >
          {secondary}
        </text>
      )}
    </svg>
  );
}
