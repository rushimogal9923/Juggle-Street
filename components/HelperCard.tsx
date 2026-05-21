import React from "react";
import "./HelperCard.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocationDot } from "@fortawesome/free-solid-svg-icons";
export interface CardUser {
  id: number;
  name: string;
  email: string;
  mobile: string;
  village: string;
  taluka?: string;
  district?: string;
  state?: string;
}

const avatarColors: [string, string][] = [
  ["#E6F1FB", "#185FA5"],
  ["#E1F5EE", "#0F6E56"],
  ["#FAEEDA", "#854F0B"],
  ["#FBEAF0", "#993556"],
  ["#EEEDFE", "#534AB7"],
];

export const getInitials = (name: string): string =>
  name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

export const getColor = (id: number): [string, string] =>
  avatarColors[id % avatarColors.length];

interface HelperCardProps {
  user: CardUser;
  isLiked: boolean;
  onLike: (id: number) => void;
  onHide: (id: number) => void;
  onClick: (user: CardUser) => void;
}

const HelperCard: React.FC<HelperCardProps> = ({
  user,
  isLiked,
  onLike,
  onHide,
  onClick,
}) => {
  const [bg, fg] = getColor(user.id);

  return (
    <div className="user-card" onClick={() => onClick(user)}>
      <div className="card-avatar-wrap">
        <div className="card-avatar" style={{ background: bg, color: fg }}>
          {getInitials(user.name)}
        </div>
      </div>

      <div className="card-info">
        <p className="card-name">{user.name}</p>
        {user.village && (
          <p className="card-meta">
            <FontAwesomeIcon icon={faLocationDot} /> {user.village}
          </p>
        )}{" "}
        <p className="card-meta">📞 {user.mobile}</p>
        <p className="card-meta">✉️ {user.email}</p>
      </div>

      <div className="card-actions" onClick={(e) => e.stopPropagation()}>
        <button
          className={`btn-like ${isLiked ? "liked" : ""}`}
          onClick={() => onLike(user.id)}
          title={isLiked ? "Unlike" : "Like"}
        >
          {isLiked ? "♥" : "♡"}
        </button>
        <button
          className="btn-remove"
          onClick={() => onHide(user.id)}
          title="Hide card"
        >
          ✕
        </button>
      </div>
    </div>
  );
};

export default HelperCard;
