import React from 'react';

interface SvgServiceIcons {
  Menu: React.ReactElement;
  servicesList: React.ReactElement;
  add: React.ReactElement;
  minus: React.ReactElement;
  arrowRight: React.ReactElement;
  locationPin: React.ReactElement;
}

const svgService: SvgServiceIcons = {
  Menu: (
    <svg width="30.367" height="20" viewBox="0 0 30.367 20" aria-hidden="true" focusable="false">
      <g transform="translate(-10.5 -17.84)">
        <path
          d="M11.559,19.959H25.684a1.059,1.059,0,0,0,0-2.119H11.559a1.059,1.059,0,1,0,0,2.119Z"
          fill="#ecae93"
        />
        <path
          d="M40.867,31.559A1.059,1.059,0,0,0,39.808,30.5H11.559a1.059,1.059,0,0,0,0,2.119H39.808A1.059,1.059,0,0,0,40.867,31.559Z"
          transform="translate(0 -3.719)"
          fill="#ecae93"
        />
        <path
          d="M45.684,43.16H31.559a1.059,1.059,0,0,0,0-2.119H45.684a1.059,1.059,0,0,0,0-2.119Z"
          transform="translate(-5.876 -7.439)"
          fill="#ecae93"
        />
      </g>
    </svg>
  ),
  servicesList: (
    <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true" focusable="false">
      <path
        d="M11,1V21M1,11H21"
        fill="none"
        stroke="#ecae93"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        fillRule="evenodd"
      />
    </svg>
  ),
  add: (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M18.984 12.984h-6v6h-1.969v-6h-6v-1.969h6v-6h1.969v6h6v1.969z" />
    </svg>
  ),
  minus: (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M18.984 6.422l-5.578 5.578 5.578 5.578-1.406 1.406-5.578-5.578-5.578 5.578-1.406-1.406 5.578-5.578-5.578-5.578 1.406-1.406 5.578 5.578 5.578-5.578z" />
    </svg>
  ),
  arrowRight: (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M21.984 12l-3.984 3.984v-3h-15v-1.969h15v-3z" />
    </svg>
  ),
  locationPin: (
    <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path d="M10 20s-7-9.13-7-13c0-3.866 3.134-7 7-7s7 3.134 7 7v0c0 3.87-7 13-7 13zM10 9c1.105 0 2-0.895 2-2s-0.895-2-2-2v0c-1.105 0-2 0.895-2 2s0.895 2 2 2v0z" />
    </svg>
  ),
};

export default svgService;
