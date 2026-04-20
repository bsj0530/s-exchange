import profileImg from "@/assets/profile.png";

interface Props {
  onClick?: () => void;
}

export default function UserAvatarButton({ onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className="h-10 w-10 overflow-hidden rounded-full border border-white/10"
    >
      <img
        src={profileImg}
        alt="profile"
        className="h-full w-full object-cover"
      />
    </button>
  );
}
