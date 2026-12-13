import AnimatedSection from '../ui/AnimatedSection';
import { personalInfo } from '../../data/portfolioData';
import CountUp from 'react-countup';
import { useLanguage } from '../../contexts/LanguageContext';

const About = () => {
  const { language, t } = useLanguage();

  return (
    <AnimatedSection id="about" className="bg-background pt-24 pb-24 relative overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute top-1/2 -right-40 w-96 h-96 bg-accent1/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute top-1/3 -left-40 w-96 h-96 bg-accent2/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-heading font-black text-white mb-8 flex items-center justify-center gap-4">
            <span className="w-12 h-[3px] bg-gradient-to-r from-transparent to-accent1 block hidden sm:block"></span>
            {t('aboutMe')}
            <span className="w-12 h-[3px] bg-gradient-to-l from-transparent to-accent2 block hidden sm:block"></span>
          </h2>
          
          {/* Bio with dangerouslySetInnerHTML for highlighted words */}
          <p 
            className="text-gray-400 text-lg md:text-xl leading-relaxed mb-12 bio-content max-w-3xl mx-auto"
            dangerouslySetInnerHTML={{ __html: personalInfo.bio[language] }}
          ></p>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            <div className="glass p-6 rounded-2xl border border-gray-800/50 text-center relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300">
              <div className="absolute inset-0 bg-gradient-to-br from-accent1/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="text-4xl md:text-5xl font-black text-accent1 mb-2 relative z-10 drop-shadow-lg">
                <CountUp end={10} duration={2.5} enableScrollSpy />+
              </div>
              <div className="text-sm font-bold tracking-wider uppercase text-gray-400 relative z-10 group-hover:text-white transition-colors">{language === 'fr' ? 'Projets' : 'Projects'}</div>
            </div>
            
            <div className="glass p-6 rounded-2xl border border-gray-800/50 text-center relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300">
              <div className="absolute inset-0 bg-gradient-to-br from-accent2/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="text-4xl md:text-5xl font-black text-accent2 mb-2 relative z-10 drop-shadow-lg">
                <CountUp end={2} duration={2.5} enableScrollSpy />
              </div>
              <div className="text-sm font-bold tracking-wider uppercase text-gray-400 relative z-10 group-hover:text-white transition-colors">{language === 'fr' ? 'Stages' : 'Internships'}</div>
            </div>

            <div className="glass p-6 rounded-2xl border border-gray-800/50 text-center col-span-2 md:col-span-1 relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300">
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="text-4xl md:text-5xl font-black text-white mb-2 relative z-10 drop-shadow-lg flex items-center justify-center">
                <CountUp end={4} duration={2.5} enableScrollSpy />
                <span className="text-xl text-gray-500 ml-1">ans</span>
              </div>
              <div className="text-sm font-bold tracking-wider uppercase text-gray-400 relative z-10 group-hover:text-white transition-colors">{language === 'fr' ? 'Expérience' : 'Experience'}</div>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
};

export default About;
