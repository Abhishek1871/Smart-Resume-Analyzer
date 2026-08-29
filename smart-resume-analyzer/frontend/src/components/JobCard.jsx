import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, DollarSign, ExternalLink, Building2, Clock } from 'lucide-react';

const JobCard = ({ job, index }) => {
  const {
    company = 'Tech Corp',
    companyIcon = 'https://via.placeholder.com/48',
    title = 'Senior Software Engineer',
    matchPercentage = 87,
    salaryRange = '$120k - $180k',
    location = 'San Francisco, CA',
    postedTime = '2 days ago',
    description = 'Looking for an experienced developer to join our growing team...',
  } = job;

  const getMatchColor = (percentage) => {
    if (percentage >= 90) return { bg: 'bg-neon-green/20', text: 'text-neon-green', border: 'border-neon-green/30' };
    if (percentage >= 75) return { bg: 'bg-neon-blue/20', text: 'text-neon-blue', border: 'border-neon-blue/30' };
    if (percentage >= 60) return { bg: 'bg-yellow-500/20', text: 'text-yellow-400', border: 'border-yellow-400/30' };
    return { bg: 'bg-neon-pink/20', text: 'text-neon-pink', border: 'border-neon-pink/30' };
  };

  const matchColors = getMatchColor(matchPercentage);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      className="glass rounded-2xl p-5 card-hover cursor-pointer group"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <motion.div
            className="w-12 h-12 rounded-xl bg-gradient-to-br from-navy-700 to-navy-600 flex items-center justify-center overflow-hidden"
            whileHover={{ scale: 1.1 }}
          >
            <img
              src={companyIcon}
              alt={company}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/48';
              }}
            />
          </motion.div>
          <div>
            <h4 className="font-semibold text-white group-hover:text-neon-blue transition-colors">
              {title}
            </h4>
            <div className="flex items-center text-gray-400 text-sm">
              <Building2 className="w-3 h-3 mr-1" />
              {company}
            </div>
          </div>
        </div>

        <motion.div
          className={`px-3 py-1 rounded-full text-sm font-bold ${matchColors.bg} ${matchColors.text} border ${matchColors.border}`}
          whileHover={{ scale: 1.1 }}
        >
          {matchPercentage}%
        </motion.div>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center text-gray-300 text-sm">
          <DollarSign className="w-4 h-4 mr-2 text-neon-green" />
          <span>{salaryRange}</span>
        </div>

        <div className="flex items-center text-gray-300 text-sm">
          <MapPin className="w-4 h-4 mr-2 text-neon-blue" />
          <span>{location}</span>
        </div>

        <div className="flex items-center text-gray-400 text-xs">
          <Clock className="w-3 h-3 mr-2" />
          <span>Posted {postedTime}</span>
        </div>
      </div>

      <p className="text-gray-400 text-sm mb-4 line-clamp-2">{description}</p>

      <motion.button
        className="w-full py-2.5 rounded-xl bg-gradient-to-r from-neon-blue to-neon-purple text-white font-medium flex items-center justify-center space-x-2"
        whileHover={{
          scale: 1.02,
          boxShadow: '0 0 30px rgba(0, 212, 255, 0.4)',
        }}
        whileTap={{ scale: 0.98 }}
      >
        <span>Apply Now</span>
        <ExternalLink className="w-4 h-4" />
      </motion.button>
    </motion.div>
  );
};

export default JobCard;
