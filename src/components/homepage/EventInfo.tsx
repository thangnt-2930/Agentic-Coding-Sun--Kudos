interface EventInfoProps {
  timeLabel?: string;
  timeValue?: string;
  locationLabel?: string;
  locationValue?: string;
  broadcastNote?: string;
}

export function EventInfo({
  timeLabel = "Thời gian:",
  timeValue = "18h30",
  locationLabel = "Địa điểm:",
  locationValue = "Nhà hát nghệ thuật quân đội",
  broadcastNote = "Tường thuật trực tiếp tại Group Facebook Sun* Family",
}: EventInfoProps) {
  return (
    <div className="flex flex-col gap-2 font-[family-name:var(--font-montserrat)] text-white">
      <div className="flex items-center gap-2 text-base">
        <span className="font-medium text-white/70">{timeLabel}</span>
        <span className="font-bold">{timeValue}</span>
        <span className="text-white/30 mx-1">|</span>
        <span className="font-medium text-white/70">{locationLabel}</span>
        <span className="font-bold">{locationValue}</span>
      </div>
      <p className="text-sm text-white/50">{broadcastNote}</p>
    </div>
  );
}
