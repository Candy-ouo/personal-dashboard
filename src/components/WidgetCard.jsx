import { motion } from 'framer-motion';

function WidgetCard({ title, children, className = '' }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      whileHover={{ y: -2 }}
      className={`
  rounded-2xl
  border
  border-slate-200
  bg-white
  p-5
  shadow-sm
  transition
  dark:border-slate-800
  dark:bg-slate-900
  ${className}
`}
    >
      {title && (
        <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100">
          {title}
        </h3>
      )}
      {children}
    </motion.section>
  );
}

export default WidgetCard;
