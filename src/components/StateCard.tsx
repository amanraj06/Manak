type Props = {
  title: string;
  value: string;
  color: string;
  titleColor?: string;
  icon?: React.ReactNode;
  iconColor?: string;
  iconBg?: string;
  shadow?: string;
};

const StatsCard = ({ title, value, color,titleColor,icon,iconColor,iconBg,shadow }: Props) => {
  return (
    <div className={`bg-white p-2 xl:p-6 md:p-4 rounded-xl w-full ${shadow}`}>
      <div className="flex items-top justify-between">
      <p className={`text-sm xl:text-2xl md:text-xl font-semibold mb-4 ${titleColor}`}>{title}</p>
        {icon && <div className={`text-xs xl:text-2xl md:text-xl w-6 h-6 md:w-10 md:h-10 xl:w-12 xl:h-12 rounded-full flex items-center justify-center ${iconBg} ${iconColor}`}>{icon}</div>}
      </div>
      <h2 className={`text-xl xl:text-4xl md:text-3xl font-bold ${color}`}>
        {value}
      </h2>
    </div>
  );
};

export default StatsCard;