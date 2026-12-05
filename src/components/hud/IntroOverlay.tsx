import React from 'react';
import { Compass, FileText } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';

interface IntroOverlayProps {
  entered: boolean;
  onEnter: () => void;
  onOpenPlain: () => void;
}

export const IntroOverlay: React.FC<IntroOverlayProps> = ({
  entered,
  onEnter,
  onOpenPlain,
}) => {
  return (
    <div id="intro" className={entered ? 'off' : ''}>
      <div className="intro-inner">
        <div className="intro-coords">
          <Compass size={13} />
          <span>{PROFILE.coordinates}</span>
        </div>
        <small>
          {PROFILE.name} · ML engineer · {PROFILE.location}
        </small>
        <h1>
          Welcome to
          <br />
          my world.
        </h1>
        <p>
          Instead of a page, here is a small island. Every building holds a part of my work and who I
          am. Come in and look around.
        </p>
        <div className="intro-actions">
          <button type="button" className="btn" id="enter" onClick={onEnter}>
            Enter the world
          </button>
          <button type="button" className="sk" id="skip" onClick={onOpenPlain}>
            <FileText size={15} />
            <span>Recruiter? Open the 30-second plain view</span>
          </button>
        </div>
      </div>
    </div>
  );
};
