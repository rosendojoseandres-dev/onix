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

interface BrandEmblemSpec {
  primary: string;
  secondary?: string;
  color: string;
  accent?: string;
  badgeFill?: string;
  style: EmblemStyle;
}

/**
 * Custom multi-path horizontal brand SVGs for famous wide logos & league crests.
 * Uses a generous `0 0 280 108` coordinate space so every font size (>= 15) renders
 * at exact mathematical proportions without browser minimum-font-size clamping.
 */
function renderBespokeWideSvg(cardId: string, className: string): React.ReactElement | null {
  switch (cardId) {
    case 'mlb-shop':
      return (
        <svg viewBox="0 0 280 108" fill="none" className={className} aria-hidden="true">
          <defs>
            <clipPath id="mlbFieldClip">
              <rect x="34" y="25" width="102" height="58" rx="8" />
            </clipPath>
          </defs>
          {/* Outer white rounded Batterman patch */}
          <rect x="28" y="19" width="114" height="70" rx="12" fill="#FFFFFF" />
          <g clipPath="url(#mlbFieldClip)">
            {/* Left Navy Blue field & Right Red field */}
            <polygon points="34,25 90,25 85,83 34,83" fill="#002D72" />
            <polygon points="90,25 136,25 136,83 85,83" fill="#D50032" />
            {/* White Baseball on lower-left */}
            <circle cx="49" cy="66" r="5.5" fill="#FFFFFF" />
            {/* Tapered Diagonal Baseball Bat rising into upper-right red field */}
            <path
              fill="#FFFFFF"
              d="M103.5 52.8 120.8 29.2a2.4 2.4 0 0 1 3.7 3L106.8 55.2z"
            />
            {/* Batterman Helmet, Left Visor Bill, Face Profile, Torso & Cocked Hands */}
            <path
              fill="#FFFFFF"
              d="M87.5 33c5.2 0 9.2 3.8 9.2 8.8 0 2.6-1 4.9-2.7 6.5l-1.4 5.2c3.8.8 7.5 1.1 11.2-.2 2.2-.8 4.4-.2 5.6 1.6 1.3 2 .8 4.8-1.2 6.4-2.1 1.7-5 2.4-8.2 2.4 1.2 6.2 1.9 13 2.2 20.3H69.5c1.1-11.5 4.2-20.2 9.8-24.8 1.6-1.3 3.2-2.2 4.8-2.8l-.6-3.2-3.4-1.2.8-2.8-2.2-1.2 1.8-2.8h-5.2c-1.2 0-2-.8-2-1.9s.8-1.9 2-1.9h3.4c.5-4.8 4.2-8.4 8.8-8.4z"
            />
          </g>
          {/* Official bold MLB wordmark */}
          <text
            x="206"
            y="71"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="48"
            fontWeight="900"
            letterSpacing="1.5"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            MLB
          </text>
        </svg>
      );

    case 'nba-store':
      return (
        <svg viewBox="0 0 280 108" fill="none" className={className} aria-hidden="true">
          <defs>
            <clipPath id="nbaFieldClip">
              <rect x="57" y="16" width="42" height="76" rx="6" />
            </clipPath>
          </defs>
          {/* Outer white vertical rounded Logoman badge */}
          <rect x="52" y="11" width="52" height="86" rx="9.5" fill="#FFFFFF" />
          <g clipPath="url(#nbaFieldClip)">
            {/* Left Royal Blue & Right NBA Red split along player silhouette */}
            <polygon points="57,16 81,16 74,92 57,92" fill="#1D428A" />
            <polygon points="81,16 99,16 99,92 74,92" fill="#C8102E" />
            {/* Unified Athletic Dribbling Player Silhouette (Head, Torso, Arm & Stride) */}
            <path
              fill="#FFFFFF"
              d="M79.8 21.8c2.6 0 4.6 2.3 4.6 5.2 0 2.1-1 3.9-2.4 4.7l.6 2.1c2.8.8 5.2 3.1 7.2 7.2l3.2 6.8-3.7 1.8-3.6-6.8-2.4-2.1-1.4 11.4 5.2 21.8 2.4 9.5-4.6 1.5-5.6-19.6-4.5 13.8-4.2 10.9-4.8-1.6 6.2-15.5 3.6-16.2-3.2-2.6c-2.2-1.8-2.8-4.8-1.5-8.2 1.3-3.5 3.8-5.8 7.2-6.4l.4-2.1c-1.5-.8-2.5-2.6-2.5-4.7 0-2.9 2-5.3 4.4-5.3z"
            />
            {/* Dribbling Basketball in red field */}
            <circle cx="90.8" cy="55.5" r="4.6" fill="#FFFFFF" />
          </g>
          {/* Official bold condensed NBA wordmark */}
          <text
            x="178"
            y="72"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="52"
            fontWeight="900"
            letterSpacing="1"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            NBA
          </text>
        </svg>
      );

    case 'nfl-shop':
      return (
        <svg viewBox="0 0 280 108" fill="none" className={className} aria-hidden="true">
          {/* Authentic 3-peak scalloped NFL Shield Crest */}
          <path
            d="M96 20c14 1.5 28-3.5 44-13 16 9.5 30 14.5 44 13v39c0 22-22 35-44 43-22-8-44-21-44-43V20z"
            fill="#FFFFFF"
          />
          <path
            d="M101 24.5c13 1 25.5-3.2 39-11.5 13.5 8.3 26 12.5 39 11.5V49h-78V24.5z"
            fill="#013369"
          />
          {/* Rotated White Football in center of blue chief */}
          <g transform="rotate(-28 140 34)">
            <ellipse cx="140" cy="34" rx="9.5" ry="5.6" fill="#FFFFFF" />
            <line x1="134" y1="34" x2="146" y2="34" stroke="#013369" strokeWidth="1.4" />
          </g>
          {/* 8 White Stars (4 left, 4 right) */}
          <g fill="#FFFFFF">
            <circle cx="111" cy="31" r="2.2" />
            <circle cx="122" cy="29" r="2.2" />
            <circle cx="111" cy="41" r="2.2" />
            <circle cx="122" cy="41" r="2.2" />
            <circle cx="158" cy="29" r="2.2" />
            <circle cx="169" cy="31" r="2.2" />
            <circle cx="158" cy="41" r="2.2" />
            <circle cx="169" cy="41" r="2.2" />
          </g>
          {/* Bold Red Condensed NFL */}
          <text
            x="140"
            y="82"
            textAnchor="middle"
            fill="#D50A0A"
            fontSize="33"
            fontWeight="900"
            letterSpacing="0.5"
            fontFamily="Georgia, 'Times New Roman', serif"
          >
            NFL
          </text>
        </svg>
      );

    case 'nhl-shop':
      return (
        <svg viewBox="0 0 280 108" fill="none" className={className} aria-hidden="true">
          {/* Authentic Scalloped Metallic Silver & Jet-Black NHL Shield */}
          <path
            d="M96 15c14 5 29 5 44-5 15 10 30 10 44 5v44c0 21-20 34-44 41-24-7-44-20-44-41V15z"
            fill="#0A0B0D"
            stroke="#E2E8F0"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <path
            d="M103 21c12 3.8 25 3.5 37-4 12 7.5 25 7.8 37 4v37c0 16.5-16 27-37 33-21-6-37-16.5-37-33V21z"
            fill="none"
            stroke="#94A3B8"
            strokeWidth="1.8"
          />
          {/* Diagonal Upward-Slanting NHL Banner */}
          <g transform="rotate(-20 140 55)">
            <rect
              x="101"
              y="42"
              width="78"
              height="26"
              rx="2"
              fill="#0A0B0D"
              stroke="#E2E8F0"
              strokeWidth="2.8"
            />
            <text
              x="140"
              y="62"
              textAnchor="middle"
              fill="#F8FAFC"
              fontSize="22"
              fontWeight="900"
              letterSpacing="1.5"
              fontFamily="ui-sans-serif, system-ui, sans-serif"
            >
              NHL
            </text>
          </g>
        </svg>
      );

    case 'fanatics':
      return (
        <svg viewBox="0 0 280 108" fill="none" className={className} aria-hidden="true">
          {/* Waving Two-Pennant Red 'F' Flag */}
          <path
            fill="#E31837"
            d="M34 26c11-4 22 3 33-1v11c-11 4-22-3-33 1V26zm0 17c9-3 18 2 27-1v10c-9 3-18-2-27 1V43z"
          />
          <rect x="31" y="25" width="5.5" height="48" rx="2.5" fill="#FFFFFF" />
          <text
            x="166"
            y="67"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="41"
            fontWeight="800"
            letterSpacing="-0.4"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            Fanatics
          </text>
        </svg>
      );

    case 'ikea':
      return (
        <svg viewBox="0 0 280 108" fill="none" className={className} aria-hidden="true">
          <rect x="16" y="14" width="248" height="80" rx="8" fill="#0058A3" />
          <ellipse cx="140" cy="54" rx="114" ry="34" fill="#FFDA1A" />
          <text
            x="140"
            y="69"
            textAnchor="middle"
            fill="#0058A3"
            fontSize="45"
            fontWeight="900"
            letterSpacing="3"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            IKEA
          </text>
        </svg>
      );

    case 'hm':
      return (
        <svg viewBox="0 0 280 108" fill="none" className={className} aria-hidden="true">
          <path
            d="M56 86 78 22m16 64 22-64M62 54h42M172 86l18-64 16 44 20-44 6 64"
            stroke="#E50010"
            strokeWidth="10.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text
            x="142"
            y="68"
            textAnchor="middle"
            fill="#E50010"
            fontSize="36"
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
        <svg viewBox="0 0 280 108" fill="none" className={className} aria-hidden="true">
          {/* Plump Retro Golden-Orange Top & Bottom Burger Buns */}
          <path d="M68 32c0-14 29-23 72-23s72 9 72 23H68z" fill="#F58025" />
          <text
            x="140"
            y="53"
            textAnchor="middle"
            fill="#D62300"
            fontSize="26"
            fontWeight="900"
            letterSpacing="0.5"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            BURGER
          </text>
          <text
            x="140"
            y="77"
            textAnchor="middle"
            fill="#D62300"
            fontSize="28"
            fontWeight="900"
            letterSpacing="1"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            KING
          </text>
          <path d="M68 83c0 12 29 18 72 18s72-6 72-18H68z" fill="#F58025" />
        </svg>
      );

    case 'dairy-queen':
      return (
        <svg viewBox="0 0 280 108" fill="none" className={className} aria-hidden="true">
          <path
            d="M36 54C56 22 94 14 140 14s84 8 104 40c-20 32-58 40-104 40S56 86 36 54z"
            fill="#EE2737"
            stroke="#FFFFFF"
            strokeWidth="5"
          />
          <text
            x="140"
            y="70"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="46"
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
        <svg viewBox="0 0 280 108" fill="none" className={className} aria-hidden="true">
          <text
            x="140"
            y="67"
            textAnchor="middle"
            fontSize="43"
            fontWeight="900"
            letterSpacing="-1"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            <tspan fill="#FFFFFF">Game</tspan>
            <tspan fill="#E31837">Stop</tspan>
          </text>
        </svg>
      );

    case 'subway':
      return (
        <svg viewBox="0 0 280 108" fill="none" className={className} aria-hidden="true">
          <text
            x="140"
            y="69"
            textAnchor="middle"
            fontSize="45"
            fontWeight="900"
            fontStyle="italic"
            letterSpacing="1"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            <tspan fill="#FFC600">SUB</tspan>
            <tspan fill="#FFFFFF">WAY</tspan>
          </text>
        </svg>
      );

    case 'pizza-hut':
      return (
        <svg viewBox="0 0 280 108" fill="none" className={className} aria-hidden="true">
          {/* Iconic Flared Pizza Hut Roof */}
          <path
            fill="#FFFFFF"
            d="M36 45c34-5 54-12 68-27h72c14 15 34 22 68 27-48-2-90-3-104-3s-56 1-104 3z"
          />
          <text
            x="140"
            y="82"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="38"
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
        <svg viewBox="0 0 280 108" fill="none" className={className} aria-hidden="true">
          <text
            x="140"
            y="60"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="50"
            fontWeight="900"
            letterSpacing="2"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            IHOP
          </text>
          <path
            d="M88 71c20 18 84 18 104 0"
            stroke="#FF3B4E"
            strokeWidth="8"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'ray-ban':
      return (
        <svg viewBox="0 0 280 108" fill="none" className={className} aria-hidden="true">
          <g transform="rotate(-6 140 54)">
            <rect x="48" y="16" width="184" height="76" rx="8" fill="#E31837" />
            <text
              x="140"
              y="66"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="40"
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
        <svg viewBox="0 0 280 108" fill="none" className={className} aria-hidden="true">
          <g transform="rotate(-8 140 54)">
            <rect x="42" y="13" width="196" height="82" rx="6" stroke="#FFFFFF" strokeWidth="5" />
            <text
              x="140"
              y="48"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="23"
              fontWeight="900"
              letterSpacing="2.2"
              fontFamily="ui-sans-serif, system-ui, sans-serif"
            >
              THE HOME
            </text>
            <text
              x="140"
              y="80"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="32"
              fontWeight="900"
              letterSpacing="3"
              fontFamily="ui-sans-serif, system-ui, sans-serif"
            >
              DEPOT
            </text>
          </g>
        </svg>
      );

    case 'lowes':
      return (
        <svg viewBox="0 0 280 108" fill="none" className={className} aria-hidden="true">
          {/* Authentic Lowe's Gabled Storefront Roof Outline */}
          <path
            d="M34 48h24V34l82-20 82 20v14h24v44H34V48z"
            fill="#004990"
          />
          <text
            x="140"
            y="78"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="38"
            fontWeight="900"
            letterSpacing="2"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            LOWE&apos;S
          </text>
        </svg>
      );

    case 'chipotle':
      return (
        <svg viewBox="0 0 280 108" fill="none" className={className} aria-hidden="true">
          {/* Authentic Circular Dark-Red Chipotle Medallion Seal */}
          <circle cx="140" cy="54" r="49" fill="#6E1612" />
          <circle cx="140" cy="54" r="44.5" stroke="#FFFFFF" strokeOpacity="0.9" strokeWidth="2.4" />
          {/* Stylized Roasted Chili Pepper */}
          <path
            fill="#FFFFFF"
            d="M142 19c6 6.5 8.2 14.5 4.2 22-3.2 5.4-8.5 8.2-12.2 7.2 3.2-4.6 3.5-10.2-.2-15.4-2.5 6.2-1.2 12.2 3.6 15.8-7.4-.2-12.4-6.4-11.2-14.6 1-6.5 7.2-11.5 15.8-15z"
          />
          <circle cx="104" cy="54" r="1.8" fill="#FFFFFF" fillOpacity="0.85" />
          <circle cx="176" cy="54" r="1.8" fill="#FFFFFF" fillOpacity="0.85" />
          <text
            x="140"
            y="73"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="13.5"
            fontWeight="900"
            letterSpacing="0.9"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            CHIPOTLE
          </text>
        </svg>
      );

    case 'krispy-kreme':
      return (
        <svg viewBox="0 0 280 108" fill="none" className={className} aria-hidden="true">
          <path
            d="M32 28 140 38l108-10-12 52-96-10-96 10-12-52z"
            fill="#FFFFFF"
            stroke="#00704A"
            strokeWidth="5.5"
          />
          <text
            x="140"
            y="64"
            textAnchor="middle"
            fill="#D31145"
            fontSize="29"
            fontStyle="italic"
            fontWeight="800"
            fontFamily="Georgia, serif"
          >
            Krispy Kreme
          </text>
        </svg>
      );

    case 'best-buy':
      return (
        <svg viewBox="0 0 280 108" fill="none" className={className} aria-hidden="true">
          <path
            d="M72 18h152a8 8 0 0 1 8 8v56a8 8 0 0 1-8 8H72L44 54l28-36z"
            fill="#FFF200"
          />
          <circle cx="63" cy="54" r="5.2" fill="#0046BE" />
          <text
            x="150"
            y="51"
            textAnchor="middle"
            fill="#0A0A0E"
            fontSize="29"
            fontWeight="900"
            letterSpacing="0.8"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            BEST
          </text>
          <text
            x="150"
            y="79"
            textAnchor="middle"
            fill="#0A0A0E"
            fontSize="31"
            fontWeight="900"
            letterSpacing="1.2"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            BUY
          </text>
        </svg>
      );

    case 'uber-eats':
      return (
        <svg viewBox="0 0 280 108" fill="none" className={className} aria-hidden="true">
          <text
            x="140"
            y="48"
            textAnchor="middle"
            fill="#06120B"
            fontSize="38"
            fontWeight="700"
            letterSpacing="-0.6"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            Uber
          </text>
          <text
            x="140"
            y="86"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="40"
            fontWeight="800"
            letterSpacing="-0.6"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            Eats
          </text>
        </svg>
      );

    case 'one4all-ultimate':
      return (
        <svg viewBox="0 0 280 108" fill="none" className={className} aria-hidden="true">
          <text
            x="68"
            y="66"
            textAnchor="middle"
            fill="#111827"
            fontSize="37"
            fontWeight="800"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            One
          </text>
          <circle cx="138" cy="54" r="25" fill="#E11D48" />
          <text
            x="138"
            y="66"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="33"
            fontWeight="900"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            4
          </text>
          <text
            x="198"
            y="66"
            textAnchor="middle"
            fill="#111827"
            fontSize="37"
            fontWeight="800"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            all
          </text>
        </svg>
      );

    case 'carnival-cruise':
      return (
        <svg viewBox="0 0 280 108" fill="none" className={className} aria-hidden="true">
          <path
            fill="#E31837"
            d="M28 32c12 0 21 7 26 17 5-10 14-17 26-17-4 12-11 20-19 24.4L66 76H42l5-19.6C39 52 32 44 28 32z"
          />
          <path fill="#FFFFFF" d="M45 56h18l3 20H42l3-20z" fillOpacity="0.92" />
          <text
            x="174"
            y="68"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="39"
            fontWeight="800"
            letterSpacing="0.4"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            Carnival
          </text>
        </svg>
      );

    case 'lego':
      return (
        <svg viewBox="0 0 280 108" fill="none" className={className} aria-hidden="true">
          <text
            x="140"
            y="72"
            textAnchor="middle"
            fill="#FFCF00"
            stroke="#FFCF00"
            strokeWidth="17"
            strokeLinejoin="round"
            fontSize="54"
            fontWeight="900"
            fontStyle="italic"
            letterSpacing="2"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            LEGO
          </text>
          <text
            x="140"
            y="72"
            textAnchor="middle"
            fill="#FFFFFF"
            stroke="#111111"
            strokeWidth="8.5"
            strokeLinejoin="round"
            style={{ paintOrder: 'stroke fill' }}
            fontSize="54"
            fontWeight="900"
            fontStyle="italic"
            letterSpacing="2"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            LEGO
          </text>
        </svg>
      );

    case 'delta-air-lines':
      return (
        <svg viewBox="0 0 280 108" fill="none" className={className} aria-hidden="true">
          <path fill="#E3132C" d="M52 28 26 74h26V28z" />
          <path fill="#9E0B1C" d="M52 28v46h26L52 28z" />
          <path fill="#001D3D" d="M52 53 37 74h30L52 53z" />
          <text
            x="172"
            y="67"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="40"
            fontWeight="800"
            letterSpacing="5.6"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            DELTA
          </text>
        </svg>
      );

    case 'bass-pro-shops':
      return (
        <svg viewBox="0 0 280 108" fill="none" className={className} aria-hidden="true">
          <ellipse cx="140" cy="54" rx="112" ry="40" fill="#FFD100" stroke="#B45309" strokeWidth="3.2" />
          <text
            x="140"
            y="49"
            textAnchor="middle"
            fill="#C8102E"
            fontSize="29"
            fontWeight="900"
            fontStyle="italic"
            fontFamily="Georgia, serif"
          >
            Bass Pro
          </text>
          <text
            x="140"
            y="75"
            textAnchor="middle"
            fill="#14532D"
            fontSize="20"
            fontWeight="900"
            letterSpacing="4.4"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            SHOPS
          </text>
        </svg>
      );

    case 'untuckit':
      return (
        <svg viewBox="0 0 280 108" fill="none" className={className} aria-hidden="true">
          <text
            x="132"
            y="66"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="34"
            fontWeight="800"
            letterSpacing="2"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            UNTUCKit
          </text>
          <path fill="#E31837" d="M228 46h20l-20 22V46z" />
        </svg>
      );

    case 'staples':
      return (
        <svg viewBox="0 0 280 108" fill="none" className={className} aria-hidden="true">
          <path
            d="M110 24h60c5.5 0 9.5 4 9.5 9.5V43h-10v-7.5h-59V43h-10v-9.5c0-5.5 4-9.5 9.5-9.5z"
            fill="#CC0000"
          />
          <text
            x="140"
            y="79"
            textAnchor="middle"
            fill="#CC0000"
            fontSize="40"
            fontWeight="900"
            letterSpacing="2.5"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            STAPLES
          </text>
        </svg>
      );

    case 'auntie-annes':
      return (
        <svg viewBox="0 0 280 108" fill="none" className={className} aria-hidden="true">
          {/* Golden Halo above Auntie Anne's Pretzel Script */}
          <ellipse cx="140" cy="22" rx="34" ry="6.5" stroke="#FDB913" strokeWidth="3.8" />
          <text
            x="140"
            y="68"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="34"
            fontWeight="800"
            fontStyle="italic"
            fontFamily="Georgia, serif"
          >
            Auntie Anne&apos;s
          </text>
        </svg>
      );

    case 'build-a-bear':
      return (
        <svg viewBox="0 0 280 108" fill="none" className={className} aria-hidden="true">
          <path
            fill="#E31837"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            d="M140 42s-16-9.5-16-19c0-5.2 4.2-9 9.2-9 3 0 5.4 1.5 6.8 3.6 1.4-2.1 3.8-3.6 6.8-3.6 5 0 9.2 3.8 9.2 9 0 9.5-16 19-16 19z"
          />
          <text
            x="140"
            y="71"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="28"
            fontWeight="900"
            letterSpacing="0.4"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            Build-A-Bear
          </text>
          <text
            x="140"
            y="90"
            textAnchor="middle"
            fill="#BFDBFE"
            fontSize="14.5"
            fontWeight="700"
            letterSpacing="4"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            WORKSHOP
          </text>
        </svg>
      );

    case 'california-pizza-kitchen':
      return (
        <svg viewBox="0 0 280 108" fill="none" className={className} aria-hidden="true">
          <text
            x="140"
            y="62"
            textAnchor="middle"
            fill="#111111"
            fontSize="48"
            fontWeight="900"
            letterSpacing="-1"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            cpk
          </text>
          <text
            x="140"
            y="84"
            textAnchor="middle"
            fill="#18181B"
            fontSize="13.5"
            fontWeight="800"
            letterSpacing="1.8"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            CALIFORNIA PIZZA KITCHEN
          </text>
        </svg>
      );

    case 'longhorn-steakhouse':
      return (
        <svg viewBox="0 0 280 108" fill="none" className={className} aria-hidden="true">
          {/* Sweeping Texas Longhorn Bull Horns */}
          <path
            fill="#F59E0B"
            d="M140 28c-16 0-29-10-48-12-10-1.2-19 1-25 5.5 9-1.2 17.5.8 26 6 15 9 27 14.5 47 14.5s32-5.5 47-14.5c8.5-5.2 17-7.2 26-6-6-4.5-15-6.7-25-5.5-19 2-32 12-48 12z"
          />
          <text
            x="140"
            y="68"
            textAnchor="middle"
            fill="#FEF3C7"
            fontSize="31"
            fontWeight="900"
            letterSpacing="1.8"
            fontFamily="Georgia, serif"
          >
            LONGHORN
          </text>
          <text
            x="140"
            y="88"
            textAnchor="middle"
            fill="#FDE68A"
            fontSize="14.5"
            fontWeight="700"
            letterSpacing="4"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            STEAKHOUSE
          </text>
        </svg>
      );

    case 'regal-cinemas':
      return (
        <svg viewBox="0 0 280 108" fill="none" className={className} aria-hidden="true">
          {/* Authentic Regal Orange Cinema Crown Ring + REGAL Wordmark */}
          <circle cx="52" cy="54" r="24" stroke="#F58220" strokeWidth="5.5" />
          <path
            fill="#F58220"
            d="M39 63V44l8.5 7L52 42l4.5 9 8.5-7v19H39z"
          />
          <text
            x="168"
            y="67"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="38"
            fontWeight="900"
            letterSpacing="3.5"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            REGAL
          </text>
        </svg>
      );

    case 'zaxbys':
      return (
        <svg viewBox="0 0 280 108" fill="none" className={className} aria-hidden="true">
          <g transform="rotate(-5 140 54)">
            <rect
              x="28"
              y="22"
              width="224"
              height="64"
              rx="10"
              fill="#D3112B"
              stroke="#FFFFFF"
              strokeWidth="4.5"
            />
            <text
              x="140"
              y="67"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="38"
              fontWeight="900"
              letterSpacing="1.8"
              fontFamily="ui-sans-serif, system-ui, sans-serif"
            >
              ZAXBY&apos;S
            </text>
          </g>
        </svg>
      );

    case 'pandora':
      return (
        <svg viewBox="0 0 280 108" fill="none" className={className} aria-hidden="true">
          {/* Iconic Tiny Crown Perched Directly Above the 'O' of PANDORA */}
          <path
            fill="#111111"
            d="M159.5 31.5h15l2-9.5-5.5 4.2-4-5.2-4 5.2-5.5-4.2 2 9.5z"
          />
          <text
            x="140"
            y="69"
            textAnchor="middle"
            fill="#111111"
            fontSize="36"
            fontWeight="600"
            letterSpacing="4.5"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            PANDORA
          </text>
        </svg>
      );

    default:
      return null;
  }
}

const EMBLEM_SPECS: Record<string, BrandEmblemSpec> = {
  'abercrombie-fitch': { primary: 'Abercrombie', secondary: '& FITCH', color: '#F4F4F4', style: 'serif-luxury' },
  'academy-sports': { primary: 'Academy', secondary: 'SPORTS + OUTDOORS', color: '#FFFFFF', style: 'bold-sans' },
  'ace-hardware': { primary: 'ACE', secondary: 'HARDWARE', color: '#FFFFFF', style: 'varsity' },
  aerie: { primary: 'aerie', color: '#FFFFFF', style: 'italic-script' },
  aeropostale: { primary: 'AÉROPOSTALE', color: '#FFFFFF', style: 'minimal-tracked' },
  'alamo-drafthouse': { primary: 'ALAMO', secondary: 'DRAFTHOUSE CINEMA', color: '#FDE68A', accent: '#F59E0B', style: 'framed-plaque' },
  'amc-theatres': { primary: 'amc', secondary: 'THEATRES', color: '#FFFFFF', style: 'oval-badge' },
  'american-eagle': { primary: 'AMERICAN', secondary: 'EAGLE', color: '#F4F4F4', style: 'minimal-tracked' },
  'aquarium-restaurants': { primary: 'AQUARIUM', secondary: 'RESTAURANTS', color: '#FFFFFF', accent: '#38BDF8', style: 'bold-sans' },
  athleta: { primary: 'ATHLETA', color: '#FFFFFF', style: 'minimal-tracked' },
  autozone: { primary: 'AutoZone', color: '#FFFFFF', style: 'varsity' },
  'babins-seafood': { primary: "Babin's", secondary: 'SEAFOOD HOUSE', color: '#1D3557', accent: '#B45309', style: 'oval-badge' },
  'baby-gap': { primary: 'babyGap', color: '#1E3A5F', style: 'serif-luxury' },
  babylist: { primary: 'babylist', color: '#FFFFFF', style: 'bold-sans' },
  'baja-fresh': { primary: 'BAJA FRESH', secondary: 'MEXICAN GRILL', color: '#FFFFFF', accent: '#22C55E', style: 'framed-plaque' },
  'banana-republic': { primary: 'BANANA', secondary: 'REPUBLIC', color: '#F3E8D2', style: 'serif-luxury' },
  'barnes-noble': { primary: 'BARNES', secondary: '& NOBLE', color: '#FFFFFF', style: 'serif-luxury' },
  'bath-body-works': { primary: 'Bath & Body', secondary: 'WORKS', color: '#FFFFFF', style: 'serif-luxury' },
  belk: { primary: 'belk', color: '#005596', style: 'bold-sans' },
  'black-angus': { primary: 'BLACK ANGUS', secondary: 'STEAKHOUSE', color: '#FDE68A', accent: '#F59E0B', style: 'framed-plaque' },
  blimpie: { primary: 'BLIMPIE', secondary: 'SUB SHOP', color: '#FFFFFF', style: 'oval-badge' },
  'bloomin-brands': { primary: "BLOOMIN'", secondary: 'BRANDS', color: '#FDE68A', style: 'framed-plaque' },
  bloomingdales: { primary: "bloomingdale's", color: '#FFFFFF', style: 'minimal-tracked' },
  'bob-evans': { primary: 'Bob Evans', secondary: 'RESTAURANTS', color: '#FFFFFF', style: 'italic-script' },
  'bonefish-grill': { primary: 'BONEFISH', secondary: 'GRILL', color: '#F4F4F4', accent: '#94A3B8', style: 'minimal-tracked' },
  boscovs: { primary: "Boscov's", color: '#004B8D', style: 'italic-script' },
  'brenners-steakhouse': { primary: "Brenner's", secondary: 'STEAKHOUSE', color: '#F5E6D3', style: 'italic-script' },
  britbox: { primary: 'britbox', color: '#FFFFFF', accent: '#00D1FF', style: 'bold-sans' },
  'bubba-gump': { primary: 'BUBBA GUMP', secondary: 'SHRIMP CO.', color: '#FFFFFF', accent: '#93C5FD', style: 'oval-badge' },
  'bubbas-33': { primary: "Bubba's 33", color: '#FFFFFF', style: 'varsity' },
  'cadillac-bar': { primary: 'CADILLAC', secondary: 'BAR', color: '#FFFFFF', style: 'framed-plaque' },
  'cafe-rio': { primary: 'Cafe Rio', secondary: 'MEXICAN GRILL', color: '#FFF8EB', style: 'italic-script' },
  candlelight: { primary: 'Candlelight', secondary: 'CONCERTS', color: '#FDE68A', accent: '#FBBF24', style: 'serif-luxury' },
  carrabbas: { primary: "CARRABBA'S", secondary: 'ITALIAN GRILL', color: '#FFFFFF', style: 'serif-luxury' },
  carters: { primary: "carter's", color: '#FFFFFF', style: 'italic-script' },
  carvel: { primary: 'CARVEL', color: '#FFFFFF', style: 'varsity' },
  'chart-house': { primary: 'CHART', secondary: 'HOUSE', color: '#E2E8F0', style: 'serif-luxury' },
  cheddars: { primary: "Cheddar's", secondary: 'SCRATCH KITCHEN', color: '#FFFFFF', accent: '#FBBF24', style: 'serif-luxury' },
  chewy: { primary: 'chewy', color: '#FFFFFF', style: 'bold-sans' },
  chubbies: { primary: 'chubbies', color: '#008C9E', style: 'bold-sans' },
  chuys: { primary: "Chuy's", secondary: 'TEX-MEX', color: '#006E7F', badgeFill: '#FFE600', style: 'oval-badge' },
  cinemark: { primary: 'CINEMARK', color: '#FFFFFF', style: 'varsity' },
  cinnabon: { primary: 'CINNABON', color: '#FFFFFF', accent: '#E0F2FE', style: 'oval-badge' },
  'cold-stone': { primary: 'COLD STONE', secondary: 'CREAMERY', color: '#FDE68A', style: 'oval-badge' },
  'collars-co': { primary: 'COLLARS & CO.', color: '#FFFFFF', style: 'serif-luxury' },
  'cotton-on': { primary: 'COTTON:ON', color: '#FFFFFF', style: 'minimal-tracked' },
  'cotton-on-body': { primary: 'COTTON:ON', secondary: 'BODY', color: '#FFFFFF', style: 'minimal-tracked' },
  'cotton-on-group': { primary: 'COTTON:ON', secondary: 'GROUP', color: '#FFFFFF', style: 'minimal-tracked' },
  'cotton-on-kids': { primary: 'COTTON:ON', secondary: 'KIDS', color: '#FFFFFF', style: 'bold-sans' },
  'cracker-barrel': { primary: 'Cracker Barrel', secondary: 'OLD COUNTRY STORE', color: '#5C3317', accent: '#92400E', style: 'oval-badge' },
  crumbl: { primary: 'crumbl', color: '#111111', style: 'bold-sans' },
  darden: { primary: 'DARDEN', secondary: 'RESTAURANTS', color: '#FFFFFF', accent: '#FDE68A', style: 'framed-plaque' },
  'dave-busters': { primary: 'DAVE &', secondary: "BUSTER'S", color: '#FFFFFF', style: 'varsity' },
  'del-friscos': { primary: "Del Frisco's", secondary: 'DOUBLE EAGLE', color: '#F4F4F4', style: 'italic-script' },
  'el-pollo-loco': { primary: 'El Pollo Loco', color: '#1A1A1A', style: 'italic-script' },
  etsy: { primary: 'Etsy', color: '#FFFFFF', style: 'serif-luxury' },
  'famous-daves': { primary: "Famous Dave's", secondary: 'BAR-B-QUE', color: '#FFFFFF', accent: '#EF4444', style: 'oval-badge' },
  fever: { primary: 'fever', color: '#FFFFFF', style: 'bold-sans' },
  'firehouse-subs': { primary: 'FIREHOUSE', secondary: 'SUBS', color: '#C8102E', style: 'oval-badge' },
  'five-guys': { primary: 'FIVE GUYS', color: '#FFFFFF', style: 'varsity' },
  flemings: { primary: "Fleming's", secondary: 'PRIME STEAKHOUSE', color: '#F4F4F4', style: 'italic-script' },
  gap: { primary: 'GAP', color: '#FFFFFF', style: 'serif-luxury' },
  'gap-options': { primary: 'GAP INC.', secondary: 'MULTI-BRAND CARD', color: '#FFFFFF', style: 'framed-plaque' },
  gatorade: { primary: 'GATORADE', color: '#FFFFFF', style: 'varsity' },
  'global-hotel-card': { primary: 'Global Hotel', secondary: 'POWERED BY EXPEDIA', color: '#FFFFFF', style: 'bold-sans' },
  gnc: { primary: 'GNC', secondary: 'LIVE WELL', color: '#FFFFFF', style: 'varsity' },
  'golden-nugget': { primary: 'GOLDEN NUGGET', color: '#9A6F0B', style: 'serif-luxury' },
  golfnow: { primary: 'GOLFNOW', color: '#FFFFFF', style: 'varsity' },
  'granite-city': { primary: 'GRANITE CITY', secondary: 'FOOD & BREWERY', color: '#FDE68A', style: 'oval-badge' },
  grotto: { primary: 'Grotto', secondary: 'RISTORANTE', color: '#FDE8E8', style: 'italic-script' },
  'grown-brilliance': { primary: 'GROWN', secondary: 'BRILLIANCE', color: '#1F2937', style: 'minimal-tracked' },
  grubhub: { primary: 'GRUBHUB', color: '#FFFFFF', style: 'varsity' },
  'hanna-andersson': { primary: 'hanna Andersson', color: '#FFFFFF', style: 'italic-script' },
  homegoods: { primary: 'HomeGoods', color: '#FFFFFF', style: 'italic-script' },
  hopcat: { primary: 'HOPCAT', secondary: 'CRAFT BAR', color: '#18181B', style: 'framed-plaque' },
  jaggers: { primary: 'JAGGERS', color: '#FFFFFF', style: 'varsity' },
  jamba: { primary: 'jamba', color: '#FFFFFF', style: 'bold-sans' },
  jcpenney: { primary: 'JCPenney', color: '#FFFFFF', style: 'bold-sans' },
  'jersey-mikes': { primary: "Jersey Mike's", secondary: 'SUBS', color: '#FFFFFF', accent: '#EF4444', style: 'oval-badge' },
  'joes-crab-shack': { primary: "JOE'S", secondary: 'CRAB SHACK', color: '#C8102E', style: 'framed-plaque' },
  jtv: { primary: 'jtv', secondary: 'JEWELRY', color: '#0072BC', style: 'bold-sans' },
  'kay-jewelers': { primary: 'K A Y', secondary: 'JEWELERS', color: '#F5E6CC', style: 'serif-luxury' },
  'kendra-scott': { primary: 'KENDRA SCOTT', color: '#1F2937', style: 'minimal-tracked' },
  kfc: { primary: 'KFC', color: '#FFFFFF', style: 'varsity' },
  kohls: { primary: "KOHL'S", color: '#5C0632', style: 'varsity' },
  landrys: { primary: "LANDRY'S", secondary: 'RESTAURANTS', color: '#FFFFFF', style: 'framed-plaque' },
  'lane-bryant': { primary: 'LANE BRYANT', color: '#FFFFFF', style: 'minimal-tracked' },
  'lazy-dog': { primary: 'LAZY DOG', secondary: 'RESTAURANT & BAR', color: '#FEF3C7', style: 'framed-plaque' },
  lulus: { primary: 'Lulus', color: '#FFFFFF', style: 'italic-script' },
  lyft: { primary: 'lyft', color: '#FF00BF', style: 'bold-sans' },
  'main-event': { primary: 'MAIN EVENT', color: '#FFFFFF', style: 'varsity' },
  marshalls: { primary: 'Marshalls', color: '#0047AB', style: 'serif-luxury' },
  'mcalisters-deli': { primary: "McALISTER'S", secondary: 'DELI', color: '#FFFBEB', style: 'framed-plaque' },
  'mccormick-schmicks': { primary: 'McCORMICK', secondary: "& SCHMICK'S", color: '#FDE68A', style: 'serif-luxury' },
  michaels: { primary: 'Michaels', color: '#FFFFFF', style: 'italic-script' },
  'moes-southwest': { primary: "MOE'S", secondary: 'SOUTHWEST GRILL', color: '#FFFBEB', accent: '#F97316', style: 'oval-badge' },
  mortons: { primary: "MORTON'S", secondary: 'THE STEAKHOUSE', color: '#F4F4F4', style: 'serif-luxury' },
  nautica: { primary: 'NAUTICA', color: '#FFFFFF', style: 'minimal-tracked' },
  nordstrom: { primary: 'NORDSTROM', color: '#111111', style: 'minimal-tracked' },
  'nordstrom-rack': { primary: 'NORDSTROM', secondary: 'RACK', color: '#0077B5', style: 'bold-sans' },
  oceanaire: { primary: 'THE OCEANAIRE', secondary: 'SEAFOOD ROOM', color: '#E2E8F0', style: 'minimal-tracked' },
  'office-depot': { primary: 'Office DEPOT', secondary: 'OfficeMax', color: '#E31837', style: 'bold-sans' },
  'old-navy': { primary: 'OLD NAVY', color: '#FFFFFF', style: 'varsity' },
  'olive-garden': { primary: 'Olive Garden', secondary: 'ITALIAN KITCHEN', color: '#3F5E1D', style: 'italic-script' },
  'oura-ring': { primary: 'ŌURA', color: '#FFFFFF', style: 'minimal-tracked' },
  'outback-steakhouse': { primary: 'OUTBACK', secondary: 'STEAKHOUSE', color: '#FEF3C7', style: 'varsity' },
  outdoorsy: { primary: 'Outdoorsy', color: '#FFFFFF', style: 'italic-script' },
  pacsun: { primary: 'PACSUN', color: '#FFFFFF', style: 'minimal-tracked' },
  'panera-bread': { primary: 'Panera', secondary: 'BREAD', color: '#FEF3C7', style: 'italic-script' },
  'papa-murphys': { primary: "PAPA MURPHY'S", secondary: 'TAKE ‘N’ BAKE PIZZA', color: '#FFFFFF', style: 'oval-badge' },
  pappas: { primary: 'PAPPAS', secondary: 'RESTAURANTS', color: '#FFFFFF', style: 'serif-luxury' },
  petsmart: { primary: 'PETSMART', color: '#FFFFFF', style: 'varsity' },
  'pf-changs': { primary: "P.F. CHANG'S", color: '#F4F4F4', style: 'serif-luxury' },
  'pga-tour-superstore': { primary: 'PGA TOUR', secondary: 'SUPERSTORE', color: '#FFFFFF', style: 'bold-sans' },
  pinkberry: { primary: 'pinkberry', color: '#7CB342', style: 'bold-sans' },
  qdoba: { primary: 'QDOBA', secondary: 'MEXICAN EATS', color: '#FFFFFF', style: 'varsity' },
  quince: { primary: 'Quince', color: '#F4F4F4', style: 'serif-luxury' },
  'rainforest-cafe': { primary: 'Rainforest', secondary: 'CAFE', color: '#BBF7D0', style: 'italic-script' },
  'red-lobster': { primary: 'RED LOBSTER', color: '#FFFFFF', style: 'serif-luxury' },
  'red-robin': { primary: 'Red Robin', secondary: 'GOURMET BURGERS', color: '#FFFFFF', accent: '#FACC15', style: 'oval-badge' },
  rei: { primary: 'REI', secondary: 'CO-OP', color: '#FFFFFF', style: 'varsity' },
  'rent-the-runway': { primary: 'RENT THE', secondary: 'RUNWAY', color: '#FFFFFF', style: 'framed-plaque' },
  rubios: { primary: "rubio's", secondary: 'COASTAL GRILL', color: '#007A87', style: 'italic-script' },
  'ruths-chris': { primary: "RUTH'S CHRIS", secondary: 'STEAK HOUSE', color: '#FFFFFF', style: 'oval-badge' },
  saltgrass: { primary: 'SALTGRASS', secondary: 'STEAK HOUSE', color: '#FEF3C7', accent: '#F59E0B', style: 'framed-plaque' },
  scheels: { primary: 'SCHEELS', color: '#D3112B', style: 'varsity' },
  schlotzskys: { primary: "Schlotzsky's", color: '#FFFFFF', style: 'italic-script' },
  'seasons-52': { primary: 'Seasons 52', secondary: 'FRESH GRILL · WINE BAR', color: '#3F6212', style: 'italic-script' },
  sephora: { primary: 'SEPHORA', color: '#FFFFFF', style: 'minimal-tracked' },
  'sling-tv': { primary: 'sling', color: '#00A8E1', style: 'bold-sans' },
  'smoothie-king': { primary: 'SMOOTHIE KING', color: '#C8102E', style: 'varsity' },
  spafinder: { primary: 'SPAFINDER', color: '#FFFFFF', style: 'minimal-tracked' },
  'sunglass-hut': { primary: 'sunglass hut', color: '#111111', style: 'minimal-tracked' },
  sweetfrog: { primary: 'sweetFrog', color: '#FFFFFF', style: 'bold-sans' },
  'tj-maxx': { primary: 'T·J·maxx', color: '#FFFFFF', style: 'bold-sans' },
  'tjx-brands': { primary: 'TJX', secondary: 'MARSHALLS · HOMEGOODS', color: '#C8102E', style: 'framed-plaque' },
  tacotime: { primary: 'TacoTime', color: '#FEF3C7', accent: '#F97316', style: 'oval-badge' },
  'texas-roadhouse': { primary: 'TEXAS', secondary: 'ROADHOUSE', color: '#FACC15', accent: '#EF4444', style: 'framed-plaque' },
  'cheesecake-factory': { primary: 'Cheesecake', secondary: 'FACTORY', color: '#7A2021', style: 'italic-script' },
  thirdlove: { primary: 'ThirdLove', color: '#FFFFFF', style: 'serif-luxury' },
  thredup: { primary: 'THREDUP', color: '#0F172A', style: 'minimal-tracked' },
  tillys: { primary: 'TILLYS', color: '#FACC15', style: 'varsity' },
  'tim-hortons': { primary: 'Tim Hortons', color: '#FFFFFF', style: 'italic-script' },
  'tommy-john': { primary: 'Tommy John', color: '#FFFFFF', style: 'bold-sans' },
  topgolf: { primary: 'TOPGOLF', color: '#FFFFFF', accent: '#86EFAC', style: 'framed-plaque' },
  'total-wine': { primary: 'Total Wine', secondary: '& MORE', color: '#FFFFFF', style: 'serif-luxury' },
  'tractor-supply': { primary: 'TSC', secondary: 'TRACTOR SUPPLY CO.', color: '#D3112B', style: 'framed-plaque' },
  tripgift: { primary: 'tripgift', color: '#FFFFFF', style: 'bold-sans' },
  'true-classic': { primary: 'TRUE CLASSIC', color: '#FFFFFF', style: 'minimal-tracked' },
  'ulta-beauty': { primary: 'ULTA', secondary: 'BEAUTY', color: '#FFFFFF', style: 'minimal-tracked' },
  'vic-anthonys': { primary: "Vic & Anthony's", secondary: 'STEAKHOUSE', color: '#E2E8F0', style: 'italic-script' },
  'victorias-secret': { primary: "Victoria's", secondary: 'SECRET', color: '#1A1A1A', style: 'serif-luxury' },
  'victorias-secret-pink': { primary: 'PINK', color: '#FFFFFF', style: 'varsity' },
  'village-inn': { primary: 'VILLAGE INN', color: '#FFFFFF', style: 'framed-plaque' },
  'virgin-experience': { primary: 'Virgin', secondary: 'EXPERIENCE GIFTS', color: '#FFFFFF', style: 'italic-script' },
  'von-diamonds': { primary: 'VON', secondary: 'DIAMONDS', color: '#181A1E', style: 'serif-luxury' },
  vudu: { primary: 'VUDU', secondary: 'FANDANGO', color: '#FFFFFF', style: 'bold-sans' },
  'willie-gs': { primary: "Willie G's", secondary: 'SEAFOOD & STEAKS', color: '#FFFFFF', style: 'italic-script' },
  'yankee-candle': { primary: 'YANKEE', secondary: 'CANDLE', color: '#57534E', accent: '#A8A29E', style: 'framed-plaque' },
  'yard-house': { primary: 'Yard House', color: '#FDE68A', accent: '#D97706', style: 'oval-badge' },
};

const BESPOKE_WIDE_IDS = new Set([
  'mlb-shop',
  'nba-store',
  'nfl-shop',
  'nhl-shop',
  'fanatics',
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
  'best-buy',
  'uber-eats',
  'one4all-ultimate',
  'carnival-cruise',
  'lego',
  'delta-air-lines',
  'bass-pro-shops',
  'untuckit',
  'staples',
  'auntie-annes',
  'build-a-bear',
  'california-pizza-kitchen',
  'longhorn-steakhouse',
  'regal-cinemas',
  'zaxbys',
  'pandora',
]);

export function isWideBrandEmblem(cardId: string): boolean {
  return BESPOKE_WIDE_IDS.has(cardId) || cardId in EMBLEM_SPECS;
}

export function renderStylizedBrandEmblem(cardId: string, className: string): React.ReactElement | null {
  const bespoke = renderBespokeWideSvg(cardId, className);
  if (bespoke) return bespoke;

  const spec = EMBLEM_SPECS[cardId];
  if (!spec) return null;

  const { primary, secondary, color, accent = color, badgeFill, style } = spec;
  const len = primary.length;

  const baseFontSize =
    len <= 4 ? 46 : len <= 7 ? 38 : len <= 10 ? 31 : len <= 13 ? 26 : 22;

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
    style === 'minimal-tracked' ? '4.2' : style === 'serif-luxury' ? '2.0' : style === 'varsity' ? '1.2' : '0.4';

  const hasSecondary = Boolean(secondary);
  const primaryY = hasSecondary ? 49 : 65;
  const secondaryY = 73;
  const secLen = secondary ? secondary.length : 0;
  const secFontSize = secLen > 16 ? 12.5 : secLen > 12 ? 13.5 : 14.5;
  const secTracking = secLen > 16 ? '1.3' : secLen > 12 ? '2.0' : '2.8';

  return (
    <svg viewBox="0 0 280 108" fill="none" className={className} aria-hidden="true">
      {style === 'framed-plaque' && (
        <rect
          x="16"
          y="13"
          width="248"
          height="82"
          rx="12"
          fill={badgeFill ?? 'none'}
          stroke={accent}
          strokeOpacity="0.55"
          strokeWidth="3"
        />
      )}

      {style === 'oval-badge' && (
        <ellipse
          cx="140"
          cy="54"
          rx="126"
          ry="45"
          fill={badgeFill ?? 'none'}
          stroke={accent}
          strokeOpacity="0.6"
          strokeWidth="3.2"
        />
      )}

      <text
        x="140"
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
          x="140"
          y={secondaryY}
          textAnchor="middle"
          fill={color}
          fillOpacity="0.82"
          fontSize={secFontSize}
          fontWeight="700"
          letterSpacing={secTracking}
          fontFamily="ui-sans-serif, system-ui, sans-serif"
        >
          {secondary}
        </text>
      )}
    </svg>
  );
}
