import { motion as Motion } from "framer-motion";

function KpiCard({ title, value, subtitle, icon: Icon, accent = "green" }) {

  const accentMap = {
    green: {
      border: "border-green-500/30",
      glow: "shadow-green-500/20",
      iconBg: "bg-green-500/10",
      text: "text-green-400"
    },
    yellow: {
      border: "border-yellow-500/30",
      glow: "shadow-yellow-500/20",
      iconBg: "bg-yellow-500/10",
      text: "text-yellow-400"
    },
    red: {
      border: "border-red-500/30",
      glow: "shadow-red-500/20",
      iconBg: "bg-red-500/10",
      text: "text-red-400"
    },
    blue: {
      border: "border-blue-500/30",
      glow: "shadow-blue-500/20",
      iconBg: "bg-blue-500/10",
      text: "text-blue-400"
    }
  };

  const style = accentMap[accent];

  return (
    <Motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    whileHover={{ scale: 1.05 }}
    transition={{ duration: 0.4 }}
    className={`p-6 rounded-2xl border ${style.border} 
                bg-[#16241C] shadow-lg ${style.glow} 
                transition-all duration-300`}
  >

      <div className="flex justify-between items-start">

        <div>
          <p className="text-sm text-gray-400 uppercase tracking-wide">
            {title}
          </p>

          <h2 className={`text-4xl font-bold mt-3 ${style.text}`}>
            {value}
          </h2>

          {subtitle && (
            <p className="text-sm text-gray-400 mt-2">
              {subtitle}
            </p>
          )}
        </div>

        {Icon && (
          <div className={`p-3 rounded-xl ${style.iconBg}`}>
            <Icon size={22} className={style.text} />
          </div>
        )}

      </div>

    </Motion.div>
  );
}

export default KpiCard;